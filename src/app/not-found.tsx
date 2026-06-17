import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] gap-6 p-8 text-center">
      <div className="bg-muted/50 p-6 rounded-full">
        <FileQuestion className="h-16 w-16 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Page not found</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          We couldn't find the page you were looking for. It might have been moved or deleted.
        </p>
      </div>
      <div className="flex gap-4 mt-4">
        <Button asChild variant="outline">
          <Link href="/">Go to Home</Link>
        </Button>
        <Button asChild>
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
