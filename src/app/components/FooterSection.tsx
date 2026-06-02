import { PaasLogo } from "./PaasLogo";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features-section" },
      { label: "Pricing", href: "#pricing-section" },
      { label: "AI Hub", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about-section" },
      { label: "Blog", href: "#" },
      { label: "Support", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

interface FooterSectionProps {
  copyrightText?: string;
}

export default function FooterSection({ copyrightText = "© 2026 PAAS.ID. All rights reserved." }: FooterSectionProps) {
  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    if (href === "#") return;
    // Biarkan browser menghandle anchor scroll default
  };

  return (
    <footer
      className="pb-8"
      style={{
        background:
          "radial-gradient(ellipse 120% 80% at 50% 120%, #1C013A 0%, #0E011D 50%, #070010 75%, #000 100%)",
      }}
    >
      {/* Gradient divider line */}
      <div
        className="w-full h-1 mb-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #016DFC 2%, #6136FF 27%, #EFF6FF 52%, #FF751F 76%, #016DFC 101%)",
        }}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <PaasLogo />
            <p
              className="text-[rgba(255,255,255,0.71)] text-[15px] leading-relaxed"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300 }}
            >
              PAAS by IDCloudHost turbocharges your digital agency, eCommerce store or online business with a fast, secure and simple cloud hosting platform, backed by 24/7 support.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title} className="flex flex-col gap-2">
              <p
                className="text-white font-medium text-[17px] mb-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {col.title}
              </p>
              {col.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-[rgba(255,255,255,0.71)] text-[15px] hover:text-white transition-colors"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300 }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-[rgba(188,187,186,0.3)] mb-5" />

        {/* Copyright */}
        <p
          className="text-white text-[15px]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300 }}
        >
          {copyrightText}
        </p>
      </div>
    </footer>
  );
}
