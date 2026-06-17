import { Grid2x2, Zap, Library, Users2 } from "lucide-react";

const features = [
  {
    name: "4 Content Types, One Platform",
    description: "Generate blog posts, email copy, social captions, and product descriptions from a single intuitive interface.",
    icon: Grid2x2,
  },
  {
    name: "Real-Time AI Streaming",
    description: "Watch your content generate word by word. No waiting, just instant, high-quality copy tailored to your tone.",
    icon: Zap,
  },
  {
    name: "Full History & Library",
    description: "All your generations are saved forever. Search, filter, and favorite your best content to reuse later.",
    icon: Library,
  },
  {
    name: "Team Collaboration",
    description: "Share a workspace with your team. Invite colleagues, share credits, and collaborate on marketing campaigns.",
    icon: Users2,
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Everything you need to scale your content</h2>
          <p className="text-lg text-muted-foreground">
            Built for modern marketing teams, Lambadaco provides the tools you need to create, manage, and scale your content operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col gap-4 p-8 rounded-2xl bg-background border shadow-sm">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{feature.name}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
