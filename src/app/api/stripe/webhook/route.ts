import { db } from "@/lib/db";
import { PLANS } from "@/lib/plans";
import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("Stripe-Signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  // Handle checkout session completed
  if (event.type === "checkout.session.completed") {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    if (!session?.metadata?.userId) {
      return new NextResponse("User ID is required", { status: 400 });
    }

    const plan = Object.entries(PLANS).find(
      ([_, p]) => "stripePriceId" in p && p.stripePriceId === subscription.items.data[0].price.id
    );

    const planType = plan ? (plan[0] as "PRO" | "TEAM") : "PRO";
    const credits = plan ? plan[1].credits : PLANS.PRO.credits;

    // Create Subscription
    await db.subscription.create({
      data: {
        userId: session.metadata.userId,
        stripeSubscriptionId: subscription.id,
        stripePriceId: subscription.items.data[0].price.id,
        plan: planType,
        status: subscription.status === "active" ? "ACTIVE" : "PAST_DUE",
        currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
        currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
      },
    });

    // Update User
    await db.user.update({
      where: { id: session.metadata.userId },
      data: {
        plan: planType,
        credits: credits, // refill credits
        totalCredits: credits,
        stripeSubscriptionId: subscription.id,
        stripePriceId: subscription.items.data[0].price.id,
        stripeCurrentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
      },
    });
  }

  // Handle invoice payment succeeded (Renewal)
  if (event.type === "invoice.payment_succeeded") {
    const invoice = event.data.object as Stripe.Invoice;
    const subscription = await stripe.subscriptions.retrieve(
      (invoice as any).subscription as string
    );

    const plan = Object.entries(PLANS).find(
      ([_, p]) => "stripePriceId" in p && p.stripePriceId === subscription.items.data[0].price.id
    );
    const credits = plan ? plan[1].credits : PLANS.PRO.credits;

    await db.subscription.update({
      where: { stripeSubscriptionId: subscription.id },
      data: {
        currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
        currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
      },
    });

    await db.user.update({
      where: { stripeSubscriptionId: subscription.id },
      data: {
        stripeCurrentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
        credits: credits, // reset credits on renewal
      },
    });
  }

  // Handle subscription updated (Cancellation or upgrade)
  if (event.type === "customer.subscription.updated") {
    const subscription = event.data.object as Stripe.Subscription;

    await db.subscription.update({
      where: { stripeSubscriptionId: subscription.id },
      data: {
        status: subscription.status.toUpperCase() as any,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
      },
    });
  }

  // Handle subscription deleted
  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object as Stripe.Subscription;

    await db.subscription.update({
      where: { stripeSubscriptionId: subscription.id },
      data: {
        status: "CANCELED",
      },
    });

    await db.user.update({
      where: { stripeSubscriptionId: subscription.id },
      data: {
        plan: "FREE",
        stripeSubscriptionId: null,
        stripePriceId: null,
        stripeCurrentPeriodEnd: null,
      },
    });
  }

  return new NextResponse(null, { status: 200 });
}
