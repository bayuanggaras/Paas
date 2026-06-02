import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";

export function PaasLogo() {
  return (
    <div className="flex items-center gap-1">
      <div className="relative shrink-0" style={{ width: 41, height: 47 }}>
        <svg viewBox="0 0 41.2632 47.2415" fill="none" className="absolute inset-0 size-full">
          <path d={svgPaths.p38672d00} fill="#573CFF" />
          <path d={svgPaths.p509de00} fill="url(#paasLogoGrad)" />
          <defs>
            <linearGradient id="paasLogoGrad" x1="20.5616" x2="20.5616" y1="15.2407" y2="30.0271" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F74C55" />
              <stop offset="1" stopColor="#FF751F" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span
        className="text-white font-semibold tracking-tight"
        style={{ fontFamily: "'Poppins', sans-serif", fontSize: 28, letterSpacing: "-0.7px" }}
      >
        Paas
      </span>
    </div>
  );
}
