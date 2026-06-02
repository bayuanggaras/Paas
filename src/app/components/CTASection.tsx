import { motion } from "framer-motion";
import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";

const textGradient =
  "linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-[100px]">
      {/* Background with radial gradient consistent with HowItWorks */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 120% 100% at 50% 100%, #241260 0%, #1B0E48 25%, #120930 50%, #090518 75%, #05020C 87.5%, #000 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px] text-center">
        <div className="max-w-[816px] mx-auto">
          <h2
            className="font-semibold mb-6"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(28px, 5vw, 48px)",
              lineHeight: "1.2",
              color: "white", // Default to white
            }}
          >
            Ready to{" "}
            <span style={{
              backgroundImage: textGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Build with AI</span>?
          </h2>
          <p
            className="text-[#b6b8c2] mb-10"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(15px, 1.5vw, 18px)",
              lineHeight: "1.6",
            }}
          >
            Sign up, create an API key, and start making requests in<br className="hidden sm:block" /> under a minute. No credit card required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Secondary Button */}
            <button
              className="w-full sm:w-auto px-8 py-3.5 rounded-full text-white font-semibold text-[15px] border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              View Cloud Pricing
            </button>

            {/* Primary Button with Gradient Border */}
            <div
              style={{
                padding: "1.2px",
                borderRadius: "27px",
                background: "linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
              }}
              className="w-full sm:w-auto"
            >
              <button
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-3.5 rounded-[25px] text-white font-semibold text-[15px] hover:scale-105 transition-transform active:scale-95 cursor-pointer"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  background: "linear-gradient(to bottom, #110122, #191e35)",
                  border: "none",
                  boxShadow: "0px 4px 2px rgba(0,0,0,0.2)",
                }}
              >
                Get Started Free
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <path d={svgPaths.p15a24580} fill="white" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[1px] opacity-50"
        style={{
          background: "linear-gradient(90deg, transparent, #6136FF, transparent)"
        }}
      />
    </section>
  );
}