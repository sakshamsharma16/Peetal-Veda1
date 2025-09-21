/**
 * Premium header with navigation and AI chat toggle
 */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, HoverScale } from "@/components/ui/motion";
import { Search, MessageCircle, ShoppingBag, User, Sparkles } from "lucide-react";

export default function Header() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <FadeIn>
      <header className="sticky top-0 z-50 border-b border-border/40 backdrop-blur-xl bg-background/80">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <HoverScale>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-background" />
                </div>
                <div>
                  <h1 className="text-xl font-serif font-bold">Peetal Veda</h1>
                  <p className="text-xs text-muted-foreground font-medium">Royal Dark</p>
                </div>
              </div>
            </HoverScale>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-sm hover:text-primary transition-colors">Artisans</a>
              <a href="#" className="text-sm hover:text-primary transition-colors">Collections</a>
              <a href="/onboard" className="text-sm hover:text-primary transition-colors">Join as Artisan</a>
              <a href="/qc" className="text-sm hover:text-primary transition-colors">Quality Check</a>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <Search className="h-4 w-4" />
              </Button>

              {/* AI Chat Toggle */}
              <Button 
                variant={isChatOpen ? "default" : "royal"}
                size="sm"
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="relative"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                AI Assistant
                <Badge variant="secondary" className="ml-2 text-xs">Beta</Badge>
              </Button>

              {/* Cart */}
              <Button variant="ghost" size="icon">
                <ShoppingBag className="h-4 w-4" />
              </Button>

              {/* Profile */}
              <Button variant="ghost" size="icon">
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </FadeIn>
  );
}