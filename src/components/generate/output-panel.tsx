"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Save, Sparkles, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";

interface OutputPanelProps {
  output: string;
  isGenerating: boolean;
  error: Error | undefined;
}

export function OutputPanel({ output, isGenerating, error }: OutputPanelProps) {
  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <Card className="flex flex-col h-full border-primary/20 bg-muted/10 shadow-inner">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Generated Result
        </CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy} disabled={!output || isGenerating}>
            <Copy className="h-4 w-4 mr-2" />
            Copy
          </Button>
          {/* Save button logic would go here if needed, but it's auto-saved in DB via API */}
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0 relative">
        <ScrollArea className="h-[600px] md:h-full w-full p-6 pt-2 prose prose-sm dark:prose-invert max-w-none">
          {error && (
            <div className="flex items-center gap-2 text-destructive p-4 bg-destructive/10 rounded-md mb-4">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p className="text-sm font-medium">{error.message}</p>
            </div>
          )}

          {!output && !isGenerating && !error && (
            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground pt-32">
              <Sparkles className="h-10 w-10 mb-4 opacity-20" />
              <p>Your generated content will appear here.</p>
              <p className="text-sm mt-1">Fill out the form to get started.</p>
            </div>
          )}

          <div className="whitespace-pre-wrap">{output}</div>

          {isGenerating && (
            <span className="inline-block w-2 h-4 ml-1 bg-primary animate-pulse" />
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
