import { Button } from "@/components/ui/button";

export default function FinalCTA() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" data-testid="text-cta-title">
            Ready to brew something special?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of communities already thriving with Green Tea. Transform your Discord server into a peaceful, well-organized space today.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="rounded-full px-8"
            data-testid="button-cta-invite"
          >
            <a
              href="https://discord.com/oauth2/authorize?client_id=1436157932575395891&permissions=8&response_type=code&redirect_uri=https%3A%2F%2Fdiscord.gg%2FUme8MZZFwt&integration_type=0&scope=guilds+bot+identify"
              target="_blank"
              rel="noopener noreferrer"
            >
              Add Green Tea to your server
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full px-8"
            data-testid="button-cta-support"
          >
            <a
              href="https://discord.gg/zdXPSQAwnh"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join our community
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
