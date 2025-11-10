import { Card } from "@/components/ui/card";
import { Sparkles, Shield, Palette, Zap, Users, Settings } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Aesthetic Commands",
    description: "Beautiful, customizable commands that blend seamlessly with your server's vibe"
  },
  {
    icon: Shield,
    title: "Smart Moderation",
    description: "Keep your community safe with intelligent, non-intrusive moderation tools"
  },
  {
    icon: Palette,
    title: "Custom Embeds",
    description: "Create stunning embeds with an intuitive builder that makes design effortless"
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance that responds instantly to your server's needs"
  },
  {
    icon: Users,
    title: "Community Tools",
    description: "Foster connections with features designed to bring your members together"
  },
  {
    icon: Settings,
    title: "Easy Setup",
    description: "Get started in minutes with our simple, guided configuration process"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold" data-testid="text-features-title">
            Features of Green Tea
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to cultivate a thriving Discord community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 hover-elevate transition-all duration-300"
                data-testid={`card-feature-${index}`}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
