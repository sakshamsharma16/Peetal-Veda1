import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Heart, Share2, Star, Package, Truck, Shield } from "lucide-react";
import Header from "@/components/layout/Header";
import ARViewer from "@/components/ar/ARViewer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";

interface Product {
  id: string;
  name: string;
  title: string;
  price: number;
  images: string[];
  gltf_url?: string;
  description: any; // Handle Json type from database
  short_description?: string;
  material: string;
  region: string;
  tags: string[];
  artisan_id?: string;
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading product...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
            <Button onClick={() => navigate('/')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Collection
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images & AR Viewer */}
            <div className="space-y-6">
              {/* Main Image */}
              <Card className="glass overflow-hidden">
                <div className="aspect-square relative">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[currentImageIndex]}
                      alt={product.name || product.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-card to-card-glass flex items-center justify-center">
                      <Package className="w-16 h-16 text-muted-foreground" />
                    </div>
                  )}
                </div>
              </Card>

              {/* Image Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        index === currentImageIndex 
                          ? 'border-primary' 
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* AR Viewer */}
              {product.gltf_url && (
                <ARViewer
                  modelUrl={product.gltf_url}
                  posterUrl={product.images?.[0]}
                  productName={product.name || product.title}
                />
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
                      {product.name || product.title}
                    </h1>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-primary text-primary"
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">(24 reviews)</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setLiked(!liked)}
                    >
                      <Heart className={`w-4 h-4 ${liked ? 'fill-destructive text-destructive' : ''}`} />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="text-3xl font-bold text-primary mb-4">
                  ₹{product.price?.toLocaleString('en-IN')}
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed">
                  {product.short_description || product.description?.short || 'Beautiful handcrafted brass product made by skilled artisans.'}
                </p>
              </div>

              {/* Product Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Product Details */}
              <Card className="glass">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-foreground">Product Details</h3>
                  <div className="space-y-3 text-sm">
                    {product.material && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Material:</span>
                        <span className="font-medium capitalize">{product.material}</span>
                      </div>
                    )}
                    {product.region && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Origin:</span>
                        <span className="font-medium">{product.region}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Craftsmanship:</span>
                      <span className="font-medium">Handmade</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quality Grade:</span>
                      <Badge variant="outline" className="text-primary">Gold</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="space-y-4">
                <Button className="w-full bg-gradient-primary hover:opacity-90 transition-opacity text-lg py-6">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="glass p-4 rounded-lg">
                    <Truck className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Free Shipping</p>
                  </div>
                  <div className="glass p-4 rounded-lg">
                    <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Authentic</p>
                  </div>
                  <div className="glass p-4 rounded-lg">
                    <Package className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Gift Wrap</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              {product.description?.long && (
                <Card className="glass">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description.long}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}