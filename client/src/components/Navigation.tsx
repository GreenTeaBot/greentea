import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navigation() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const dark = document.documentElement.classList.contains('dark');
    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-lg">🍵</span>
            </div>
            <span className="font-semibold text-lg">Green Tea</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection('features')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-features"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('why-choose')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-why-choose"
            >
              Why Choose
            </button>
            <button
              onClick={() => scrollToSection('support')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-support"
            >
              Support
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="toggle-elevate"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              asChild
              className="rounded-full"
              data-testid="button-invite"
            >
              <a
                href="https://discord.com/oauth2/authorize?client_id=1436157932575395891&permissions=8&response_type=code&redirect_uri=https%3A%2F%2Fdiscord.gg%2FUme8MZZFwt&integration_type=0&scope=guilds+bot+identify"
                target="_blank"
                rel="noopener noreferrer"
              >
                Invite Green Tea
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
