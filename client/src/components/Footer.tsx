export default function Footer() {
  return (
    <footer id="support" className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-lg">🍵</span>
              </div>
              <span className="font-semibold text-lg">Green Tea</span>
            </div>
            <p className="text-muted-foreground text-sm font-serif italic">
              Where serenity meets community
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold" data-testid="text-footer-links-title">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <a
                href="https://discord.com/oauth2/authorize?client_id=1436157932575395891&permissions=8&response_type=code&redirect_uri=https%3A%2F%2Fdiscord.gg%2FUme8MZZFwt&integration_type=0&scope=guilds+bot+identify"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-invite"
              >
                Invite Bot
              </a>
              <a
                href="https://discord.gg/zdXPSQAwnh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-support-server"
              >
                Support Server
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold" data-testid="text-footer-contact-title">Contact</h3>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:discordgreentea@gmail.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-email"
              >
                discordgreentea@gmail.com
              </a>
              <a
                href="https://discord.gg/zdXPSQAwnh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-discord"
              >
                Discord Support
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground" data-testid="text-copyright">
            © copyright 2025 @greentea | all rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
