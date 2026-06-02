import { useState } from "react";
import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";
import { Slider } from "../components/ui/slider"; // Import Slider component
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

const defaultProviders = ["IDCloudHost", "AWS", "Google Cloud"];

const vCpuOptions = [1, 2, 4, 8, 16];
const memOptions = [1, 2, 4, 8, 16];
interface PricingSectionProps {
  id?: string;
  title?: string;
  description?: string;
  providers?: string[];
}

export default function PricingSection({
  id = "pricing-section",
  title = "Set prices to fit your business",
  description = "Configure your vCPU, memory, and storage — pay only for what you use",
  providers = defaultProviders,
}: PricingSectionProps) {
  const [activeProvider, setActiveProvider] = useState(0);
  const [vcpuIdx, setVcpuIdx] = useState(0);
  const [memIdx, setMemIdx] = useState(0);
  const [nodeClass, setNodeClass] = useState("Basic"); // "Basic" or "Intel Pro"

  const vcpuRate = nodeClass === "Intel Pro" ? 48 : 32;
  const memRate = nodeClass === "Intel Pro" ? 48 : 32;

  const vcpu = vCpuOptions[vcpuIdx];
  const mem = memOptions[memIdx];
  const hourly = vcpu * vcpuRate + mem * memRate;
  const monthly = hourly * 730;

  return (
    <div id={id} className="scroll-mt-20">
    <section className="bg-[#f9fafb] py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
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

        {/* Provider Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 scrollbar-hide justify-center">
            {providers.map((p, i) => {
              const isAvailable = i === 0;
              const isSelected = activeProvider === i;
              return (
                <button
                  key={p}
                  onClick={() => setActiveProvider(i)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[15px] font-medium transition-all whitespace-nowrap border cursor-pointer ${
                    isSelected
                      ? "bg-[#573cff] text-white border-[#573cff] shadow-md shadow-[#573cff]/20"
                      : "bg-white text-[#6b7280] border-[#e5e7eb] hover:bg-gray-50"
                  }`}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {p}
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isSelected 
                        ? "bg-white/20 text-white" 
                        : "bg-gray-100 text-[#6B7280]"
                    }`}
                  >
                    {isAvailable ? "Available" : "Upcoming"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards */}
        <div className="flex flex-col lg:flex-row gap-6 lg:items-start">
          {/* Configurator */}
          <div
            className="flex-1 bg-white rounded-[16px] p-6 sm:p-8"
            style={{ boxShadow: "0px 12px 16px rgba(14,22,52,0.08)" }}
          >
            <h3
              className="text-[#0a0d14] font-semibold text-[22px] mb-5"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {providers[activeProvider]}
            </h3>

            {/* Select Node Class */}
            <div className="mb-5 flex flex-col gap-1">
              <div className="flex items-center justify-between mb-1">
                <span
                  className="text-[#0a0d14] font-semibold text-[17px]"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Select Node Class
                </span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-[16px] border border-[#e5e7eb] cursor-pointer bg-white transition-all hover:bg-gray-50 focus:outline-none group">
                      <span className="text-[#0a0d14] font-semibold text-[15px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {nodeClass}
                      </span>
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 transition-transform group-data-[state=open]:rotate-180">
                        <path d="M17 10.25L12 15.25L7 10.25" stroke="#0A0D14" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-white border-[#e5e7eb] rounded-[16px] min-w-[160px] p-1 shadow-xl z-50">
                    <DropdownMenuItem 
                      onSelect={() => setNodeClass("Basic")} 
                      className="px-4 py-2 text-[15px] font-medium text-[#0a0d14] rounded-[12px] cursor-pointer hover:bg-gray-100 focus:bg-gray-100 outline-none"
                    >
                      Basic
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onSelect={() => setNodeClass("Intel Pro")} 
                      className="px-4 py-2 text-[15px] font-medium text-[#0a0d14] rounded-[12px] cursor-pointer hover:bg-gray-100 focus:bg-gray-100 outline-none"
                    >
                      Intel Pro
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <p
                className="text-[#6b7280] text-[14px]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {nodeClass === "Basic"
                  ? "General purpose instances for standard workloads."
                  : "High-performance instances optimized for demanding workloads."}
              </p>
            </div>

            {/* vCPU Slider */}
            <div className="mb-5">
              <p
                className="text-[#0a0d14] font-semibold text-[17px] mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                vCPU
              </p>
              <div className="flex items-center gap-4">
                {/* Mengganti input type="range" dengan komponen Slider */}
                <Slider
                  min={0}
                  max={vCpuOptions.length - 1}
                  step={1}
                  value={[vcpuIdx]} // Slider component expects an array for value
                  onValueChange={(val) => setVcpuIdx(val[0])} // onValueChange returns an array
                  className="flex-1"
                  thumbContent={
                    <div className="flex items-center gap-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </div>
                  }
                />
                <span
                  className="text-[#0a0d14] font-semibold text-[16px] whitespace-nowrap w-20 text-right"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {vcpu} vCPU
                </span>
              </div>
              <p
                className="text-[#6b7280] text-[12px] mt-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Rate: Rp {vcpuRate} /vCPU/hr (Standard tier)
              </p>
            </div>

            {/* Memory Slider */}
            <div className="mb-6">
              <p
                className="text-[#0a0d14] font-semibold text-[17px] mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Memory
              </p>
              <div className="flex items-center gap-4">
                {/* Mengganti input type="range" dengan komponen Slider */}
                <Slider
                  min={0}
                  max={memOptions.length - 1}
                  step={1}
                  value={[memIdx]}
                  onValueChange={(val) => setMemIdx(val[0])}
                  className="flex-1"
                  thumbContent={
                    <div className="flex items-center gap-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </div>
                  }
                />
                <span
                  className="text-[#0a0d14] font-semibold text-[16px] whitespace-nowrap w-20 text-right"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {mem} GB
                </span>
              </div>
              <p
                className="text-[#6b7280] text-[12px] mt-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Rate: Rp {memRate} /GB/hr (Standard tier)
              </p>
            </div>

            <p
              className="text-[#6b7280] text-[12px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              * Prices shown for IDCloudhost Singapore region · Basic node class
            </p>
          </div>

          {/* Pricing Summary */}
          <div
            className="bg-white rounded-[16px] p-6 sm:p-8 flex flex-col gap-4 lg:w-[420px] shrink-0"
            style={{ 
              boxShadow: "0px 12px 16px rgba(14,22,52,0.08)",
              border: "2px solid transparent",
              backgroundImage: "linear-gradient(white, white), linear-gradient(135deg, #016DFC 0%, #6136FF 25%, #EFF6FF 50%, #FF751F 75%, #016DFC 100%)",
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
            }}
          >
            <h3
              className="text-[#0a0d14] font-semibold text-[22px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Estimated Pricing
            </h3>

            <div className="flex flex-col gap-3 text-[15px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <div className="flex justify-between">
                <span className="text-[#6b7280]">Node Class</span>
                <span className="text-[#0a0d14] font-semibold">{nodeClass}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6b7280]">vCPU ({vcpu}vCPU)</span>
                <span className="text-[#0a0d14] font-semibold">Rp {vcpu * vcpuRate}/hr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6b7280]">Memory ({mem}GB)</span>
                <span className="text-[#0a0d14] font-semibold">Rp {mem * memRate}/hr</span>
              </div>
            </div>

            <div className="h-px bg-[#e5e7eb]" />

            <div>
              <p
                className="text-[#0a0d14] text-[15px]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                per hour
              </p>
              <div className="flex items-baseline gap-1">
                <span
                  className="font-semibold text-[30px]"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    backgroundImage:
                      "linear-gradient(170deg, #016DFC 22%, #6136FF 47%, #FF751F 72%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Rp {hourly.toLocaleString()}
                </span>
                <span className="text-[#6b7280] text-[15px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  /hr
                </span>
              </div>
            </div>

            <div>
              <p
                className="text-[#0a0d14] text-[15px]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                est. monthly
              </p>
              <div className="flex items-baseline gap-1">
                <span
                  className="font-semibold text-[20px] text-[#0a0d14]"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Rp {monthly.toLocaleString()}
                </span>
                <span className="text-[#6b7280] text-[15px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  /mo
                </span>
              </div>
            </div>

            <p
              className="text-[#6b7280] text-[13px] leading-relaxed"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Compute pricing only — storage billed separately based on type and usage.
            </p>

            <button
              className="w-full flex items-center justify-center gap-4 py-4 rounded-[12px] text-white font-semibold text-[15px] hover:opacity-90 transition-opacity"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                backgroundColor: "#573cff",
              }}
            >
              Get Started
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                <path d={svgPaths.p15a24580} fill="white" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
