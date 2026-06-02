import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AdvantagesSection from "../components/AdvantagesSection";
import FooterSection from "../components/FooterSection";
import AIModelListSection from "../components/AIModelListSection";
import FAQSection, { FAQItem } from "../components/FAQSection";
import svgPaths from "../../imports/PaasLp/svg-2py26fi59u";
import HowItWorksSection, { Step } from "../components/HowItWorksSection";
import imgAIHero from "../../imports/PaasLp/Group1000004817.png";
import CTASection from "../components/CTASection";


const aihubFaqs: FAQItem[] = [
  {
    question: "What is AI Hub?",
    answer:
      "AI Hub is an OpenAI compatible API gateway that lets you access 100+ AI models from multiple vendors OpenAI, Anthropic, Google, Meta, and more using a single API key. No separate vendor accounts needed.",
  },
  {
    question: "How is pricing calculated?",
    answer:
      "Pricing is per-token. You pay based on the number of input and output tokens consumed by each API call. Rates vary by model and are charged in USD per 1 million tokens.",
  },
  {
    question: "Is the API OpenAI-compatible?",
    answer:
      "Yes. AI Hub uses the standard OpenAI chat completions format. You can use the official OpenAI Python/Node.js SDKs just change the base URL and API key.",
  },
  {
    question: "Do I need separate accounts for each AI provider?",
    answer:
      "No. AI Hub bridges multiple providers under one account and one API key. Sign up once and access everything.",
  },
  {
    question: "Can I set spending limits?",
    answer:
      "Yes. You can set budget caps per API key, per team, with daily or monthly durations. Usage is tracked in real time on the dashboard.",
  },
  {
    question: "What happens if a model is unavailable?",
    answer:
      "AI Hub monitors provider health and routes requests to available endpoints. If a specific model is down at the provider level, you will receive a clear error response.",
  },
];

