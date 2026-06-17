"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Star, Trash2, Maximize2, Download } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { GenerationDetailModal } from "./generation-detail-modal";
import { useState } from "react";

interface GenerationCardProps {
  generation: {
    id: string;
    type: string;
    prompt: string;
    output: string;
    isFavorite: boolean;
    createdAt: string | Date;
  };
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string, isFavorite: boolean) => void;
}

const typeConfig: Record<string, { color: string; label: string }> = {
  BLOG: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300", label: "Blog" },
  EMAIL: { color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300", label: "Email" },
  CAPTION: { color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300", label: "Caption" },
  PRODUCT: { color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300", label: "Product" },
};

export function downloadAsText(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename + ".txt";
  a.click();
  URL.revokeObjectURL(url);
}

export function GenerationCard({ generation, onDelete, onToggleFavorite }: GenerationCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const config = typeConfig[generation.type] || { color: "bg-gray-100 text-gray-800", label: generation.type };

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(generation.output);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    downloadAsText(generation.output, `content-${generation.id}`);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this content?")) {
      await fetch(`/api/history/${generation.id}`, { method: "DELETE" });
      onDelete(generation.id);
      toast.success("Content deleted");
    }
  };

  const handleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const newStatus = !generation.isFavorite;
    await fetch(`/api/history/${generation.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFavorite: newStatus }),
    });
    onToggleFavorite(generation.id, newStatus);
  };

  return (
    <>
      <Card 
        className="flex flex-col h-full hover:shadow-md transition-all cursor-pointer group"
        onClick={() => setIsModalOpen(true)}
      >
        <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0">
          <div className="flex flex-col gap-1">
            <Badge variant="secondary" className={`w-fit ${config.color} hover:${config.color}`}>
              {config.label}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(generation.createdAt), { addSuffix: true })}
            </span>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 -mr-2 -mt-2"
            onClick={handleFavorite}
          >
            <Star className={`h-4 w-4 ${generation.isFavorite ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
          </Button>
        </CardHeader>
        <CardContent className="p-4 pt-2 flex-1">
          <p className="text-sm line-clamp-4 whitespace-pre-wrap">{generation.output}</p>
        </CardContent>
        <CardFooter className="p-2 border-t bg-muted/20 opacity-0 group-hover:opacity-100 transition-opacity flex justify-between">
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy} title="Copy">
              <Copy className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleDownload} title="Download">
              <Download className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={handleDelete} title="Delete">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8" title="Expand">
            <Maximize2 className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>

      <GenerationDetailModal
        generation={generation}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onCopy={() => navigator.clipboard.writeText(generation.output).then(() => toast.success("Copied to clipboard!"))}
        onDownload={() => downloadAsText(generation.output, `content-${generation.id}`)}
      />
    </>
  );
}
