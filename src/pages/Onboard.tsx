/**
 * Artisan Onboarding Page
 */
import OnboardingWizard from "@/components/artisan/OnboardingWizard";
import Header from "@/components/layout/Header";
import ChatWidget from "@/components/ai/ChatWidget";

export default function Onboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ChatWidget />
      <OnboardingWizard />
    </div>
  );
}