// Contoh: override advantages khusus AI Hub
const aiHubAdvantages = [
  {
    iconPath: svgPaths.p2c682a00,
    gradId: "aiAdvGrad1",
    title: "Single API Key",
    desc: "One key to access 100+ models across all major providers",
  },
  {
    iconPath: "M27.2894 11.5917L27.6182 10.8375C28.2042 9.49264 29.2597 8.42189 30.5767 7.83612L31.5895 7.38564C32.1373 7.14205 32.1373 6.34509 31.5895 6.1015L30.6334 5.6762C29.2825 5.07536 28.2081 3.96498 27.6321 2.57445L27.2945 1.75938C27.0593 1.19133 26.2747 1.19133 26.0394 1.75938L25.7018 2.57445C25.1259 3.96498 24.0515 5.07536 22.7006 5.6762L21.7443 6.1015C21.1967 6.34509 21.1967 7.14205 21.7443 7.38564L22.7573 7.83612C24.0743 8.42189 25.1298 9.49264 25.7158 10.8375L26.0445 11.5917C26.2851 12.1439 27.0489 12.1439 27.2894 11.5917ZM7.73357 21.3333H10.6056L11.4056 19.3333H15.2615L16.0615 21.3333H18.9335L14.6669 10.6667H12.0002L7.73357 21.3333ZM13.3336 14.5136L14.1949 16.6667H12.4723L13.3336 14.5136ZM20.0003 21.3333V10.6667H22.667V21.3333H20.0003ZM4.00033 4.00001C3.26395 4.00001 2.66699 4.59697 2.66699 5.33334V26.6667C2.66699 27.4031 3.26395 28 4.00033 28H28.0003C28.7367 28 29.3337 27.4031 29.3337 26.6667V14.6667H26.667V25.3333H5.33366V6.66668H18.667V4.00001H4.00033Z",
    gradId: "aiAdvGrad2",
    title: "OpenAI Compatible",
    desc: "Drop in replacement use existing OpenAI SDKs and libraries",
  },
  {
    iconPath: "M9.33338 9.33332V3.99999C9.33338 3.26362 9.93033 2.66666 10.6667 2.66666H28.0001C28.7365 2.66666 29.3334 3.26362 29.3334 3.99999V21.3333C29.3334 22.0697 28.7365 22.6667 28.0001 22.6667H22.667V27.99C22.667 28.7319 22.0683 29.3333 21.3237 29.3333H4.01003C3.26814 29.3333 2.66699 28.7348 2.66699 27.99L2.67067 10.6766C2.67083 9.93475 3.26939 9.33332 4.01399 9.33332H9.33338ZM12 9.33332H21.3239C22.0657 9.33332 22.667 9.93188 22.667 10.6766V20H26.6667V5.33332H12V9.33332ZM5.33706 12L5.33394 26.6667H20.0003V12H5.33706Z",
    gradId: "aiAdvGrad3",
    title: "Multi Vendor",
    desc: "OpenAI, Anthropic, Google, Meta, Mistral and more",
  },
  {
    iconPath: "M9.5093 27.6495C5.4273 25.37 2.66699 21.0074 2.66699 16C2.66699 8.63622 8.63653 2.66669 16.0003 2.66669C23.3641 2.66669 29.3337 8.63622 29.3337 16C29.3337 21.0074 26.5734 25.37 22.4914 27.6495L21.2969 25.261C24.5054 23.4219 26.667 19.9634 26.667 16C26.667 10.109 21.8914 5.33335 16.0003 5.33335C10.1093 5.33335 5.33366 10.109 5.33366 16C5.33366 19.9634 7.49525 23.4219 10.7038 25.261L9.5093 27.6495ZM11.8994 22.8704C9.56394 21.4734 8.00033 18.9192 8.00033 16C8.00033 11.5817 11.582 8.00002 16.0003 8.00002C20.4186 8.00002 24.0003 11.5817 24.0003 16C24.0003 18.9192 22.4367 21.4734 20.1013 22.8704L18.9033 20.4748C20.3662 19.5239 21.3337 17.875 21.3337 16C21.3337 13.0545 18.9458 10.6667 16.0003 10.6667C13.0548 10.6667 10.667 13.0545 10.667 16C10.667 17.875 11.6344 19.5239 13.0974 20.4748L11.8994 22.8704ZM16.0003 21.3334L20.0003 29.3334H12.0003L16.0003 21.3334Z",
    gradId: "aiAdvGrad4",
    title: "Low Latency",
    desc: "Direct routing to provider endpoints with minimal overhead",
  },
  {
    iconPath: "M16.0062 29.337C8.6424 29.337 2.67285 23.3675 2.67285 16.0036C2.67285 8.63988 8.6424 2.67035 16.0062 2.67035C23.3699 2.67035 29.3395 8.63988 29.3395 16.0036C29.3395 23.3675 23.3699 29.337 16.0062 29.337ZM16.0062 26.6703C21.8973 26.6703 26.6729 21.8947 26.6729 16.0036C26.6729 10.1126 21.8973 5.33702 16.0062 5.33702C10.1151 5.33702 5.33952 10.1126 5.33952 16.0036C5.33952 21.8947 10.1151 26.6703 16.0062 26.6703ZM16.0062 9.40402L22.6058 16.0036L16.0062 22.6033L9.40653 16.0036L16.0062 9.40402ZM16.0062 13.1753L13.1778 16.0036L16.0062 18.8321L18.8346 16.0036L16.0062 13.1753Z",
    gradId: "aiAdvGrad5",
    title: "Pay per Token",
    desc: "No subscriptions — pay only for the tokens you consume",
  },
  {
    iconPath: "M24.0062 9.33303H28.0062C28.7426 9.33303 29.3395 9.92997 29.3395 10.6664V26.6664C29.3395 27.4028 28.7426 27.9997 28.0062 27.9997H4.00618C3.26981 27.9997 2.67285 27.4028 2.67285 26.6664V5.33303C2.67285 4.59664 3.26981 3.99969 4.00618 3.99969H24.0062V9.33303ZM5.33952 11.9997V25.333H26.6729V11.9997H5.33952ZM5.33952 6.66636V9.33303H21.3395V6.66636H5.33952ZM20.0062 17.333H24.0062V19.9997H20.0062V17.333Z",
    gradId: "aiAdvGrad6",
    title: "Team Budget Control",
    desc: "Set per-key spend limits and track usage per team member",
  },
];

// Konten How It Works khusus untuk AI Hub
const aiHubSteps: Step[] = [
  {
    num: "1",
    title: "Create Account",
    desc: "Sign up in seconds and get access to your unified AI dashboard instantly.",
  },
  {
    num: "2",
    title: "Generate an API Key",
    desc: "Create an API key from the AI Hub console and choose the models you want to use from OpenAI, Anthropic, Google, Meta and more.",
  },
  {
    num: "3",
    title: "Start Building with Any Model",
    desc: "Update your OpenAI SDK base URL, make your first API call and instantly access 100+ AI models through one unified endpoint.",
  },
];

export default function AIHubPage() {
  return (
    <div className="bg-[#0a0d14] min-h-screen overflow-x-hidden">
      <Navbar />

      <main>
        <HeroSection
          title={<>One API Key<br />100+ AI Models</>}
          subtitle="Access OpenAI, Anthropic, Google, Meta, and more through a single OpenAI compatible endpoint. Pay only for what you use."
          image={imgAIHero}
        />

                <AIModelListSection />

        <AdvantagesSection
          title="Access Every Leading AI Model Through One API"
          description="Integrate once to connect with OpenAI, Anthropic, Google, Meta, Mistral, and more no multiple accounts or billing needed."
          advantages={aiHubAdvantages}
        />

        <HowItWorksSection 
          title="Get Started in Seconds"
          subtitle="Use any OpenAI compatible SDK. Just change the base URL."
          steps={aiHubSteps}
        />

        <FAQSection 
                  title="Frequently Asked Questions (FAQ)"
                  description="All you need to know about getting started with the PAAS.ID cloud service"
                  faqs={aihubFaqs}
                />

        <CTASection />

      </main>

      <FooterSection />
    </div>
  );
}
