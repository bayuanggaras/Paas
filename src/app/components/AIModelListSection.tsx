import { useState, useMemo } from "react";
import { Search, LayoutGrid, List as ListIcon } from "lucide-react";

const models = [
  { name: "claude-sonnet-4-5", provider: "anthropic", context: "200K", input: "$3.00", output: "$15.00" },
  { name: "claude-sonnet-4-6", provider: "anthropic", context: "200K", input: "$3.00", output: "$15.00" },
  { name: "claude-opus-4-5", provider: "anthropic", context: "200K", input: "$15.00", output: "$75.00" },
  { name: "gpt-4o", provider: "openai", context: "128K", input: "$5.00", output: "$15.00" },
  { name: "gpt-4-turbo", provider: "openai", context: "128K", input: "$10.00", output: "$30.00" },
  { name: "gemini-1.5-pro", provider: "google", context: "1M", input: "$3.50", output: "$10.50" },
  { name: "gemini-1.5-flash", provider: "google", context: "1M", input: "$0.35", output: "$1.05" },
  { name: "kimi-latest", provider: "moonshot", context: "128K", input: "$1.00", output: "$2.00" },
];

const providers = ["All provider", "Claude", "GPT", "Gemini", "Kimi"];

const providerDescriptions: Record<string, string> = {
  "All provider": "Browse our comprehensive list of world-class AI models from various leading providers.",
  "Claude": "Anthropic's top-tier models designed for intricate reasoning and detailed analysis.",
  "GPT": "OpenAI's industry-leading models for versatile tasks, from creative writing to complex coding.",
  "Gemini": "Google's most capable models built for native multimodality and high-performance reasoning.",
  "Kimi": "Moonshot AI's specialized models known for efficient processing and long-context capabilities.",
};

