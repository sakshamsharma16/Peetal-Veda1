/**
 * Enhanced Voice Assistant with ElevenLabs integration
 */
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FadeIn, ScaleIn } from '@/components/ui/motion';
import { useVoiceAPI } from '@/hooks/useVoiceAPI';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Activity,
  Brain,
  MessageSquare
} from 'lucide-react';

interface VoiceAssistantProps {
  onTranscript?: (text: string) => void;
  onResponse?: (response: string) => void;
  className?: string;
}

export default function VoiceAssistant({ 
  onTranscript, 
  onResponse, 
  className = "" 
}: VoiceAssistantProps) {
  const { 
    isListening, 
    isSpeaking, 
    startListening, 
    stopListening, 
    speak, 
    stopSpeaking, 
    transcript, 
    error 
  } = useVoiceAPI();

  const [isProcessing, setIsProcessing] = useState(false);
  const [lastResponse, setLastResponse] = useState('');

  useEffect(() => {
    if (transcript && onTranscript) {
      onTranscript(transcript);
    }
  }, [transcript, onTranscript]);

  const handleVoiceCommand = async () => {
    if (isListening) {
      stopListening();
      
      if (transcript.trim()) {
        setIsProcessing(true);
        
        // Simulate AI processing
        setTimeout(async () => {
          const response = `I understand you're looking for ${transcript}. Let me show you our finest brass collection that matches your needs.`;
          setLastResponse(response);
          setIsProcessing(false);
          
          if (onResponse) {
            onResponse(response);
          }
          
          // Speak the response
          await speak(response);
        }, 1500);
      }
    } else {
      await startListening();
    }
  };

  const handleStopSpeaking = () => {
    stopSpeaking();
  };

  return (
    <FadeIn className={`space-y-4 ${className}`}>
      {/* Main Voice Control */}
      <Card className="glass border-primary/20 shadow-elegant">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-primary" />
              <h3 className="font-serif font-semibold">Voice Assistant</h3>
              <Badge variant="secondary">AI Powered</Badge>
            </div>
            
            {isSpeaking && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleStopSpeaking}
                className="border-destructive/50 text-destructive hover:bg-destructive/10"
              >
                <VolumeX className="h-4 w-4 mr-1" />
                Stop
              </Button>
            )}
          </div>

          <div className="flex flex-col items-center space-y-4">
            {/* Voice Visualization */}
            <div className="relative">
              <ScaleIn delay={0.1}>
                <Button
                  onClick={handleVoiceCommand}
                  disabled={isProcessing || isSpeaking}
                  variant={isListening ? "destructive" : "hero"}
                  size="lg"
                  className={`h-20 w-20 rounded-full shadow-elegant transition-all duration-300 ${
                    isListening 
                      ? 'animate-pulse shadow-destructive/50' 
                      : 'hover:scale-105 hover:shadow-gold'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="h-8 w-8" />
                  ) : (
                    <Mic className="h-8 w-8" />
                  )}
                </Button>
              </ScaleIn>

              {/* Audio Waves Animation */}
              {isListening && (
                <div className="absolute -inset-4 flex items-center justify-center">
                  <div className="flex space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-primary rounded-full animate-bounce"
                        style={{
                          height: '40px',
                          animationDelay: `${i * 0.1}s`,
                          animationDuration: '0.6s'
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Processing Animation */}
              {isProcessing && (
                <div className="absolute -inset-4 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
              )}
            </div>

            {/* Status Text */}
            <div className="text-center">
              {isListening && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-primary">Listening...</p>
                  {transcript && (
                    <p className="text-xs text-muted-foreground max-w-md">
                      "{transcript}"
                    </p>
                  )}
                </div>
              )}
              
              {isProcessing && (
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  <span>Processing your request...</span>
                </div>
              )}
              
              {isSpeaking && (
                <div className="flex items-center space-x-2 text-sm text-primary">
                  <Volume2 className="h-4 w-4 animate-pulse" />
                  <span>Speaking response...</span>
                </div>
              )}
              
              {!isListening && !isProcessing && !isSpeaking && (
                <p className="text-sm text-muted-foreground">
                  Tap to start voice conversation
                </p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => speak("Welcome to Peetal Veda! I'm your AI assistant ready to help you discover beautiful brass crafts.")}
              disabled={isSpeaking}
              className="flex items-center space-x-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Demo</span>
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => speak("I can help you find brass jugs, plates, decorative items, and connect you with skilled artisans.")}
              disabled={isSpeaking}
              className="flex items-center space-x-2"
            >
              <Activity className="h-4 w-4" />
              <span>Features</span>
            </Button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <p className="text-sm text-destructive">
                {error}
              </p>
            </div>
          )}

          {/* Last Response */}
          {lastResponse && !isProcessing && (
            <div className="mt-4 p-3 rounded-lg bg-card-glass border border-border/20">
              <p className="text-sm text-muted-foreground">
                {lastResponse}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </FadeIn>
  );
}