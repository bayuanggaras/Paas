import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import imgDashboard from "../../imports/PaasLp/e946280e1c5b8e4fb0cfd84f8be1788a52d32045.png";
import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";

const defaultFeatures = [
  {
    title: "AI Agents & Template",
    description:
      "Deploy pre-configured AI Agents like OpenClaw instantly from our template library with 1-click.",
    active: true,
  },
  {
    title: "Custom Virtual Machines",
    description: "Create and manage virtual machines tailored to your workload requirements.",
    active: false,
  },
  {
    title: "OpenAI-Compatible API",
    description: "Drop-in OpenAI-compatible endpoints — switch models without changing your code.",
    active: false,
  },
];

interface ShipFasterSectionProps {
  title?: string;
  description?: string;
  features?: typeof defaultFeatures;
}

export default function ShipFasterSection({ 
  title = "Everything you need to ship faster", 
  description = "From raw compute to fully managed AI gateways, we provide the building blocks so you can focus on writing code.",
  features = defaultFeatures 
}: ShipFasterSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="about-section" className="bg-white py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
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
            className="mt-2 text-[#6B7280]"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(14px, 1.5vw, 18px)",
              lineHeight: "1.6",
            }}
          >
            {description}
          </p>
        </div>

        {/* Content: Accordion + Image */}
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Accordion */}
          <div className="flex flex-col gap-4 w-full lg:w-auto lg:shrink-0 lg:max-w-[475px]">
            {features.map((f, i) => {
              const isOpen = openIndex === i;
              return (
                <button
                  key={f.title}
                  onClick={() => setOpenIndex(i)}
                  className={`text-left rounded-[16px] p-5 transition-all duration-300 cursor-pointer ${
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
                      {f.title}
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
                          className="mt-3 text-[#6b7280] text-[15px] leading-relaxed"
                          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                          {f.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Dashboard image */}
          <div className="flex-1 min-w-0 w-full rounded-[10px] overflow-hidden border border-[#e5e7eb]">
            <img
              src={imgDashboard}
              alt="Dashboard"
              className="w-full h-auto block object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
