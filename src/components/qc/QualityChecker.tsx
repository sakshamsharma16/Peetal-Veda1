/**
 * AI-powered quality control with visual grading and repair suggestions
 */
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FadeIn, SlideUp } from "@/components/ui/motion";
import { 
  Upload, 
  Camera, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Download,
  Sparkles,
  Eye,
  Wrench,
  Star,
  FileText
} from "lucide-react";

interface QualityReport {
  grade: 'A' | 'B' | 'C' | 'D';
  score: number;
  defects: Defect[];
  repairSteps: string[];
  estimatedValue: string;
  gradeColor: string;
}

interface Defect {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  location: { x: number; y: number; width: number; height: number };
  description: string;
}

export default function QualityChecker() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [qualityReport, setQualityReport] = useState<QualityReport | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      analyzeQuality();
    };
    reader.readAsDataURL(file);
  };

  const analyzeQuality = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockReport: QualityReport = {
        grade: 'B',
        score: 82,
        gradeColor: 'text-warning',
        defects: [
          {
            id: '1',
            type: 'Surface Scratch',
            severity: 'medium',
            location: { x: 45, y: 30, width: 15, height: 5 },
            description: 'Minor surface scratch on handle, affects aesthetic appeal'
          },
          {
            id: '2',
            type: 'Uneven Polish',
            severity: 'low',
            location: { x: 20, y: 60, width: 20, height: 20 },
            description: 'Inconsistent polish application on base section'
          }
        ],
        repairSteps: [
          'Clean the surface thoroughly with brass cleaner',
          'Use fine-grit sandpaper (400-600) to smooth the scratch',
          'Apply brass polish evenly across the entire surface',
          'Buff with soft cloth in circular motions',
          'Final inspection and quality check'
        ],
        estimatedValue: '₹2,800'
      };
      setQualityReport(mockReport);
      setIsAnalyzing(false);
    }, 2500);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files[0] && files[0].type.startsWith('image/')) {
      handleFileUpload(files[0]);
    }
  };

  const downloadReport = () => {
    // Generate PDF report (mock)
    console.log('Downloading repair PDF...');
  };

  const getGradeIcon = (grade: string) => {
    switch (grade) {
      case 'A': return <CheckCircle className="h-6 w-6 text-success" />;
      case 'B': return <Star className="h-6 w-6 text-warning" />;
      case 'C': return <AlertTriangle className="h-6 w-6 text-warning" />;
      case 'D': return <XCircle className="h-6 w-6 text-destructive" />;
      default: return <CheckCircle className="h-6 w-6" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <FadeIn>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              AI Quality Control
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload product images for instant AI-powered quality assessment and repair guidance
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <SlideUp>
            <Card className="glass shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Camera className="h-5 w-5 text-primary" />
                  <span>Upload Product Image</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!uploadedImage ? (
                  <div
                    className={`border-2 border-dashed rounded-2xl p-12 text-center transition-colors ${
                      dragOver 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onDrop={handleDrop}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                  >
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Drop image here</h3>
                    <p className="text-muted-foreground mb-6">
                      or click to browse from your device
                    </p>
                    <Button
                      variant="hero"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Choose Image
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file);
                      }}
                    />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="relative rounded-2xl overflow-hidden">
                      <img
                        src={uploadedImage}
                        alt="Uploaded product"
                        className="w-full h-64 object-cover"
                      />
                      
                      {/* Defect Annotations */}
                      {qualityReport?.defects.map((defect) => (
                        <div
                          key={defect.id}
                          className="absolute border-2 border-destructive bg-destructive/20"
                          style={{
                            left: `${defect.location.x}%`,
                            top: `${defect.location.y}%`,
                            width: `${defect.location.width}%`,
                            height: `${defect.location.height}%`,
                          }}
                        >
                          <div className="absolute -top-6 left-0 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded">
                            {defect.type}
                          </div>
                        </div>
                      ))}
                      
                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <div className="text-center">
                            <Sparkles className="h-8 w-8 text-primary mx-auto mb-2 animate-spin" />
                            <p className="font-medium">Analyzing quality...</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => {
                        setUploadedImage(null);
                        setQualityReport(null);
                      }}
                      className="w-full"
                    >
                      Upload New Image
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </SlideUp>

          {/* Results Section */}
          {qualityReport && (
            <SlideUp delay={0.2}>
              <div className="space-y-6">
                {/* Grade Card */}
                <Card className="glass shadow-elegant">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center space-x-2">
                        <Eye className="h-5 w-5 text-primary" />
                        <span>Quality Assessment</span>
                      </span>
                      {getGradeIcon(qualityReport.grade)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-6">
                      <div className="text-6xl font-bold font-serif mb-2 text-primary">
                        {qualityReport.grade}
                      </div>
                      <div className="text-2xl font-semibold mb-2">
                        {qualityReport.score}/100
                      </div>
                      <Progress value={qualityReport.score} className="w-full mb-4" />
                      <div className="text-lg text-muted-foreground">
                        Estimated Value: <span className="text-primary font-semibold">
                          {qualityReport.estimatedValue}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Defects Card */}
                <Card className="glass shadow-elegant">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-warning" />
                      <span>Detected Issues ({qualityReport.defects.length})</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {qualityReport.defects.map((defect) => (
                      <div key={defect.id} className="flex items-start space-x-3 p-3 rounded-xl bg-card border border-border/40">
                        <AlertTriangle className={`h-5 w-5 mt-0.5 ${getSeverityColor(defect.severity)}`} />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-semibold">{defect.type}</span>
                            <Badge variant={defect.severity === 'high' ? 'destructive' : 'secondary'}>
                              {defect.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{defect.description}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Repair Steps Card */}
                <Card className="glass shadow-elegant">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Wrench className="h-5 w-5 text-success" />
                      <span>Repair Instructions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {qualityReport.repairSteps.map((step, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                            {index + 1}
                          </div>
                          <p className="text-sm">{step}</p>
                        </div>
                      ))}
                    </div>
                    
                    <Button
                      onClick={downloadReport}
                      variant="hero"
                      className="w-full"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download Repair PDF
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </SlideUp>
          )}
        </div>
      </div>
    </div>
  );
}