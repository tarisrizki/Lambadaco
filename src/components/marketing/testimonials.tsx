import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Lambadaco has completely transformed how we do content marketing. We're producing 4x the volume without sacrificing quality. The workspace feature is perfect for our team.",
    name: "Sarah Jenkins",
    role: "Head of Marketing",
    company: "TechFlow",
    image: "https://i.pravatar.cc/150?img=47"
  },
  {
    quote: "As a solo founder, I don't have time to write endless blog posts and social captions. This tool is like having a full-time copywriter on staff. It paid for itself on day one.",
    name: "Michael Chen",
    role: "Founder",
    company: "IndieLaunch",
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    quote: "The ability to save our favorite generations and maintain a consistent brand tone across all our emails and product descriptions is incredible. Highly recommended.",
    name: "Elena Rodriguez",
    role: "E-commerce Director",
    company: "Lumina",
    image: "https://i.pravatar.cc/150?img=32"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Loved by marketers and founders</h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our users have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <Card key={i} className="bg-muted/30 border-none shadow-none">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg font-medium leading-relaxed mb-8">
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center gap-4 mt-auto">
                  <Avatar className="h-12 w-12 border">
                    <AvatarImage src={t.image} alt={t.name} />
                    <AvatarFallback>{t.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}, {t.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
