"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Copy, Download, RefreshCw } from "lucide-react";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";

interface GenerationDetailModalProps {
  generation: {
    type: string;
    prompt: string;
    output: string;
    createdAt: string | Date;
  };
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCopy: () => void;
  onDownload: () => void;
}

export function GenerationDetailModal({ generation, open, onOpenChange, onCopy, onDownload }: GenerationDetailModalProps) {
  const [promptOpen, setPromptOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <DialogTitle className="text-xl">Generated Content</DialogTitle>
              <Badge variant="outline">{generation.type}</Badge>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Created on {formatDate(new Date(generation.createdAt))}
          </p>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col mt-4">
          <Collapsible open={promptOpen} onOpenChange={setPromptOpen} className="px-6 border-b pb-4">
            <CollapsibleTrigger className="text-sm font-medium hover:underline text-muted-foreground flex items-center">
              {promptOpen ? "Hide original prompt" : "Show original prompt"}
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 text-sm bg-muted/50 p-3 rounded-md">
              {generation.prompt}
            </CollapsibleContent>
          </Collapsible>

          <ScrollArea className="flex-1 p-6 pt-4">
            <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
              {generation.output}
            </div>
          </ScrollArea>
        </div>

        <div className="p-4 border-t bg-muted/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onCopy}>
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
            <Button variant="outline" size="sm" onClick={onDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
          <Button size="sm" asChild>
            <Link href={`/generate?type=${generation.type.toLowerCase()}`}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Regenerate
            </Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
