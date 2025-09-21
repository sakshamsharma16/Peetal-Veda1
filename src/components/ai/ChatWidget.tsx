/**
 * AI-powered conversational marketplace assistant
 * Features voice + text input with product recommendations
 */
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, SlideUp } from "@/components/ui/motion";
import { useVoiceAPI } from "@/hooks/useVoiceAPI";
import brassJugHero from "@/assets/brass-jug-hero.jpg";
import brassCollection from "@/assets/brass-collection.jpg";
import artisanPortrait from "@/assets/artisan-portrait.jpg";
import { 
  MessageCircle, 
  Mic, 
  MicOff, 
  Send, 
  X, 
  Sparkles, 
  ShoppingBag,
  Eye,
  Volume2,
  Bot,
  Activity
} from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  products?: ProductRecommendation[];
}

interface ProductRecommendation {
  id: string;
  name: string;
  price: string;
  image: string;
  artisan: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Welcome to Peetal Veda! I\'m your AI assistant. I can help you find the perfect brass pieces, connect with artisans, or answer questions about our collection. Try asking me about "brass jugs for gifting" or speak your query!',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { 
    isListening, 
    isSpeaking,
    startListening, 
    stopListening, 
    speak,
    stopSpeaking,
    transcript 
  } = useVoiceAPI();

  const demoProducts: ProductRecommendation[] = [
    {
      id: '1',
      name: 'Royal Brass Water Jug',
      price: '₹3,499',
      image: brassJugHero,
      artisan: 'Master Raghav'
    },
    {
      id: '2',
      name: 'Premium Brass Collection',
      price: '₹8,999',
      image: brassCollection,
      artisan: 'Artisan Priya'
    },
    {
      id: '3',
      name: 'Handcrafted Heritage Set',
      price: '₹6,299',
      image: artisanPortrait,
      artisan: 'Master Kumar'
    }
  ];

  // Update input when voice transcript changes
  useEffect(() => {
    if (transcript && transcript.trim()) {
      setInputValue(transcript);
    }
  }, [transcript]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response with product recommendations
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'I found some beautiful brass pieces perfect for gifting! These handcrafted items showcase the finest Moradabad artistry.',
        timestamp: new Date(),
        products: demoProducts
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleVoiceInput = async () => {
    if (isListening) {
      stopListening();
    } else {
      await startListening();
    }
  };

  const handleTextToSpeech = async (text: string) => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      await speak(text);
    }
  };

  if (!isOpen) {
    return (
      <FadeIn>
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-elegant hover:shadow-gold"
          variant="hero"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </FadeIn>
    );
  }

  return (
    <SlideUp className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <Card className="glass border-primary/20 shadow-elegant">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/40">
          <div className="flex items-center space-x-2">
            <Bot className="h-5 w-5 text-primary" />
            <h3 className="font-serif font-semibold">AI Assistant</h3>
            <Badge variant="secondary">Voice Enabled</Badge>
            {(isListening || isSpeaking) && (
              <div className="flex space-x-1">
                <div className="w-1 h-4 bg-primary rounded-full animate-bounce" />
                <div className="w-1 h-4 bg-primary rounded-full animate-bounce delay-100" />
                <div className="w-1 h-4 bg-primary rounded-full animate-bounce delay-200" />
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Messages */}
        <div className="h-96 p-4 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-3 ${
                  message.type === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border/40'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                
                {/* Product Recommendations */}
                {message.products && (
                  <div className="mt-3 space-y-2">
                    {message.products.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center space-x-3 p-2 rounded-xl bg-card-glass border border-border/20"
                      >
                        <div className="h-12 w-12 rounded-lg overflow-hidden">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.artisan}</p>
                          <p className="text-xs font-semibold text-primary">{product.price}</p>
                        </div>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ShoppingBag className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {message.type === 'assistant' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleTextToSpeech(message.content)}
                  className={`mt-2 h-6 text-xs ${isSpeaking ? 'text-primary' : ''}`}
                >
                  {isSpeaking ? (
                    <Activity className="h-3 w-3 mr-1 animate-pulse" />
                  ) : (
                    <Volume2 className="h-3 w-3 mr-1" />
                  )}
                  {isSpeaking ? 'Speaking...' : 'Listen'}
                </Button>
                )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-card border border-border/40 rounded-2xl p-3">
                <div className="flex space-x-1">
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-100"></div>
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border/40">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about brass products, artisans, or speak your query..."
                className="pr-12 rounded-xl"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={handleVoiceInput}
                className={`absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 transition-colors ${
                  isListening 
                    ? 'text-destructive animate-pulse' 
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {isListening ? (
                  <MicOff className="h-4 w-4 animate-pulse" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </Button>
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              variant="default"
              size="icon"
              className="h-10 w-10"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </SlideUp>
  );
}