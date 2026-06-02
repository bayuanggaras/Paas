const stepGradient =
  "linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)";

export interface Step {
  num: string;
  title: string;
  desc: string;
}

const defaultSteps = [
  {
    num: "1",
    title: "Create Account",
    desc: "Sign up in seconds with your email or Google account. No credit card required for signup.",
  },
  {
    num: "2",
    title: "Configure Resources",
    desc: "Choose your stack, select resources, and customize settings through our intuitive dashboard.",
  },
  {
    num: "3",
    title: "Deploy & Ready",
    desc: "Click deploy and let PAAS.ID handle the rest. After deployment, monitor and manage your applications with ease.",
  },
];

interface HowItWorksSectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  steps?: Step[];
}

export default function HowItWorksSection({ 
  id = "how-it-works-section", 
  title = "Get Started in 3 Simple Steps", 
  subtitle = "From sign-up to deployment in minutes, not hours",
  steps = defaultSteps 
}: HowItWorksSectionProps) {
  return (
    <div id={id}>
    <section
      className="py-16 sm:py-20 lg:py-[100px]"
      style={{
        background:
          "radial-gradient(ellipse 120% 100% at 50% 100%, #241260 0%, #1B0E48 25%, #120930 50%, #090518 75%, #05020C 87.5%, #000 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <h2
            className="text-white font-semibold"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(26px, 4vw, 48px)",
              lineHeight: "1.33",
              maxWidth: 766,
              margin: "0 auto",
            }}
          >
            {title}
          </h2>
          <p
            className="mt-3 text-[#b6b8c2]"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(14px, 1.5vw, 18px)",
              lineHeight: "1.55",
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Steps */}
        <div
          className="rounded-[16px] p-6 sm:p-10"
          style={{
            backdropFilter: "blur(8px)",
            border: "2px solid transparent",
            backgroundImage: "radial-gradient(ellipse 80% 80% at 50% 80%, #1C013A 0%, #0D001A 100%), linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, i) => (
              <div key={step.num} className="relative flex flex-col items-center text-center">
                {/* Number */}
                <span
                  className="font-semibold mb-4"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "clamp(36px, 5vw, 48px)",
                    backgroundImage: stepGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    display: "block",
                    lineHeight: 1,
                  }}
                >
                  {step.num}
                </span>
                {/* Divider for desktop */}
                {i < 2 && (
                  <div className="hidden md:block absolute right-[-24px] top-1/2 -translate-y-1/2 w-px h-32 bg-white/20" />
                )}
                <h3
                  className="text-white font-semibold text-[17px] mb-3"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[#b6b8c2] text-[14px] sm:text-[15px] leading-relaxed"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
