import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ShipFasterSection from "../components/ShipFasterSection";
import AdvantagesSection from "../components/AdvantagesSection";
import PricingSection from "../components/PricingSection";
import CloudSolutionsSection from "../components/CloudSolutionsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import FooterSection from "../components/FooterSection";
import FAQSection, { FAQItem } from "../components/FAQSection";

const homeFaqs: FAQItem[] = [
  {
    question: "Apa perbedaan PAAS.ID dengan VPS biasa?",
    answer: "PAAS.ID adalah Managed Platform. Kami menangani konfigurasi server, keamanan, dan scaling sehingga Anda bisa fokus koding tanpa pusing urusan infrastruktur.",
  },
  {
    question: "Apakah saya bisa membatalkan langganan kapan saja?",
    answer: "Ya, layanan kami bersifat fleksibel. Anda hanya membayar apa yang Anda gunakan dan dapat menghentikan resource kapan pun Anda mau.",
  },
  {
    question: "Bahasa pemrograman apa saja yang didukung?",
    answer: "Kami mendukung hampir semua bahasa populer seperti Node.js, Python, PHP, Go, Docker, dan berbagai template aplikasi siap pakai.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#0a0d14] min-h-screen overflow-x-hidden">
      <Navbar />

      <main>
        <HeroSection
          title={<>Deploy OpenClaw and<br />Other AI Apps in One Click!</>}
          subtitle="Connect to Claude, GPT, Gemini, and open-source models through a single API gateway. Pay-as-you-go, no setup required."
        />
        <ShipFasterSection />
        <AdvantagesSection
          title="Advantages of PAAS to Boost Your Business"
          description="Complete features to support optimal deployment, monitoring, and management of applications and AI"
        />
        <PricingSection />
        <CloudSolutionsSection />
        <HowItWorksSection />
      </main>

      <FooterSection />
    </div>
  );
}
