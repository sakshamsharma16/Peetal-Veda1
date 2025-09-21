import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response("Method not allowed", { 
        status: 405, 
        headers: corsHeaders 
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false }
    });

    const formData = await req.formData();
    const name = formData.get("name")?.toString() ?? "Untitled";
    const title = formData.get("title")?.toString() ?? name; // Support both name and title
    const price = Number(formData.get("price") ?? 0);
    const tagsString = (formData.get("tags") ?? "")?.toString();
    const tags = tagsString.split(",").map(s => s.trim()).filter(Boolean);
    const artisanId = formData.get("artisanId")?.toString() ?? null;
    const shortDescription = formData.get("shortDescription")?.toString() ?? "";
    const material = formData.get("material")?.toString() ?? "brass";
    const region = formData.get("region")?.toString() ?? "";

    console.log('Processing product upload:', { name, title, price, tags, artisanId });

    // Handle multiple images
    const images: string[] = [];
    const files = formData.getAll("images");
    
    for (const file of files) {
      if (!(file instanceof File)) continue;
      
      const timestamp = Date.now();
      const fileName = `${timestamp}-${file.name}`;
      const path = `products/${fileName}`;
      
      const buffer = await file.arrayBuffer();
      
      const { data: uploadData, error: uploadErr } = await supabase.storage
        .from("public-products")
        .upload(path, new Uint8Array(buffer), { 
          contentType: file.type,
          upsert: false
        });
      
      if (uploadErr) {
        console.error('Image upload error:', uploadErr);
        throw uploadErr;
      }
      
      const { data: { publicUrl } } = supabase.storage
        .from("public-products")
        .getPublicUrl(path);
      
      images.push(publicUrl);
      console.log('Uploaded image:', publicUrl);
    }

    // Handle optional 3D model (.glb/.gltf)
    let gltf_url: string | null = null;
    const modelFile = formData.get("model");
    
    if (modelFile instanceof File) {
      const timestamp = Date.now();
      const fileName = `${timestamp}-${modelFile.name}`;
      const path = `models/${fileName}`;
      
      const buffer = await modelFile.arrayBuffer();
      
      const { data: uploadData, error: uploadErr } = await supabase.storage
        .from("models")
        .upload(path, new Uint8Array(buffer), { 
          contentType: modelFile.type,
          upsert: false
        });
      
      if (uploadErr) {
        console.error('Model upload error:', uploadErr);
        throw uploadErr;
      }
      
      const { data: { publicUrl } } = supabase.storage
        .from("models")
        .getPublicUrl(path);
      
      gltf_url = publicUrl;
      console.log('Uploaded 3D model:', gltf_url);
    }

    // Create product record
    const productData = {
      name,
      title,
      artisan_id: artisanId,
      price,
      images,
      gltf_url,
      tags,
      short_description: shortDescription,
      material,
      region,
      description: {
        short: shortDescription,
        long: shortDescription
      }
    };

    const { data: product, error: insertErr } = await supabase
      .from("products")
      .insert([productData])
      .select()
      .single();

    if (insertErr) {
      console.error('Product insert error:', insertErr);
      throw insertErr;
    }

    console.log('Product created successfully:', product.id);

    // Return success response with QC placeholder
    const response = {
      product,
      qc: { 
        grade: "Pending", 
        defects: [],
        message: "Quality check will be processed shortly"
      }
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders
      }
    });

  } catch (err: any) {
    console.error('Upload error:', err);
    
    return new Response(JSON.stringify({ 
      error: err.message || err.toString(),
      details: 'Product upload failed'
    }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders
      }
    });
  }
});