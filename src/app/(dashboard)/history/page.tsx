"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2, Star, Sparkles } from "lucide-react";
import { GenerationCard } from "@/components/history/generation-card";
import { useCredits } from "@/hooks/use-credits";
import Link from "next/link";
import { useDebounce } from "use-debounce";

export default function HistoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 400);
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const { totalCredits, generationsThisMonth } = useCredits();

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (typeFilter !== "ALL") params.set("type", typeFilter);
      if (showFavoritesOnly) params.set("favorite", "true");

      const res = await fetch(`/api/history?${params.toString()}`);
      const data = await res.json();
      setItems(data.items || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [debouncedSearch, typeFilter, showFavoritesOnly]);

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleFavorite = (id: string, isFavorite: boolean) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isFavorite } : item))
    );
  };

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-100px)]">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">History & Library</h1>
        <p className="text-muted-foreground mt-1">
          Access all your generated content.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-muted/20 p-4 rounded-lg border">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search generated content..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          <Button
            variant={typeFilter === "ALL" ? "default" : "outline"}
            size="sm"
            onClick={() => setTypeFilter("ALL")}
          >
            All
          </Button>
          {["BLOG", "EMAIL", "CAPTION", "PRODUCT"].map((t) => (
            <Button
              key={t}
              variant={typeFilter === t ? "default" : "outline"}
              size="sm"
              onClick={() => setTypeFilter(t)}
            >
              {t}
            </Button>
          ))}
          <Button
            variant={showFavoritesOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className="ml-2"
          >
            <Star className={`h-4 w-4 mr-2 ${showFavoritesOnly ? "fill-current" : ""}`} />
            Favorites
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 pb-10">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col h-full items-center justify-center text-center p-8">
            <Sparkles className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
            <h3 className="text-lg font-semibold">No content found</h3>
            <p className="text-muted-foreground mb-6">
              {search || typeFilter !== "ALL" || showFavoritesOnly
                ? "Try adjusting your search or filters."
                : "You haven't generated any content yet."}
            </p>
            {!search && typeFilter === "ALL" && !showFavoritesOnly && (
              <Button asChild>
                <Link href="/generate">Create Content</Link>
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <GenerationCard
                key={item.id}
                generation={item}
                onDelete={handleDelete}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
