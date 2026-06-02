import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";

function IconGradDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient gradientUnits="userSpaceOnUse" id={id} x1="20" x2="30" y1="1" y2="17">
        <stop stopColor="#016DFC" />
        <stop offset="0.5" stopColor="#6136FF" />
        <stop offset="1" stopColor="#FF751F" />
      </linearGradient>
    </defs>
  );
}

export interface Advantage {
  iconPath: string;
  gradId?: string;
  title: string;
  desc: string;
}

const defaultAdvantages = [
  {
    iconPath: svgPaths.p2f19e400,
    gradId: "advGrad1",
    title: "SSL",
    desc: "Secure your app with automatic SSL to keep connections encrypted.",
  },
  {
    iconPath: svgPaths.p5451480,
    gradId: "advGrad2",
    title: "Monitoring",
    desc: "Monitor app performance in real-time to keep systems stable and efficient.",
  },
  {
    iconPath: svgPaths.p1aa5ea00,
    gradId: "advGrad3",
    title: "Database Manager",
    desc: "Easily manage databases from creation to configuration and maintenance.",
  },
  {
    iconPath: svgPaths.p22b86980,
    gradId: "advGrad4",
    title: "File Manager",
    desc: "Access and manage app files directly from the dashboard without extra tools.",
  },
  {
    iconPath: svgPaths.p2c682a00,
    gradId: "advGrad5",
    title: "Terminal",
    desc: "Use the web-based terminal to run commands and configure your server.",
  },
  {
    iconPath: svgPaths.p3a0a9a00,
    gradId: "advGrad6",
    title: "Team Collaboration",
    desc: "Easily manage team access to collaborate efficiently on projects.",
  },
];

interface AdvantagesSectionProps {
  id?: string;
  title: string;
  description: string;
  advantages?: Advantage[];
}

export default function AdvantagesSection({ id = "features-section", title, description, advantages = defaultAdvantages }: AdvantagesSectionProps) {
  return (
    <div id={id}>
    <section className="bg-white py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <h2
            className="text-[#0a0d14] font-semibold"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(24px, 4vw, 48px)",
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

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {advantages.map((a, idx) => {
            const currentGradId = a.gradId || `adv-grad-${id}-${idx}`;
            return (
            <div
              key={a.title}
              className="bg-white rounded-[16px] p-8 flex flex-row gap-4 items-start"
              style={{ boxShadow: "0px 12px 16px rgba(14,22,52,0.08)" }}
            >
              <div className="w-8 h-8 shrink-0 mt-1">
                <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
                  <IconGradDefs id={currentGradId} />
                  <path d={a.iconPath} fill={`url(#${currentGradId})`} />
                </svg>
              </div>
              <div>
                <h3
                  className="text-[#0a0d14] font-semibold text-[17px] mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {a.title}
                </h3>
                <p
                  className="text-[#6b7280] text-[14px] leading-relaxed"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {a.desc}
                </p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
    </div>
  );
}
