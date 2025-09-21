/**
 * Peetal Veda — Royal Dark Homepage
 * Premium brass artisan marketplace with AI-powered features
 */
import Header from "@/components/layout/Header";
import ChatWidget from "@/components/ai/ChatWidget";
import ProductGrid from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, SlideUp, StaggerContainer, StaggerItem, HoverScale } from "@/components/ui/motion";
import { 
  Sparkles, 
  User, 
  Eye, 
  Wrench,
  Star,
  Shield,
  Heart,
  Globe,
  Award,
  ArrowRight,
  MapPin,
  Users,
  TrendingUp,
  Zap
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: User,
      title: "AI Artisan Onboarding",
      description: "Voice-powered profile generation with multilingual support",
      color: "text-primary"
    },
    {
      icon: Sparkles,
      title: "Conversational Assistant",
      description: "Chat or speak to find perfect brass pieces",
      color: "text-primary"
    },
    {
      icon: Eye,
      title: "Visual Quality Control",
      description: "AI-powered grading with repair suggestions",
      color: "text-primary"
    },
    {
      icon: Wrench,
      title: "AR Try-in-Room",
      description: "Visualize products in your space before buying",
      color: "text-primary"
    }
  ];

  const stats = [
    { label: "Master Artisans", value: "500+", icon: Users },
    { label: "Products", value: "10,000+", icon: Sparkles },
    { label: "Customers", value: "50,000+", icon: Heart },
    { label: "Countries", value: "25+", icon: Globe }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ChatWidget />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero"></div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <Badge variant="secondary" className="mb-6 text-primary">
                <Zap className="h-4 w-4 mr-2" />
                AI-Powered Artisan Platform
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
                Peetal Veda
                <span className="block text-2xl lg:text-3xl text-foreground mt-2">
                  Royal Dark Collection
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
                Discover exquisite handcrafted brass artistry from Moradabad's master craftsmen. 
                Where tradition meets AI innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" className="text-lg">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Explore Collection
                </Button>
                <Button variant="royal" size="xl" className="text-lg">
                  <User className="mr-2 h-5 w-5" />
                  Join as Artisan
                </Button>
              </div>
            </FadeIn>

            {/* Stats */}
            <SlideUp delay={0.3} className="mt-20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <StaggerItem key={index}>
                    <div className="text-center">
                      <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                      <div className="text-3xl font-bold font-serif mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </SlideUp>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border/40">
        <div className="container mx-auto px-6">
          <SlideUp>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
                AI-Powered Features
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Experience the future of artisan commerce with cutting-edge AI technology
              </p>
            </div>
          </SlideUp>

          <StaggerContainer>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <StaggerItem key={index}>
                  <HoverScale>
                    <Card className="glass shadow-elegant hover:shadow-gold transition-all duration-300 h-full">
                      <div className="p-6 text-center">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-6">
                          <feature.icon className="h-8 w-8 text-background" />
                        </div>
                        <h3 className="text-xl font-serif font-bold mb-4">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                    </Card>
                  </HoverScale>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Products Section */}
      <ProductGrid />

      {/* CTA Section */}
      <section className="py-20 border-t border-border/40">
        <div className="container mx-auto px-6">
          <SlideUp>
            <Card className="glass shadow-elegant max-w-4xl mx-auto text-center">
              <div className="p-12">
                <Award className="h-16 w-16 text-primary mx-auto mb-6" />
                <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-6">
                  Ready to Join the Revolution?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Whether you're an artisan looking to showcase your craft or a customer 
                  seeking authentic brass artistry, we're here to connect you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="hero" size="lg" asChild>
                    <a href="/onboard">
                      <User className="mr-2 h-5 w-5" />
                      Start as Artisan
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="royal" size="lg" asChild>
                    <a href="/qc">
                      <Eye className="mr-2 h-5 w-5" />
                      Try Quality Check
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </SlideUp>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/40">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-background" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">Peetal Veda</h3>
                <p className="text-sm text-muted-foreground">Royal Dark</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6">
              Empowering artisans, preserving heritage, celebrating craftsmanship.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Support</a>
              <a href="#" className="hover:text-primary transition-colors">API</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
