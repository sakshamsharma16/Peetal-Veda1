/**
 * AR Product Demo Page
 */
import ARViewer from "@/components/ar/ARViewer";
import Header from "@/components/layout/Header";
import ChatWidget from "@/components/ai/ChatWidget";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, SlideUp } from "@/components/ui/motion";
import { 
  ArrowLeft, 
  Star, 
  Heart, 
  Share2, 
  ShoppingBag,
  User,
  MapPin,
  Award,
  Sparkles
} from "lucide-react";

export default function ARDemo() {
  const product = {
    name: "Royal Brass Water Jug with Intricate Engravings",
    price: "₹3,499",
    originalPrice: "₹4,299",
    rating: 4.8,
    reviews: 124,
    artisan: {
      name: "Master Raghav Kumar",
      location: "Moradabad, UP",
      verified: true,
      experience: "25+ years"
    },
    description: "This exquisite brass water jug showcases the finest craftsmanship from Moradabad. Hand-engraved with traditional motifs, it combines functional design with artistic beauty. Perfect for serving water or as a decorative centerpiece.",
    specifications: {
      material: "Pure Brass",
      capacity: "1.5 Liters",
      weight: "800g",
      finish: "Antique Gold",
      care: "Hand wash only"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ChatWidget />
      
      <div className="py-8">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Breadcrumb */}
          <FadeIn>
            <div className="flex items-center space-x-2 mb-8 text-sm text-muted-foreground">
              <Button variant="ghost" size="sm" className="p-0 hover:text-primary">
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Products
              </Button>
              <span>/</span>
              <span>AR Demo</span>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* AR Viewer */}
            <div>
              <ARViewer productName={product.name} />
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <SlideUp>
                <Card className="glass shadow-elegant">
                  <CardContent className="p-6">
                    {/* Product Header */}
                    <div className="space-y-4 mb-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h1 className="text-2xl lg:text-3xl font-serif font-bold mb-2">
                            {product.name}
                          </h1>
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < Math.floor(product.rating)
                                      ? 'text-primary fill-current'
                                      : 'text-muted'
                                  }`}
                                />
                              ))}
                              <span className="ml-2 text-sm text-muted-foreground">
                                {product.rating} ({product.reviews} reviews)
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="icon">
                            <Heart className="h-5 w-5" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Share2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="flex items-center space-x-4">
                        <span className="text-3xl font-bold text-primary">
                          {product.price}
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                          {product.originalPrice}
                        </span>
                        <Badge variant="destructive">20% OFF</Badge>
                      </div>
                    </div>

                    {/* Artisan Info */}
                    <div className="border-t border-border/40 pt-6 mb-6">
                      <h3 className="font-semibold mb-3">Crafted by</h3>
                      <div className="flex items-center space-x-3">
                        <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                          <User className="h-6 w-6 text-background" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold">{product.artisan.name}</span>
                            {product.artisan.verified && (
                              <Award className="h-4 w-4 text-primary" />
                            )}
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3 mr-1" />
                            {product.artisan.location} • {product.artisan.experience}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="border-t border-border/40 pt-6 mb-6">
                      <h3 className="font-semibold mb-3">Description</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Specifications */}
                    <div className="border-t border-border/40 pt-6 mb-6">
                      <h3 className="font-semibold mb-3">Specifications</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {Object.entries(product.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-muted-foreground capitalize">
                              {key.replace(/([A-Z])/g, ' $1')}:
                            </span>
                            <span>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <Button variant="hero" size="lg" className="w-full">
                        <ShoppingBag className="mr-2 h-5 w-5" />
                        Add to Cart
                      </Button>
                      <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline">
                          <Sparkles className="mr-2 h-4 w-4" />
                          Try AR
                        </Button>
                        <Button variant="outline">
                          Chat with Artisan
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SlideUp>

              {/* AR Benefits */}
              <SlideUp delay={0.2}>
                <Card className="glass shadow-elegant">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <span>AR Experience Benefits</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Star className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Perfect Size Preview</h4>
                        <p className="text-sm text-muted-foreground">
                          See exactly how the product fits in your space
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Star className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Color Coordination</h4>
                        <p className="text-sm text-muted-foreground">
                          Check how brass tones complement your decor
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Star className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Confidence to Buy</h4>
                        <p className="text-sm text-muted-foreground">
                          Reduce returns with accurate visualization
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SlideUp>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}