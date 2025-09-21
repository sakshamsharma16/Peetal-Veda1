/**
 * AI-assisted artisan onboarding with voice/text input
 * Generates professional profiles with Hindi translation
 */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, SlideUp, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { 
  User, 
  Mic, 
  MicOff, 
  Sparkles, 
  Upload, 
  Check, 
  ArrowRight,
  Globe,
  Heart,
  Award,
  MapPin
} from "lucide-react";

interface ArtisanProfile {
  name: string;
  location: string;
  experience: string;
  speciality: string;
  tagline?: string;
  shortDescription?: string;
  careInstructions?: string;
  tags?: string[];
  hindiTranslation?: {
    tagline: string;
    shortDescription: string;
    careInstructions: string;
  };
}

export default function OnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isListening, setIsListening] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState<ArtisanProfile>({
    name: '',
    location: '',
    experience: '',
    speciality: ''
  });
  const [generatedProfile, setGeneratedProfile] = useState<ArtisanProfile | null>(null);
  const [voiceNotes, setVoiceNotes] = useState('');

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    // Simulate voice input
    if (!isListening) {
      setTimeout(() => {
        setVoiceNotes("I am Raghav Kumar from Moradabad. I have been crafting brass items for 25 years, learned from my father. I specialize in water jugs and decorative items with intricate engravings.");
        setIsListening(false);
      }, 3000);
    }
  };

  const generateProfile = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const profile: ArtisanProfile = {
        ...formData,
        tagline: "Master craftsman preserving traditional brass artistry",
        shortDescription: "With 25 years of dedicated craftsmanship, I create exquisite brass water jugs and decorative pieces featuring intricate engravings that tell stories of our rich heritage.",
        careInstructions: "Clean with soft cloth and mild brass cleaner. Avoid harsh chemicals. Apply brass polish monthly for lasting shine.",
        tags: ["Traditional Crafts", "Brass Jugs", "Decorative Items", "Moradabad Heritage", "Hand Engraving"],
        hindiTranslation: {
          tagline: "पारंपरिक पीतल कलाकारी के संरक्षक मास्टर शिल्पकार",
          shortDescription: "25 वर्षों की समर्पित शिल्पकारी के साथ, मैं जटिल उत्कीर्णन वाले उत्कृष्ट पीतल के पानी के जग और सजावटी टुकड़े बनाता हूं जो हमारी समृद्ध विरासत की कहानियां कहते हैं।",
          careInstructions: "मुलायम कपड़े और हल्के पीतल क्लीनर से साफ करें। कठोर रसायनों से बचें। स्थायी चमक के लिए मासिक पीतल पॉलिश लगाएं।"
        }
      };
      setGeneratedProfile(profile);
      setIsGenerating(false);
      setCurrentStep(3);
    }, 2000);
  };

  const steps = [
    { number: 1, title: "Basic Information", icon: User },
    { number: 2, title: "AI Profile Generation", icon: Sparkles },
    { number: 3, title: "Review & Publish", icon: Check }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <FadeIn>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Join Peetal Veda Family
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Share your craft story and let AI help create your professional artisan profile
            </p>
          </div>
        </FadeIn>

        {/* Progress Steps */}
        <StaggerContainer className="flex justify-center mb-12">
          {steps.map((step, index) => (
            <StaggerItem key={step.number} className="flex items-center">
              <div className={`flex items-center space-x-2 ${
                currentStep >= step.number ? 'text-primary' : 'text-muted-foreground'
              }`}>
                <div className={`h-10 w-10 rounded-full flex items-center justify-center border-2 ${
                  currentStep >= step.number 
                    ? 'border-primary bg-primary/10' 
                    : 'border-muted'
                }`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="hidden md:block font-medium">{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-px mx-4 ${
                  currentStep > step.number ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <SlideUp>
            <Card className="glass shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-primary" />
                  <span>Tell us about yourself</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <Input
                      placeholder="Raghav Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Location *</label>
                    <Input
                      placeholder="Moradabad, UP"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Years of Experience *</label>
                    <Input
                      placeholder="25 years"
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Speciality *</label>
                    <Input
                      placeholder="Brass water jugs, decorative items"
                      value={formData.speciality}
                      onChange={(e) => setFormData({...formData, speciality: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button 
                    onClick={() => setCurrentStep(2)}
                    disabled={!formData.name || !formData.location || !formData.experience || !formData.speciality}
                    variant="hero"
                    size="lg"
                  >
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </SlideUp>
        )}

        {/* Step 2: AI Profile Generation */}
        {currentStep === 2 && (
          <SlideUp>
            <Card className="glass shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>Share your craft story</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Voice Input (Optional)
                  </label>
                  <div className="relative">
                    <Button
                      variant={isListening ? "destructive" : "royal"}
                      onClick={handleVoiceInput}
                      className="w-full h-24 text-lg"
                      disabled={isGenerating}
                    >
                      {isListening ? (
                        <>
                          <MicOff className="mr-2 h-6 w-6" />
                          Listening... (Click to stop)
                        </>
                      ) : (
                        <>
                          <Mic className="mr-2 h-6 w-6" />
                          Record your craft story
                        </>
                      )}
                    </Button>
                  </div>
                  {voiceNotes && (
                    <div className="mt-4 p-4 rounded-xl bg-card border border-border/40">
                      <p className="text-sm text-muted-foreground">Voice transcript:</p>
                      <p className="mt-2">{voiceNotes}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Or type additional details
                  </label>
                  <Textarea
                    placeholder="Tell us about your journey, techniques, inspirations..."
                    rows={4}
                    disabled={isGenerating}
                  />
                </div>

                <div className="flex justify-between">
                  <Button variant="ghost" onClick={() => setCurrentStep(1)}>
                    Back
                  </Button>
                  <Button 
                    onClick={generateProfile}
                    disabled={isGenerating}
                    variant="hero"
                    size="lg"
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                        Generating Profile...
                      </>
                    ) : (
                      <>
                        Generate AI Profile <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </SlideUp>
        )}

        {/* Step 3: Review & Publish */}
        {currentStep === 3 && generatedProfile && (
          <SlideUp>
            <div className="space-y-6">
              <Card className="glass shadow-elegant">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span>Your Generated Profile</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Profile Header */}
                  <div className="flex items-start space-x-4">
                    <div className="h-16 w-16 rounded-xl bg-gradient-primary flex items-center justify-center">
                      <User className="h-8 w-8 text-background" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-serif font-bold">{generatedProfile.name}</h3>
                      <p className="text-primary font-medium">{generatedProfile.tagline}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {generatedProfile.location}
                        </span>
                        <span className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {generatedProfile.experience}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h4 className="font-semibold mb-2">About</h4>
                    <p className="text-muted-foreground">{generatedProfile.shortDescription}</p>
                  </div>

                  {/* Care Instructions */}
                  <div>
                    <h4 className="font-semibold mb-2">Care Instructions</h4>
                    <p className="text-muted-foreground">{generatedProfile.careInstructions}</p>
                  </div>

                  {/* Tags */}
                  <div>
                    <h4 className="font-semibold mb-2">Specialities</h4>
                    <div className="flex flex-wrap gap-2">
                      {generatedProfile.tags?.map((tag, index) => (
                        <Badge key={index} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Hindi Translation Toggle */}
                  <div className="border-t border-border/40 pt-6">
                    <Button variant="outline" className="mb-4">
                      <Globe className="mr-2 h-4 w-4" />
                      View Hindi Translation
                    </Button>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="ghost" onClick={() => setCurrentStep(2)}>
                      Regenerate
                    </Button>
                    <Button variant="hero" size="lg">
                      <Check className="mr-2 h-4 w-4" />
                      Publish Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </SlideUp>
        )}
      </div>
    </div>
  );
}