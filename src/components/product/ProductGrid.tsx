/**
 * Premium product showcase with AR integration
 */
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StaggerContainer, StaggerItem, HoverScale, HoverGlow } from "@/components/ui/motion";
import { 
  Star, 
  Eye, 
  ShoppingBag, 
  Sparkles, 
  Heart,
  Award,
  User,
  MapPin
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating: number;
  reviews: number;
  artisan: {
    name: string;
    location: string;
    verified: boolean;
  };
  tags: string[];
  hasAR: boolean;
}

const demoProducts: Product[] = [
  {
    id: '1',
    name: 'Royal Brass Water Jug with Intricate Engravings',
    price: '₹3,499',
    originalPrice: '₹4,299',
    image: '/api/placeholder/400/400',
    rating: 4.8,
    reviews: 124,
    artisan: {
      name: 'Master Raghav Kumar',
      location: 'Moradabad, UP',
      verified: true
    },
    tags: ['Handcrafted', 'Traditional', 'Gift Ready'],
    hasAR: true
  },
  {
    id: '2',
    name: 'Ornate Serving Tray Set',
    price: '₹5,999',
    image: '/api/placeholder/400/400',
    rating: 4.9,
    reviews: 89,
    artisan: {
      name: 'Artisan Priya Sharma',
      location: 'Moradabad, UP',
      verified: true
    },
    tags: ['Premium', 'Wedding Collection'],
    hasAR: true
  },
  {
    id: '3',
    name: 'Heritage Decorative Bowl',
    price: '₹2,299',
    image: '/api/placeholder/400/400',
    rating: 4.7,
    reviews: 156,
    artisan: {
      name: 'Master Kumar Singh',
      location: 'Moradabad, UP',
      verified: true
    },
    tags: ['Antique Style', 'Home Decor'],
    hasAR: false
  },
  {
    id: '4',
    name: 'Brass Dinner Set - 6 Pieces',
    price: '₹8,999',
    originalPrice: '₹10,999',
    image: '/api/placeholder/400/400',
    rating: 4.9,
    reviews: 67,
    artisan: {
      name: 'Artisan Deepak Agarwal',
      location: 'Moradabad, UP',
      verified: true
    },
    tags: ['Complete Set', 'Family Pack'],
    hasAR: true
  }
];

export default function ProductGrid() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Featured Artisan Creations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover handcrafted brass masterpieces from Moradabad's finest artisans
          </p>
        </div>

        <StaggerContainer>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {demoProducts.map((product) => (
              <StaggerItem key={product.id}>
                <HoverScale>
                  <Card className="glass overflow-hidden shadow-elegant hover:shadow-gold transition-shadow duration-300">
                    {/* Product Image */}
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-3 left-3 space-y-2">
                        {product.hasAR && (
                          <Badge className="bg-primary/90 text-primary-foreground">
                            <Sparkles className="h-3 w-3 mr-1" />
                            AR Ready
                          </Badge>
                        )}
                        {product.originalPrice && (
                          <Badge variant="destructive">
                            Sale
                          </Badge>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="absolute top-3 right-3 space-y-2 opacity-0 hover:opacity-100 transition-opacity">
                        <Button variant="royal" size="icon" className="h-8 w-8">
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button variant="royal" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      {/* Product Info */}
                      <div>
                        <h3 className="font-semibold text-sm line-clamp-2 mb-1">
                          {product.name}
                        </h3>
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < Math.floor(product.rating)
                                    ? 'text-primary fill-current'
                                    : 'text-muted'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            ({product.reviews})
                          </span>
                        </div>
                      </div>

                      {/* Artisan Info */}
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <User className="h-3 w-3" />
                        <span className="truncate">{product.artisan.name}</span>
                        {product.artisan.verified && (
                          <Award className="h-3 w-3 text-primary" />
                        )}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {product.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Price */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-primary">
                            {product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through ml-2">
                              {product.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2 pt-2">
                        {product.hasAR && (
                          <Button variant="outline" size="sm" className="flex-1">
                            <Sparkles className="h-3 w-3 mr-1" />
                            Try AR
                          </Button>
                        )}
                        <Button variant="default" size="sm" className="flex-1">
                          <ShoppingBag className="h-3 w-3 mr-1" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </Card>
                </HoverScale>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}