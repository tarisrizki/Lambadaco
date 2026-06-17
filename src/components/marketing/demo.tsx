"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Loader2, Play } from "lucide-react";
import { useCompletion } from "@ai-sdk/react";

export function Demo() {
  const [started, setStarted] = useState(false);
  
  const { completion, input, handleInputChange, handleSubmit, isLoading } = useCompletion({
    api: "/api/demo-generate",
    onFinish: () => setStarted(true)
  });

  const output = completion;

  return (
    <section id="demo" className="py-20 lg:py-32 bg-background border-y">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Try it yourself</h2>
          <p className="text-lg text-muted-foreground">
            Experience the speed and quality of our AI. No signup required for this quick demo.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 items-stretch">
          <Card className="flex flex-col shadow-md">
            <CardContent className="p-6 flex-1 flex flex-col">
              <h3 className="font-semibold mb-4 text-lg">1. Describe your content</h3>
              <form onSubmit={(e) => {
                setStarted(true);
                handleSubmit(e);
              }} className="flex-1 flex flex-col gap-4">
                <Textarea
                  placeholder="E.g., Write a catchy social media caption about launching a new eco-friendly coffee cup..."
                  className="flex-1 resize-none text-base p-4"
                  value={input}
                  onChange={handleInputChange}
                  maxLength={200}
                />
                <Button type="submit" size="lg" className="w-full h-12" disabled={isLoading || input.length < 10}>
                  {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Play className="mr-2 h-5 w-5 fill-current" />}
                  Generate Magic
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="flex flex-col shadow-md bg-muted/30 border-primary/20">
            <CardContent className="p-6 flex-1 flex flex-col relative min-h-[300px]">
              <h3 className="font-semibold mb-4 text-lg flex items-center">
                <Sparkles className="h-5 w-5 text-primary mr-2" />
                2. See the result
              </h3>
              
              <div className="flex-1 rounded-md bg-background border p-4 overflow-y-auto whitespace-pre-wrap prose prose-sm max-w-none">
                {!started && !output && (
                  <div className="h-full flex items-center justify-center text-muted-foreground text-center">
                    Type a prompt and hit generate to see the AI in action.
                  </div>
                )}
                {output}
                {isLoading && <span className="inline-block w-2 h-4 ml-1 bg-primary animate-pulse" />}
              </div>
              
              {output && !isLoading && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl flex-col gap-4 p-6 text-center border">
                  <h4 className="text-xl font-bold">Impressed?</h4>
                  <p className="text-muted-foreground mb-2">Create a free account to generate full-length articles, save to library, and access all features.</p>
                  <Button asChild size="lg">
                    <a href="/register">Create Free Account</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
