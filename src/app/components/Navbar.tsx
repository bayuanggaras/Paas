import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PaasLogo } from "./PaasLogo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/#pricing-section" },
  { label: "Template", href: "/#about-section" },
  { label: "AI Hub", href: "/aihub" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("/");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isManualScroll, setIsManualScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Jangan update active saat sedang smooth scroll dari klik
      if (isManualScroll) return;

      const offset = 120;
      let current = window.location.pathname === "/aihub" ? "/aihub" : "/";

      for (const link of navLinks) {
        // Hilangkan deteksi highlight active untuk menu yang di-disable (Pricing & Template)
        if (link.label === "Pricing" || link.label === "Template") {
          continue;
        }

        const id = link.href.split("#")[1];
        if (!id) continue;
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = link.href;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isManualScroll]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const link = navLinks.find((l) => l.href === href);
    if (link?.label === "Pricing" || link?.label === "Template") {
      e.preventDefault();
      return;
    }

    setOpen(false);

    // Jika klik Homepage saat sudah di Homepage, scroll ke atas seketika (tanpa auto scroll)
    if (href === "/" && window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0 });
      setActiveSection("/");
      return;
    }

    // Jika berada di AI Hub dan klik menu beranda (anchor), biarkan navigasi standar ke Homepage
    if (href.includes("#") && window.location.pathname === "/") {
      // Jika sudah di Homepage, biarkan browser jump ke anchor tanpa smooth scroll custom
      setActiveSection(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "pt-4 px-4 sm:px-8" : "pt-0 px-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ${
          isScrolled
            ? "max-w-[1200px] rounded-[24px] border border-white/20 shadow-2xl bg-[rgba(10,13,20,0.85)]"
            : "max-w-full border-b border-white/10 bg-[rgba(10,13,20,0.7)]"
        }`}
        style={{ backdropFilter: "blur(16px)" }}
      >
        <div
          className={`mx-auto flex items-center justify-between py-4 gap-4 transition-all duration-500 ${
            isScrolled ? "px-6" : "px-4 sm:px-8 lg:px-[100px]"
          }`}
        >
          <button
            onClick={() => {
              if (window.location.pathname === "/") {
                window.scrollTo({ top: 0 });
                setActiveSection("/");
              } else {
                window.location.href = "/";
              }
              setOpen(false);
            }}
            className="cursor-pointer hover:opacity-80 transition-opacity flex items-center"
          >
            <PaasLogo />
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`px-3 py-2 text-[15px] rounded-[4px] transition-colors whitespace-nowrap ${
                    isActive ? "text-white font-semibold" : "text-[#b6b8c2] hover:text-white font-normal"
                  }`}
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    ...(isActive ? {
                      backgroundImage:
                        "linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
                      backgroundSize: "100% 2px",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "bottom",
                    } : {}),
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Sign In - Desktop */}
          <div
            className="hidden lg:block"
            style={{
              padding: "1.2px",
              borderRadius: "27px",
              background: "linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
            }}
          >
            <button
              className="flex items-center px-6 py-2 rounded-[25px] text-white text-[15px] font-semibold hover:scale-105 transition-transform active:scale-95"
              style={{
                background: "linear-gradient(to bottom, #110122, #191e35)",
                border: "none",
                boxShadow: "0px 4px 2px rgba(0,0,0,0.2)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                cursor: "pointer",
              }}
            >
              Sign in
            </button>
          </div>

          {/* Hamburger - Mobile */}
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-b border-white/10"
            style={{ backgroundColor: "rgba(10, 13, 20, 0.97)" }}
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-3 py-3 text-[15px] rounded-[4px] ${
                      isActive ? "text-white font-semibold" : "text-[#b6b8c2]"
                    }`}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    onClick={(e) => scrollToSection(e, link.href)}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div
                className="mt-2"
                style={{
                  padding: "1.2px",
                  borderRadius: "27px",
                  background: "linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
                }}
              >
                <button
                  className="w-full flex items-center justify-center px-6 py-3 rounded-[25px] text-white text-[15px] font-semibold hover:scale-105 transition-transform active:scale-95"
                  style={{
                    background: "linear-gradient(to bottom, #110122, #191e35)",
                    border: "none",
                    boxShadow: "0px 4px 2px rgba(0,0,0,0.2)",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    cursor: "pointer",
                  }}
                >
                  Sign in
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}