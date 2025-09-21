import React from "react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import ProductUpload from "@/components/product/ProductUpload";
import { Upload, Sparkles } from "lucide-react";

export default function UploadPage() {
  const handleUploadSuccess = (product: any) => {
    console.log('Product uploaded successfully:', product);
    // Could navigate to product page or show success message
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4">
            Share Your Craft
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload your beautiful brass creations to our marketplace. 
            Add photos, 3D models, and let AI help showcase your artistry to the world.
          </p>
        </motion.div>

        <ProductUpload onSuccess={handleUploadSuccess} />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="max-w-4xl mx-auto glass p-8 rounded-2xl">
            <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">
              Why Upload to Peetal Veda?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">AI-Powered Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Automated quality checking and grading for your products
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Easy Upload</h3>
                <p className="text-sm text-muted-foreground">
                  Simple form with support for multiple images and 3D models
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <div className="w-6 h-6 text-primary">₹</div>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Fair Pricing</h3>
                <p className="text-sm text-muted-foreground">
                  Transparent pricing and instant royalty calculations
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}