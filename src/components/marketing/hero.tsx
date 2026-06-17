import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Hero() {
  return (
    <section className="w-full py-20 lg:py-32 overflow-hidden bg-background relative">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-primary/5 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 text-center flex flex-col items-center">
        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold mb-6 bg-muted/50 backdrop-blur">
          <Sparkles className="h-4 w-4 text-primary mr-2" />
          Powered by GPT-4o
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mb-6">
          Write Marketing Content <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">10x Faster</span> with AI
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          Blog posts, emails, social captions, and product descriptions — generated in seconds. Start free, no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
          <Button size="lg" className="h-12 px-8 text-base w-full sm:w-auto" asChild>
            <Link href="/register">
              Start writing for free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-8 text-base w-full sm:w-auto" asChild>
            <Link href="#demo">
              <PlayCircle className="mr-2 h-5 w-5" />
              See it in action
            </Link>
          </Button>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Avatar key={i} className="border-2 border-background h-10 w-10">
                <AvatarImage src={`https://i.pravatar.cc/100?img=${i + 10}`} />
                <AvatarFallback>U{i}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <p className="text-sm text-muted-foreground font-medium">
            Join 500+ marketers and founders
          </p>
        </div>

        {/* Hero Image/Mockup placeholder */}
        <div className="mt-16 w-full max-w-5xl mx-auto rounded-xl border bg-muted/20 shadow-2xl overflow-hidden aspect-video relative flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 flex items-end justify-center pb-8">
            <p className="font-medium text-muted-foreground">Interactive Demo Coming Up</p>
          </div>
          {/* A simple mockup of the app UI */}
          <div className="w-full h-full bg-background grid grid-cols-[200px_1fr] opacity-50">
            <div className="border-r border-border h-full p-4 space-y-4">
              <div className="h-8 bg-muted rounded w-full" />
              <div className="h-8 bg-muted rounded w-full" />
              <div className="h-8 bg-muted rounded w-2/3" />
            </div>
            <div className="p-8 space-y-4">
              <div className="h-10 bg-muted rounded w-1/3" />
              <div className="h-32 bg-muted rounded w-full" />
              <div className="h-10 bg-primary rounded w-32" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
