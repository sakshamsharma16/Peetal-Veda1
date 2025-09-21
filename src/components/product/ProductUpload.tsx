import React, { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Image, Package, IndianRupee, Tag, User, Globe, FileText, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface ProductUploadProps {
  artisanId?: string;
  onSuccess?: (product: any) => void;
}

export default function ProductUpload({ artisanId, onSuccess }: ProductUploadProps) {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    price: 0,
    shortDescription: "",
    material: "brass",
    region: "",
    tags: "brass,handmade"
  });
  
  const [images, setImages] = useState<File[]>([]);
  const [model, setModel] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages(files);
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setModel(file);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const form = new FormData();
      form.append("name", formData.name);
      form.append("title", formData.title || formData.name);
      form.append("price", String(formData.price));
      form.append("shortDescription", formData.shortDescription);
      form.append("material", formData.material);
      form.append("region", formData.region);
      form.append("tags", formData.tags);
      form.append("artisanId", artisanId || "");

      // Add all images
      images.forEach((file) => {
        form.append("images", file);
      });

      // Add 3D model if present
      if (model) {
        form.append("model", model);
      }

      const { data, error: invokeError } = await supabase.functions.invoke('uploadProduct', {
        body: form,
      });

      if (invokeError) throw invokeError;

      setResult(data);
      onSuccess?.(data.product);
      
      // Reset form on success
      setFormData({
        name: "",
        title: "",
        price: 0,
        shortDescription: "",
        material: "brass",
        region: "",
        tags: "brass,handmade"
      });
      setImages([]);
      setModel(null);

    } catch (err: any) {
      console.error('Upload error:', err);
      setError(err.message || 'Failed to upload product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Upload className="h-5 w-5" />
            Upload New Product
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Product Name
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Royal Brass Vase"
                  required
                  className="bg-card"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4" />
                  Price (INR)
                </Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', Number(e.target.value))}
                  placeholder="2500"
                  min="0"
                  required
                  className="bg-card"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="shortDescription" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Description
              </Label>
              <Textarea
                id="shortDescription"
                value={formData.shortDescription}
                onChange={(e) => handleInputChange('shortDescription', e.target.value)}
                placeholder="Beautifully crafted brass vase with intricate engravings..."
                className="bg-card min-h-[80px]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="material" className="flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Material
                </Label>
                <Input
                  id="material"
                  value={formData.material}
                  onChange={(e) => handleInputChange('material', e.target.value)}
                  placeholder="brass"
                  className="bg-card"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="region" className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Region
                </Label>
                <Input
                  id="region"
                  value={formData.region}
                  onChange={(e) => handleInputChange('region', e.target.value)}
                  placeholder="Rajasthan"
                  className="bg-card"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags" className="flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Tags
                </Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => handleInputChange('tags', e.target.value)}
                  placeholder="brass,handmade,vase"
                  className="bg-card"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="images" className="flex items-center gap-2">
                  <Image className="h-4 w-4" />
                  Product Images
                </Label>
                <Input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="bg-card file:bg-primary file:text-primary-foreground"
                />
                {images.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {images.map((file, index) => (
                      <Badge key={index} variant="secondary">
                        {file.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="model" className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  3D Model (Optional)
                </Label>
                <Input
                  id="model"
                  type="file"
                  accept=".glb,.gltf"
                  onChange={handleModelChange}
                  className="bg-card file:bg-primary file:text-primary-foreground"
                />
                {model && (
                  <Badge variant="secondary" className="mt-2">
                    {model.name}
                  </Badge>
                )}
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={loading || !formData.name} 
              className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Create Product
                </>
              )}
            </Button>
          </form>

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg"
            >
              <p className="text-destructive font-medium">{error}</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 p-4 bg-success/10 border border-success/20 rounded-lg"
            >
              <h3 className="text-success font-semibold mb-2">Product Created Successfully!</h3>
              <div className="space-y-2 text-sm">
                <p><strong>ID:</strong> {result.product?.id}</p>
                <p><strong>Name:</strong> {result.product?.name}</p>
                <p><strong>Price:</strong> ₹{result.product?.price}</p>
                {result.product?.images?.length > 0 && (
                  <p><strong>Images:</strong> {result.product.images.length} uploaded</p>
                )}
                {result.product?.gltf_url && (
                  <p><strong>3D Model:</strong> Uploaded</p>
                )}
                <Badge variant="outline" className="mt-2">
                  {result.qc?.grade || 'Processing'}
                </Badge>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}