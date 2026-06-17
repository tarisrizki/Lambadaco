import { GeneratorForm } from "@/components/generate/generator-form";

export default async function GeneratePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const initialType = params.type || "BLOG";

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-120px)]">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Generate Content</h1>
        <p className="text-muted-foreground mt-1">Create high-quality content using AI.</p>
      </div>

      <div className="flex-1 min-h-0">
        <GeneratorForm initialType={initialType} />
      </div>
    </div>
  );
}
