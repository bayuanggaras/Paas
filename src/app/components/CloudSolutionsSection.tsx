import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";

function GradDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient gradientUnits="userSpaceOnUse" id={id} x1="20.8" x2="33.2" y1="-1.6" y2="13.8">
        <stop stopColor="#016DFC" />
        <stop offset="0.5" stopColor="#6136FF" />
        <stop offset="1" stopColor="#FF751F" />
      </linearGradient>
    </defs>
  );
}

export interface CloudFeature {
  iconPath: string;
  gradId: string;
  title: string;
  desc: string;
}

const defaultFeatures = [
  {
    iconPath: svgPaths.p9036680,
    gradId: "cgGrad1",
    title: "High Performance",
    desc: "Experience blazing-fast speeds with our optimized cloud infrastructure. Our platform is designed to deliver low latency and high throughput for all your applications.",
  },
  {
    iconPath: svgPaths.p9ba1800,
    gradId: "cgGrad2",
    title: "Multicloud Flexibility",
    desc: "Deploy and manage applications across multiple cloud providers with ease. Enjoy the freedom to choose the best environment for your workloads without vendor lock-in.",
  },
  {
    iconPath: svgPaths.p2c86900,
    gradId: "cgGrad3",
    title: "24/7 Support",
    desc: "Get expert assistance whenever you need it. Our dedicated support team is available around the clock to ensure your infrastructure runs smoothly and efficiently.",
  },
];

interface CloudSolutionsSectionProps {
  title?: string;
  description?: string;
  features?: CloudFeature[];
}

export default function CloudSolutionsSection({ 
  title = "Powerful Cloud Solutions", 
  description = "Everything you need to build, deploy and scale modern applications with confidence",
  features = defaultFeatures 
}: CloudSolutionsSectionProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <h2
            className="text-[#0a0d14] font-semibold"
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

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-[16px] p-8 flex flex-col items-center text-center"
              style={{ boxShadow: "0px 12px 16px rgba(14,22,52,0.08)" }}
            >
              <div className="w-16 h-16 flex items-center justify-center mb-4">
                <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
                  <GradDefs id={f.gradId} />
                  <path d={f.iconPath} fill={`url(#${f.gradId})`} />
                </svg>
              </div>
              <h3
                className="text-[#0a0d14] font-semibold text-[18px] mb-3"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {f.title}
              </h3>
              <p
                className="text-[#6b7280] text-[15px] leading-relaxed"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
