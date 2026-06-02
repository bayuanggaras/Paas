import { motion } from "framer-motion";
import imgDashboard from "../../imports/PaasLp/e946280e1c5b8e4fb0cfd84f8be1788a52d32045.png";
import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: easing },
});

interface HeroSectionProps {
  id?: string;
  title: React.ReactNode;
  subtitle: string;
  ctaText?: string;
  image?: string;
  height?: number | string;
}

export default function HeroSection({ id = "home-section", title, subtitle, ctaText = "Get Started", image = imgDashboard, height = 840 }: HeroSectionProps) {
  return (
    <div id={id}>
    <section
      className="relative overflow-hidden pt-[88px] pb-0"
      style={{
        background:
          "radial-gradient(51.55% 51.55% at 50% 69.35%, #2D0060 0%, #0D001A 100%)",
        height: height,
      }}
    >
      {/* Gradient glow ellipse */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-full max-w-[1268px]"
        style={{ bottom: "35%", height: 172 }}
      >
        <svg viewBox="0 0 1391.6 295.6" fill="none" className="block w-full h-full" preserveAspectRatio="none">
          <g filter="url(#heroGlowFilter)">
            <ellipse cx="695.8" cy="147.8" fill="url(#heroGlowGrad)" fillOpacity="0.7" rx="634" ry="86" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="295.6" id="heroGlowFilter" width="1391.6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="30.9" />
            </filter>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-8 lg:px-[100px] pt-12 sm:pt-16 lg:pt-20">
        {/* Title */}
        <motion.h1
          {...fadeUp(0.15)}
          className="text-white font-semibold leading-tight"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(28px, 5vw, 56px)",
            lineHeight: "1.14",
          }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fadeUp(0.35)}
          className="mt-5 text-[#b6b8c2]"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(14px, 2vw, 18px)",
            lineHeight: "1.6",
            maxWidth: 630,
          }}
        >
          {subtitle}
        </motion.p>

        {/* CTA Button */}
<motion.div
  {...fadeUp(0.5)}
  style={{
    display: "inline-block",
    marginTop: "2rem",
    padding: "1.2px",
    borderRadius: "27px",
    background: "linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
  }}
>
  <button
    className="flex items-center gap-3 px-6 py-3 rounded-[25px] text-white font-semibold hover:scale-105 transition-transform active:scale-95"
    style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontSize: 16,
      background: "linear-gradient(to bottom, #110122, #191e35)",
      border: "none",
      boxShadow: "0px 4px 2px rgba(0,0,0,0.2)",
      cursor: "pointer",
    }}
  >
    {ctaText}
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
      <path d={svgPaths.p15a24580} fill="white" />
    </svg>
  </button>
</motion.div>

        {/* Dashboard Image */}
        <motion.div
          {...fadeUp(0.7)}
          className="mt-8 w-full max-w-[1016px] relative"
          style={{
            borderRadius: 16,
            boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
            // Gradient border styles
            border: "10px solid transparent",
            backgroundImage: "linear-gradient(transparent, transparent), linear-gradient(135deg, rgba(1, 109, 252, 0.5) 0%, rgba(97, 54, 255, 0.5) 25%, rgba(239, 246, 255, 0.5) 50%, rgba(255, 117, 31, 0.5) 75%, rgba(1, 109, 252, 0.5) 100%)",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
          }}
        >
          <img
            src={image}
            alt="Dashboard preview"
            className="w-full rounded-[8px] block"
            style={{ objectFit: "cover" }}
          />
        </motion.div>

        {/* Bottom fade overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(10,13,20,0.8), transparent)" }}
        />
      </div> 
    </section>
    </div>
  );
}