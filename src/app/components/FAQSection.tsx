import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";

export interface FAQItem {
  question: string;
  answer: string;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "Apa itu PAAS.ID?",
    answer: "PAAS.ID adalah platform cloud hosting yang dirancang untuk membantu pengembang dan bisnis mendeploy, mengelola, dan menskalakan aplikasi dengan mudah menggunakan infrastruktur berperforma tinggi.",
  },
  {
    question: "Bagaimana cara kerja billing AI Hub?",
    answer: "AI Hub menggunakan sistem pay-per-token. Tidak ada biaya langganan bulanan; Anda hanya membayar sesuai dengan jumlah token yang dikonsumsi oleh model AI yang Anda gunakan.",
  },
  {
    question: "Apakah saya bisa menggunakan API Key yang sama untuk semua model?",
    answer: "Ya, dengan satu API Key yang kompatibel dengan OpenAI, Anda dapat mengakses lebih dari 100 model AI dari berbagai provider seperti OpenAI, Anthropic, Google, dan Meta.",
  },
  {
    question: "Apakah tersedia dukungan teknis 24/7?",
    answer: "Tentu. Tim ahli kami siap membantu Anda kapan saja melalui tiket bantuan atau chat langsung untuk memastikan infrastruktur aplikasi Anda berjalan optimal.",
  },
];

interface FAQSectionProps {
  title?: string;
  description?: string;
  faqs?: FAQItem[];
}

export default function FAQSection({
  title = "Frequently Asked Questions",
  description = "Temukan jawaban atas pertanyaan umum mengenai layanan dan platform kami.",
  faqs = defaultFaqs
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq-section" className="bg-white py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <h2
            className="capitalize text-[#0a0d14] font-semibold"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(26px, 4vw, 48px)",
              lineHeight: "1.33",
            }}
          >
            {title}
          </h2>
          <p
            className="mt-2 text-[#6B7280] max-w-[816px] mx-auto"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(14px, 1.5vw, 18px)",
              lineHeight: "1.6",
            }}
          >
            {description}
          </p>
        </div>

        {/* Accordion List - Full Center */}
        <div className="max-w-[816px] mx-auto flex flex-col gap-4">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <button
                key={f.question}
                onClick={() => setOpenIndex(i)}
                className={`text-left rounded-[16px] p-5 transition-all duration-300 cursor-pointer w-full ${
                  isOpen
                    ? ""
                    : "bg-white border border-white shadow-[0px_12px_32px_0px_rgba(0,0,0,0.08)]"
                }`}
                style={isOpen ? {
                  border: "2px solid transparent",
                  backgroundImage: "linear-gradient(white, white), linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
                  backgroundOrigin: "border-box",
                  backgroundClip: "padding-box, border-box",
                } : {}}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-semibold text-[17px] ${isOpen ? "text-[#573cff]" : "text-[#0a0d14]"}`}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {f.question}
                  </span>
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0 ml-3">
                    <path
                      d={isOpen ? svgPaths.p3c386580 : svgPaths.p89ed1c0}
                      fill={isOpen ? "#573CFF" : "#0A0D14"}
                    />
                  </svg>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p
                        className="mt-3 text-[#6B7280] text-[15px] leading-relaxed"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {f.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}