export default function AIModelListSection() {
  const [activeProvider, setActiveProvider] = useState("Claude");
  const [searchQuery, setSearchQuery] = useState("");

  // Melakukan pemfilteran model berdasarkan provider DAN input search
  const filteredModels = useMemo(() => {
    return models.filter((m) => {
      const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (activeProvider === "All provider") return matchesSearch;
      
      // Cek apakah provider tab sesuai dengan nama model atau field provider
      const matchesProvider = 
        m.name.toLowerCase().includes(activeProvider.toLowerCase()) || 
        m.provider.toLowerCase().includes(activeProvider.toLowerCase());
        
      return matchesSearch && matchesProvider;
    });
  }, [searchQuery, activeProvider]);

  return (
    <section className="bg-[#f9fafb] py-16 sm:py-20 lg:py-[100px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
        {/* Main header */}
        <div className="text-center mb-12">
          <h2 className="text-[#0a0d14] font-semibold text-[clamp(26px,4vw,48px)] leading-tight">
            Access the World's Leading AI Models
          </h2>
          <p className="mt-4 text-[#6B7280] text-[clamp(14px,1.5vw,18px)] max-w-[816px] mx-auto">
            Choose top AI models for chat, coding, research, data analysis, and automation in one platform.
          </p>
        </div>

        {/* Control bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          {/* Tab filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {providers.map((p) => {
              const isActive = p === activeProvider;
              return (
                <button
                  key={p}
                  onClick={() => setActiveProvider(p)}
                  className={`px-5 py-2.5 rounded-full text-[15px] font-medium transition-all whitespace-nowrap border cursor-pointer ${
                    isActive
                      ? "bg-[#573cff] text-white border-[#573cff] shadow-md shadow-[#573cff]/20"
                      : "bg-white text-[#6b7280] border-[#e5e7eb] hover:bg-gray-50"
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280] w-4 h-4" />
              <input
                type="text"
                placeholder="Search models"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#e5e7eb] rounded-xl text-[15px] focus:outline-none focus:ring-2 focus:ring-[#573cff]/20 focus:border-[#573cff] transition-all"
              />
            </div>
          </div>
        </div>

        {/* Section title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-[#0a0d14] font-semibold text-[22px]">{activeProvider} models</h3>
            <span className="text-[#573cff] font-semibold text-[22px]">({filteredModels.length} models)</span>
          </div>
          <p className="text-[#6B7280] text-[15px]">
            {providerDescriptions[activeProvider] || providerDescriptions["All provider"]}
          </p>
        </div>

        {/* Data list (list view) */}
        {filteredModels.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filteredModels.map((m) => (
            <div
              key={m.name}
              className="bg-white rounded-[16px] px-5 sm:px-6 py-[20px] hover:shadow-lg transition-all cursor-pointer group flex items-center gap-6"
              style={{ boxShadow: "0px 12px 16px rgba(14,22,52,0.08)" }}
            >
              {/* Abstract Icon */}
              <div className="w-10 h-10 flex items-center justify-center shrink-0">
                {m.provider === "google" || m.name.toLowerCase().includes("gemini") ? (
                  <svg width="32" height="32" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_gemini)">
                      <mask id="mask0_gemini" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="65" height="65">
                        <path d="M32.447 0C33.127 0 33.72 0.465 33.886 1.125C34.3933 3.14364 35.0618 5.11831 35.885 7.03C38.037 12.03 40.99 16.406 44.739 20.155C48.49 23.905 52.865 26.858 57.864 29.01C59.7761 29.833 61.7511 30.5014 63.77 31.009C64.43 31.175 64.894 31.767 64.894 32.447C64.894 33.127 64.43 33.72 63.769 33.886C61.7504 34.3933 59.7757 35.0618 57.864 35.885C52.864 38.037 48.489 40.99 44.739 44.739C40.99 48.49 38.037 52.865 35.885 57.864C35.0617 59.7761 34.3929 61.7511 33.885 63.77C33.8046 64.0907 33.6195 64.3754 33.3591 64.579C33.0986 64.7826 32.7776 64.8935 32.447 64.894C31.767 64.894 31.175 64.43 31.009 63.769C30.5013 61.7503 29.8325 59.7757 29.009 57.864C26.858 52.864 23.906 48.489 20.155 44.739C16.405 40.99 12.03 38.037 7.03 35.885C5.11823 35.0617 3.14358 34.3929 1.125 33.885C0.804288 33.8049 0.519484 33.62 0.315705 33.3597C0.111926 33.0994 0.000824564 32.7786 0 32.448C0 31.768 0.465 31.176 1.125 31.01C3.14367 30.5024 5.11834 29.8336 7.03 29.01C12.03 26.859 16.406 23.906 20.155 20.156C23.905 16.407 26.858 12.031 29.01 7.031C29.8329 5.11921 30.5014 3.14456 31.009 1.126C31.089 0.804936 31.2739 0.519783 31.5344 0.315792C31.7949 0.111801 32.1161 0.000658011 32.447 0Z" fill="black" />
                        <path d="M32.447 0C33.127 0 33.72 0.465 33.886 1.125C34.3933 3.14364 35.0618 5.11831 35.885 7.03C38.037 12.03 40.99 16.406 44.739 20.155C48.49 23.905 52.865 26.858 57.864 29.01C59.7761 29.833 61.7511 30.5014 63.77 31.009C64.43 31.175 64.894 31.767 64.894 32.447C64.894 33.127 64.43 33.72 63.769 33.886C61.7504 34.3933 59.7757 35.0618 57.864 35.885C52.864 38.037 48.489 40.99 44.739 44.739C40.99 48.49 38.037 52.865 35.885 57.864C35.0617 59.7761 34.3929 61.7511 33.885 63.77C33.8046 64.0907 33.6195 64.3754 33.3591 64.579C33.0986 64.7826 32.7776 64.8935 32.447 64.894C31.767 64.894 31.175 64.43 31.009 63.769C30.5013 61.7503 29.8325 59.7757 29.009 57.864C26.858 52.864 23.906 48.489 20.155 44.739C16.405 40.99 12.03 38.037 7.03 35.885C5.11823 35.0617 3.14358 34.3929 1.125 33.885C0.804288 33.8049 0.519484 33.62 0.315705 33.3597C0.111926 33.0994 0.000824564 32.7786 0 32.448C0 31.768 0.465 31.176 1.125 31.01C3.14367 30.5024 5.11834 29.8336 7.03 29.01C12.03 26.859 16.406 23.906 20.155 20.156C23.905 16.407 26.858 12.031 29.01 7.031C29.8329 5.11921 30.5014 3.14456 31.009 1.126C31.089 0.804936 31.2739 0.519783 31.5344 0.315792C31.7949 0.111801 32.1161 0.000658011 32.447 0Z" fill="url(#paint0_linear_gemini)" />
                      </mask>
                      <g mask="url(#mask0_gemini)">
                        <g filter="url(#filter0_f_gemini)">
                          <path d="M-5.86054 50.7339C1.63746 53.3969 10.2555 48.4039 13.3885 39.5819C16.5215 30.7609 12.9825 21.4509 5.48446 18.7879C-2.01354 16.1249 -10.6315 21.1179 -13.7655 29.9389C-16.8975 38.7609 -13.3585 48.0709 -5.86054 50.7339Z" fill="#FFE432" />
                        </g>
                        <g filter="url(#filter1_f_gemini)">
                          <path d="M27.4323 21.649C37.7323 21.649 46.0833 13.114 46.0833 2.58702C46.0833 -7.94098 37.7333 -16.475 27.4323 -16.475C17.1313 -16.475 8.7793 -7.93998 8.7793 2.58702C8.7793 13.114 17.1303 21.649 27.4323 21.649Z" fill="#FC413D" />
                        </g>
                        <g filter="url(#filter2_f_gemini)">
                          <path d="M20.1841 82.608C30.9371 82.083 39.1021 70.364 38.4211 56.434C37.7411 42.504 28.4711 31.637 17.7181 32.163C6.96509 32.689 -1.19991 44.407 -0.51891 58.337C0.16209 72.267 9.43109 83.134 20.1841 82.608Z" fill="#00B95C" />
                        </g>
                        <g filter="url(#filter5_f_gemini)">
                          <path d="M67.3909 42.993C77.5229 42.993 85.7369 35.083 85.7369 25.327C85.7369 15.57 77.5229 7.66003 67.3909 7.66003C57.2589 7.66003 49.0449 15.57 49.0449 25.327C49.0449 35.084 57.2589 42.993 67.3909 42.993Z" fill="#3186FF" />
                        </g>
                        <g filter="url(#filter6_f_gemini)">
                          <path d="M-13.0657 40.9439C-3.73567 48.0379 9.89333 45.8129 17.3763 35.9719C24.8593 26.1319 23.3633 12.4029 14.0333 5.30895C4.70333 -1.78605 -8.92467 0.438947 -16.4087 10.2799C-23.8917 20.1199 -22.3947 33.8499 -13.0657 40.9439Z" fill="#FBBC04" />
                        </g>
                        <g filter="url(#filter7_f_gemini)">
                          <path d="M34.7401 51.43C45.8751 59.086 60.6361 56.954 67.7081 46.666C74.7811 36.379 71.4871 21.834 60.3511 14.178C49.2151 6.52003 34.4551 8.65403 27.3821 18.94C20.3101 29.228 23.6031 43.773 34.7391 51.43H34.7401Z" fill="#3186FF" />
                        </g>
                        <g filter="url(#filter9_f_gemini)">
                          <path d="M31.7256 16.104C43.0516 5.59799 46.9386 -8.62601 40.4086 -15.666C33.8786 -22.706 19.4026 -19.898 8.07658 -9.39201C-3.24942 1.11399 -7.13742 15.338 -0.606425 22.378C5.92358 29.418 20.3996 26.61 31.7256 16.104Z" fill="#FC413D" />
                        </g>
                        <g filter="url(#filter10_f_gemini)">
                          <path d="M8.50923 53.8381C15.2412 58.6561 22.9692 59.3881 25.7712 55.4741C28.5732 51.5591 25.3872 44.4801 18.6552 39.6621C11.9242 34.8441 4.19523 34.1121 1.39423 38.0261C-1.40777 41.9411 1.77723 49.0201 8.50923 53.8381Z" fill="#FFEE48" />
                        </g>
                      </g>
                    </g>
                    <defs>
                      <filter id="filter0_f_gemini" x="-19.8263" y="13.1517" width="39.2755" height="43.2185" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="2.46" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <filter id="filter1_f_gemini" x="-15.0027" y="-40.257" width="84.8687" height="85.688" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="11.891" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <filter id="filter2_f_gemini" x="-20.7766" y="11.9267" width="79.4555" height="90.9177" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="10.109" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <filter id="filter5_f_gemini" x="29.8329" y="-11.552" width="75.1154" height="73.757" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="9.606" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <filter id="filter6_f_gemini" x="-38.5839" y="-16.2532" width="78.1365" height="78.7584" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="8.706" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <filter id="filter7_f_gemini" x="8.10625" y="-5.96699" width="78.8773" height="77.541" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="7.775" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <filter id="filter9_f_gemini" x="-15.5274" y="-31.2969" width="70.8556" height="69.3059" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="5.876" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <filter id="filter10_f_gemini" x="-14.169" y="20.9635" width="55.5041" height="51.5731" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="7.273" result="effect1_foregroundBlur_gemini" />
                      </filter>
                      <linearGradient id="paint0_linear_gemini" x1="18.447" y1="43.42" x2="52.153" y2="15.004" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#4893FC" />
                        <stop offset="0.27" stopColor="#4893FC" />
                        <stop offset="0.777" stopColor="#969DFF" />
                        <stop offset="1" stopColor="#BD99FE" />
                      </linearGradient>
                      <clipPath id="clip0_gemini">
                        <rect width="65" height="65" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                ) : m.provider === "openai" || m.name.toLowerCase().includes("gpt") ? (
                  <svg width="32" height="32" viewBox="0 0 316 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M294.93 130.97C302.19 109.18 299.69 85.31 288.08 65.49C270.62 35.09 235.52 19.45 201.24 26.81C185.99 9.63002 164.08 -0.139981 141.11 1.93887e-05C106.07 -0.0799806 74.9802 22.48 64.2002 55.82C41.6902 60.43 22.2602 74.52 10.8902 94.49C-6.6998 124.81 -2.6898 163.03 20.8102 189.03C13.5502 210.82 16.0502 234.69 27.6602 254.51C45.1202 284.91 80.2202 300.55 114.5 293.19C129.74 310.37 151.66 320.14 174.63 319.99C209.69 320.08 240.79 297.5 251.57 264.13C274.08 259.52 293.51 245.43 304.88 225.46C322.45 195.14 318.43 156.95 294.94 130.95L294.93 130.97ZM174.65 299.08C160.62 299.1 147.03 294.19 136.26 285.2C136.75 284.94 137.6 284.47 138.15 284.13L201.87 247.33C205.13 245.48 207.13 242.01 207.11 238.26V148.43L234.04 163.98C234.33 164.12 234.52 164.4 234.56 164.72V239.11C234.52 272.19 207.73 299.01 174.65 299.08ZM45.8102 244.05C38.7802 231.91 36.2502 217.68 38.6602 203.87C39.1302 204.15 39.9602 204.66 40.5502 205L104.27 241.8C107.5 243.69 111.5 243.69 114.74 241.8L192.53 196.88V227.98C192.55 228.3 192.4 228.61 192.15 228.81L127.74 266C99.0502 282.52 62.4102 272.7 45.8202 244.05H45.8102ZM29.0402 104.96C36.0402 92.8 47.0902 83.5 60.2502 78.67C60.2502 79.22 60.2202 80.19 60.2202 80.87V154.48C60.2002 158.22 62.2002 161.69 65.4502 163.54L143.24 208.45L116.31 224C116.04 224.18 115.7 224.21 115.4 224.08L50.9802 186.86C22.3502 170.28 12.5302 133.65 29.0302 104.97L29.0402 104.96ZM250.3 156.45L172.51 111.53L199.44 95.99C199.71 95.81 200.05 95.78 200.35 95.91L264.77 133.1C293.45 149.67 303.28 186.36 286.71 215.04C279.7 227.18 268.66 236.48 255.51 241.32V165.51C255.54 161.77 253.55 158.31 250.31 156.45H250.3ZM277.1 116.11C276.63 115.82 275.8 115.32 275.21 114.98L211.49 78.18C208.26 76.29 204.26 76.29 201.02 78.18L123.23 123.1V92C123.21 91.68 123.36 91.37 123.61 91.17L188.02 54.01C216.71 37.46 253.39 47.31 269.93 76.01C276.92 88.13 279.45 102.32 277.08 116.11H277.1ZM108.59 171.54L81.6502 155.99C81.3602 155.85 81.1702 155.57 81.1302 155.25V80.86C81.1502 47.74 108.02 20.9 141.14 20.92C155.15 20.92 168.71 25.84 179.48 34.8C178.99 35.06 178.15 35.53 177.59 35.87L113.87 72.67C110.61 74.52 108.61 77.98 108.63 81.73L108.59 171.52V171.54ZM123.22 140L157.87 119.99L192.52 139.99V180L157.87 200L123.22 180V140Z" fill="#10a37f" />
                  </svg>
                ) : m.provider === "moonshot" || m.name.toLowerCase().includes("kimi") ? (
                  <svg width="32" height="32" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.9224 0C11.1774 0 11.422 0.101301 11.6023 0.281617C11.7826 0.461933 11.8839 0.706494 11.8839 0.9615C11.8839 1.21651 11.7826 1.46107 11.6023 1.64138C11.422 1.8217 11.1774 1.923 10.9224 1.923H10.0744C10.0596 1.92307 10.0448 1.92019 10.031 1.91454C10.0173 1.90889 10.0048 1.90058 9.99421 1.89008C9.98367 1.87958 9.9753 1.8671 9.96959 1.85336C9.96388 1.83962 9.96094 1.82488 9.96094 1.81V0.9615C9.96094 0.4305 10.3914 0 10.9224 0Z" fill="#1783FF" />
                    <path d="M5.5325 5.59956L9.161 1.99956C9.2295 1.93156 9.191 1.79456 9.103 1.79456H7.15C7.13904 1.79468 7.12822 1.797 7.11817 1.80138C7.10812 1.80576 7.09905 1.81211 7.0915 1.82006L3.1815 5.69806C3.1205 5.75806 3.0305 5.70456 3.0305 5.60856V1.91006C3.0305 1.84656 2.989 1.79506 2.938 1.79506H1.593C1.5415 1.79506 1.5 1.84656 1.5 1.91006V9.88506C1.5 9.94906 1.5415 10.0001 1.593 10.0001H2.938C2.9895 10.0001 3.031 9.94906 3.031 9.88506V8.26006C3.031 8.22556 3.0435 8.19256 3.0655 8.17106L4.2775 6.96806C4.29037 6.95418 4.3078 6.94538 4.32661 6.94327C4.34543 6.94116 4.36437 6.94587 4.38 6.95656L7.622 9.34256C8.13691 9.69334 8.72947 9.91351 9.3485 9.98406C9.4025 9.99006 9.4485 9.93656 9.4485 9.86906V8.33906C9.4485 8.28056 9.4135 8.23306 9.3665 8.22556C9.00321 8.16686 8.65723 8.02911 8.353 7.82206L5.5465 5.79006C5.488 5.75106 5.4805 5.65056 5.5325 5.59956Z" fill="black" />
                  </svg>
                ) : (
                  <svg width="32" height="32" viewBox="0 0 149 149" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M29.05 98.54L58.19 82.19L58.68 80.77L58.19 79.98H56.77L51.9 79.68L35.25 79.23L20.81 78.63L6.82 77.88L3.3 77.13L0 72.78L0.340004 70.61L3.3 68.62L7.54 68.99L16.91 69.63L30.97 70.6L41.17 71.2L56.28 72.77H58.68L59.02 71.8L58.2 71.2L57.56 70.6L43.01 60.74L27.26 50.32L19.01 44.32L14.55 41.28L12.3 38.43L11.33 32.21L15.38 27.75L20.82 28.12L22.21 28.49L27.72 32.73L39.49 41.84L54.86 53.16L57.11 55.03L58.01 54.39L58.12 53.94L57.11 52.25L48.75 37.14L39.83 21.77L35.86 15.4L34.81 11.58C34.44 10.01 34.17 8.69 34.17 7.08L38.78 0.820007L41.33 0L47.48 0.820007L50.07 3.07001L53.89 11.81L60.08 25.57L69.68 44.28L72.49 49.83L73.99 54.97L74.55 56.54H75.52V55.64L76.31 45.1L77.77 32.16L79.19 15.51L79.68 10.82L82 5.2L86.61 2.16L90.21 3.88L93.17 8.12L92.76 10.86L91 22.3L87.55 40.22L85.3 52.22H86.61L88.11 50.72L94.18 42.66L104.38 29.91L108.88 24.85L114.13 19.26L117.5 16.6H123.87L128.56 23.57L126.46 30.77L119.9 39.09L114.46 46.14L106.66 56.64L101.79 65.04L102.24 65.71L103.4 65.6L121.02 61.85L130.54 60.13L141.9 58.18L147.04 60.58L147.6 63.02L145.58 68.01L133.43 71.01L119.18 73.86L97.96 78.88L97.7 79.07L98 79.44L107.56 80.34L111.65 80.56H121.66L140.3 81.95L145.17 85.17L148.09 89.11L147.6 92.11L140.1 95.93L129.98 93.53L106.36 87.91L98.26 85.89H97.14V86.56L103.89 93.16L116.26 104.33L131.75 118.73L132.54 122.29L130.55 125.1L128.45 124.8L114.84 114.56L109.59 109.95L97.7 99.94H96.91V100.99L99.65 105L114.12 126.75L114.87 133.42L113.82 135.59L110.07 136.9L105.95 136.15L97.48 124.26L88.74 110.87L81.69 98.87L80.83 99.36L76.67 144.17L74.72 146.46L70.22 148.18L66.47 145.33L64.48 140.72L66.47 131.61L68.87 119.72L70.82 110.27L72.58 98.53L73.63 94.63L73.56 94.37L72.7 94.48L63.85 106.63L50.39 124.82L39.74 136.22L37.19 137.23L32.77 134.94L33.18 130.85L35.65 127.21L50.39 108.46L59.28 96.84L65.02 90.13L64.98 89.16H64.64L25.49 114.58L18.52 115.48L15.52 112.67L15.89 108.06L17.31 106.56L29.08 98.46L29.04 98.5L29.05 98.54Z" fill="#D97757" />
                  </svg>
                )}
              </div>

              <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-4 items-center">
                {/* Column 1: Model */}
                <div>
                  <span className="block text-[14px] text-[#6B7280] font-normal mb-1.5">Model</span>
                  <span className="text-[#0a0d14] font-medium text-[16px] group-hover:text-[#573cff] transition-colors block">
                    {m.name}
                  </span>
                </div>

                {/* Column 2: Provider */}
                <div className="col-span-1">
                  <span className="block text-[14px] text-[#6B7280] font-normal mb-1.5">Provider</span>
                  <span className="text-[#0a0d14] text-[16px] font-medium">{m.provider}</span>
                </div>

                {/* Column 3: Context */}
                <div className="col-span-1">
                  <span className="block text-[14px] text-[#6B7280] font-normal mb-1.5">Context</span>
                  <span className="text-[#0a0d14] text-[16px] font-medium bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                    {m.context}
                  </span>
                </div>

                {/* Column 4: Input / 1M Tokens */}
                <div className="col-span-1">
                  <span className="block text-[14px] text-[#6B7280] font-normal mb-1.5">Input / 1m tokens</span>
                  <span className="text-[#0a0d14] text-[16px] font-medium">{m.input}</span>
                </div>

                {/* Column 5: Output / 1M Tokens */}
                <div>
                  <span className="block text-[14px] text-[#6B7280] font-normal mb-1.5">Output / 1m tokens</span>
                  <span className="text-[#0a0d14] text-[16px] font-medium">{m.output}</span>
                </div>
              </div> 
            </div>
          ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-20 text-center bg-white rounded-[16px] border border-dashed border-[#e5e7eb] shadow-sm">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gray-50 rounded-full">
                <Search className="w-8 h-8 text-[#6B7280] opacity-40" />
              </div>
            </div>
            <h3 className="text-[#0a0d14] font-semibold text-[18px]">No models found</h3>
            <p className="text-[#6B7280] text-[15px] mt-2 max-w-[400px] mx-auto">
              We couldn't find any models matching "{searchQuery}". Please try a different search term or check your spelling.
            </p>
            <button 
              onClick={() => setSearchQuery("")}
              className="mt-6 text-[#573cff] font-semibold text-[15px] hover:underline"
            >
              Clear search query
            </button>
          </div>
        )}

        {/* Footer text */}
        <div className="mt-8">
          <p className="text-[#6B7280] text-[14px]">
            Showing {filteredModels.length} of {models.length} models available
          </p>
        </div>
      </div>
    </section>
  );
}