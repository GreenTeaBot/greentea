import { Button } from "@/components/ui/button";
import botProfileImage from "@assets/IMG_7331_1762653910040.webp";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight" data-testid="text-hero-title">
                Green Tea
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground font-serif italic">
                Where serenity meets community
              </p>
            </div>
            
            <p className="text-lg text-foreground/80 max-w-xl leading-relaxed">
              Transform your Discord server into a peaceful haven. Green Tea brings you elegant moderation, beautiful embeds, and community features that feel as soothing as your favorite cup of tea.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8"
                data-testid="button-hero-invite"
              >
                <a
                  href="https://discord.com/oauth2/authorize?client_id=1436157932575395891&permissions=8&response_type=code&redirect_uri=https%3A%2F%2Fdiscord.gg%2FUme8MZZFwt&integration_type=0&scope=guilds+bot+identify"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Add to Discord
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-8 backdrop-blur-sm"
                data-testid="button-hero-support"
              >
                <a
                  href="https://discord.gg/zdXPSQAwnh"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Support Server
                </a>
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-3xl animate-pulse" />
              <img
                src={botProfileImage}
                alt="Green Tea Bot Profile"
                className="relative rounded-3xl shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                data-testid="img-bot-profile"
                style={{
                  animation: 'float 6s ease-in-out infinite'
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}
