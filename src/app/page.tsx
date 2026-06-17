import { Navbar } from "@/components/marketing/navbar";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { Demo } from "@/components/marketing/demo";
import { Pricing } from "@/components/marketing/pricing";
import { Testimonials } from "@/components/marketing/testimonials";
import { Footer } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Demo />
        <Pricing />
        <Testimonials />
        
        {/* Final CTA */}
        <section className="py-24 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-4xl font-bold mb-6">Ready to write faster?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10">
              Join thousands of marketers and founders using Lambadaco to scale their content creation.
            </p>
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg w-full sm:w-auto" asChild>
              <Link href="/register">
                Start for free today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
