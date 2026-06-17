import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { Star } from "lucide-react";
import Link from "next/link";

interface GenerationItemProps {
  id: string;
  type: string;
  output: string;
  createdAt: Date;
  isFavorite: boolean;
}

const typeConfig: Record<string, { color: string; label: string }> = {
  BLOG: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300", label: "Blog" },
  EMAIL: { color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300", label: "Email" },
  CAPTION: { color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300", label: "Caption" },
  PRODUCT: { color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300", label: "Product" },
};

export function GenerationItem({ id, type, output, createdAt, isFavorite }: GenerationItemProps) {
  const config = typeConfig[type] || { color: "bg-gray-100 text-gray-800", label: type };

  return (
    <Link href={`/history?id=${id}`} className="flex items-start gap-4 rounded-lg border p-4 transition-all hover:bg-muted/50 cursor-pointer">
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className={`font-medium ${config.color} hover:${config.color}`}>
            {config.label}
          </Badge>
          <span className="text-xs text-muted-foreground">{formatDate(createdAt)}</span>
        </div>
        <p className="text-sm text-foreground line-clamp-2 mt-2">{output}</p>
      </div>
      {isFavorite && <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 shrink-0" />}
    </Link>
  );
}
