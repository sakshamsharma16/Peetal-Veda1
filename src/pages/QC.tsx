/**
 * Quality Control Page
 */
import QualityChecker from "@/components/qc/QualityChecker";
import Header from "@/components/layout/Header";
import ChatWidget from "@/components/ai/ChatWidget";

export default function QC() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ChatWidget />
      <QualityChecker />
    </div>
  );
}