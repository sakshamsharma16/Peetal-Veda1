import React, { useEffect, useRef } from "react";
import { Camera, RotateCcw, Maximize2, View } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

// Declare model-viewer as a custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          poster?: string;
          alt?: string;
          ar?: boolean;
          'ar-modes'?: string;
          'camera-controls'?: boolean;
          'auto-rotate'?: boolean;
          'rotation-per-second'?: string;
          loading?: 'auto' | 'lazy' | 'eager';
          reveal?: 'auto' | 'interaction' | 'manual';
          'shadow-intensity'?: string;
          'environment-image'?: string;
        },
        HTMLElement
      >;
    }
  }
}

interface ARViewerProps {
  modelUrl?: string;
  posterUrl?: string;
  productName?: string;
  className?: string;
}

export default function ARViewer({ 
  modelUrl, 
  posterUrl,
  productName = "3D Product Model",
  className = ""
}: ARViewerProps) {
  const modelViewerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Load model-viewer script if not already loaded
    if (!window.customElements.get('model-viewer')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      document.head.appendChild(script);
    }
  }, []);

  // Show placeholder if no model URL provided
  if (!modelUrl) {
    return (
      <Card className={`glass overflow-hidden ${className}`}>
        <div className="relative">
          <div className="aspect-square bg-gradient-to-br from-card to-card-glass flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-4 p-8"
            >
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <View className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  3D Model Preview
                </h3>
                <p className="text-muted-foreground text-sm mt-2">
                  Upload a .glb or .gltf file to enable AR viewing
                </p>
              </div>
              <Badge variant="outline" className="text-xs">
                AR Ready
              </Badge>
            </motion.div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <Card className="glass overflow-hidden">
        <div className="relative">
          <model-viewer
            ref={modelViewerRef}
            src={modelUrl}
            poster={posterUrl}
            alt={productName}
            ar
            ar-modes="webxr scene-viewer quick-look"
            camera-controls
            auto-rotate
            rotation-per-second="30deg"
            loading="lazy"
            reveal="interaction"
            shadow-intensity="1"
            style={{ 
              width: "100%", 
              height: "400px",
              backgroundColor: "transparent"
            }}
          >
            <div slot="ar-button" className="absolute top-4 right-4">
              <Button 
                size="sm" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-gold"
              >
                <Camera className="w-4 h-4 mr-2" />
                Try in AR
              </Button>
            </div>
            
            <div slot="poster" className="absolute inset-0 bg-gradient-to-br from-card to-card-glass flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-3">
                  <View className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Loading 3D model...</p>
              </motion.div>
            </div>
          </model-viewer>
          
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex justify-between items-center">
              <Badge variant="secondary" className="text-xs">
                3D Interactive
              </Badge>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    if (modelViewerRef.current) {
                      (modelViewerRef.current as any).resetTurntableRotation();
                    }
                  }}
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    if (modelViewerRef.current) {
                      (modelViewerRef.current as any).requestFullscreen();
                    }
                  }}
                >
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}