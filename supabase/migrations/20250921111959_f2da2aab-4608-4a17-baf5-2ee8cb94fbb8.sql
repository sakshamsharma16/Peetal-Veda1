-- Update products table to support the new upload system
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS name TEXT,
ADD COLUMN IF NOT EXISTS description JSONB DEFAULT '{"short": "", "long": ""}',
ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS gltf_url TEXT;

-- Create storage buckets for product uploads
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('public-products', 'public-products', true),
  ('models', 'models', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for public-products bucket
CREATE POLICY "Public product images are viewable by everyone" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'public-products');

CREATE POLICY "Users can upload product images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'public-products');

CREATE POLICY "Users can update their product images" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'public-products');

CREATE POLICY "Users can delete their product images" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'public-products');

-- Storage policies for models bucket
CREATE POLICY "3D models are viewable by everyone" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'models');

CREATE POLICY "Users can upload 3D models" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'models');

CREATE POLICY "Users can update their 3D models" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'models');

CREATE POLICY "Users can delete their 3D models" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'models');