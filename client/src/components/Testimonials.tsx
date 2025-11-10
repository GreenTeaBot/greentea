import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "Green Tea transformed our server! The aesthetic is unmatched.",
    author: "Sarah K.",
    server: "Cozy Corner",
    initials: "SK"
  },
  {
    quote: "Finally, a bot that's both powerful and beautiful. Love it!",
    author: "Alex M.",
    server: "Creative Hub",
    initials: "AM"
  },
  {
    quote: "Setup was a breeze, and our members absolutely adore the features.",
    author: "Jamie L.",
    server: "Chill Vibes",
    initials: "JL"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold" data-testid="text-testimonials-title">
            What users think
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate transition-all"
              data-testid={`card-testimonial-${index}`}
            >
              <div className="space-y-4">
                <p className="text-lg italic text-foreground/90" data-testid={`text-quote-${index}`}>
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold" data-testid={`text-author-${index}`}>
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted-foreground" data-testid={`text-server-${index}`}>
                      {testimonial.server}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
