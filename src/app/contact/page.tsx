import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import MumbaiClock from "./MumbaiClock";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact — Arhaan Shaikh",
  description:
    "Get in touch with Arhaan Shaikh — Senior Growth Strategist & Digital Architect. Email, call, or visit the studio in Mumbai.",
};

const TICKER_ITEMS = [
  "Go-To-Market",
  "Positioning",
  "E-Commerce",
  "Growth",
  "Campaigns",
];

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className="relative w-full bg-[#EAE6DE] text-[#121214] overflow-x-clip">
      {/* ==============================================================
          1. HERO & INFINITE KEYWORD TICKER
          ============================================================== */}
      <section className="w-full py-8 sm:py-9 md:py-12 lg:py-[60px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16">
          <SectionEyebrow text="GET IN TOUCH" />

          <h1 className="text-[36px] sm:text-[48px] lg:text-[60px] xl:text-[68px] leading-[1.06] tracking-[-0.02em] font-normal text-[#121214] max-w-4xl">
            <span className="font-sans font-normal">Let&apos;s build something </span>
            <span className="font-serif not-italic font-normal text-[1.04em] leading-[1.05] tracking-[-0.015em] text-[#EF8557]">
              worth talking about.
            </span>
          </h1>

          <p className="mt-5 text-[16px] sm:text-[17px] lg:text-[18px] leading-[1.65] text-[#121214]/65 max-w-[58ch] font-sans font-normal">
            An integrated approach across brand, performance, content and distribution.
            Share where you want to go — and we&apos;ll map a clear path to get there.
          </p>
        </div>

        {/* Full-Bleed Bordered Infinite Keyword Ticker */}
        <div className="contact-marquee-wrap mt-10 sm:mt-12 w-full border-y border-[#121214]/10 bg-[#FFFDF7]/50 py-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="contact-marquee-track select-none">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center shrink-0" aria-hidden={dupIdx === 1}>
                {TICKER_ITEMS.map((item) => (
                  <div key={`${dupIdx}-${item}`} className="flex items-center">
                    <span className="font-sans font-normal text-sm sm:text-base tracking-[0.04em] uppercase text-[#121214]/80 px-5 sm:px-7 whitespace-nowrap">
                      {item}
                    </span>
                    <span className="text-[#EF8557] text-sm" aria-hidden="true">
                      ✦
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================================================
          2. SECTION 01 — DIRECT REACH
          ============================================================== */}
      <section className="w-full py-8 sm:py-9 md:py-12 lg:py-[60px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 mb-7 border-b border-[#121214]/10">
            <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] tracking-[-0.02em] font-sans font-normal text-[#121214]">
              Direct reach
            </h2>
            <span className="font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#121214]/55">
              ( 01 — Reach out )
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
            {/* Card 1: Email */}
            <div className="lg:col-span-4 rounded-[20px] bg-[#FFFDF7] border border-[#121214]/10 hover:border-[#EF8557]/55 transition-colors duration-300 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <span className="block font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#EF8557] mb-3">
                  EMAIL
                </span>
                <a
                  href="mailto:hello@arhaanshaikh.com?subject=Project%20Inquiry"
                  className="font-sans font-semibold text-[19px] sm:text-[21px] leading-[1.25] tracking-[-0.015em] text-[#121214] hover:text-[#EF8557] transition-colors duration-200 break-words inline-block"
                >
                  hello@arhaanshaikh.com
                </a>
              </div>
              <p className="font-sans font-normal text-sm leading-[1.6] text-[#121214]/65">
                For new projects, collaborations and press. Replies usually within 24 hours.
              </p>
            </div>

            {/* Card 2: Call / WhatsApp */}
            <div className="lg:col-span-4 rounded-[20px] bg-[#FFFDF7] border border-[#121214]/10 hover:border-[#EF8557]/55 transition-colors duration-300 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <span className="block font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#EF8557] mb-3">
                  CALL / WHATSAPP
                </span>
                <a
                  href="tel:+919152496555"
                  className="font-sans font-semibold text-[20px] sm:text-[22px] leading-[1.25] tracking-[-0.015em] text-[#121214] hover:text-[#EF8557] transition-colors duration-200 inline-block whitespace-nowrap tabular-nums"
                >
                  +91 91524 96555
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <p className="font-sans font-normal text-sm leading-[1.6] text-[#121214]/65">
                  Mon–Sat, 10:00 AM – 7:00 PM IST. Prefer a quick chat? Message anytime.
                </p>
                <a
                  href="https://wa.me/919152496555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#235789] hover:text-[#EF8557] transition-colors duration-200 self-start"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
                </a>
              </div>
            </div>

            {/* Card 3: Follow Along */}
            <div className="md:col-span-2 lg:col-span-4 rounded-[20px] bg-[#FFFDF7] border border-[#121214]/10 hover:border-[#EF8557]/55 transition-colors duration-300 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <span className="block font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#EF8557] mb-4">
                  FOLLOW ALONG
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://in.linkedin.com/in/arhaan555"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-full border border-[#121214]/15 text-[#121214] hover:bg-[#235789] hover:border-[#235789] hover:text-[#FFFDF7] transition-colors duration-200 flex items-center justify-center"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/arhaanshaikh.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-full border border-[#121214]/15 text-[#121214] hover:bg-[#235789] hover:border-[#235789] hover:text-[#FFFDF7] transition-colors duration-200 flex items-center justify-center"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="w-11 h-11 rounded-full border border-[#121214]/15 text-[#121214] hover:bg-[#235789] hover:border-[#235789] hover:text-[#FFFDF7] transition-colors duration-200 flex items-center justify-center"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <p className="font-sans text-sm leading-[1.6] text-[#121214]/65">
                Notes on growth, strategy breakdowns and behind-the-scenes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          3. SECTION 02 — THE STUDIO
          ============================================================== */}
      <section className="w-full py-8 sm:py-9 md:py-12 lg:py-[60px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 mb-7 border-b border-[#121214]/10">
            <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] tracking-[-0.02em] font-sans font-normal text-[#121214]">
              The studio
            </h2>
            <span className="font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#121214]/55">
              ( 02 — Visit )
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
            {/* Address Card */}
            <div className="lg:col-span-8 rounded-[20px] bg-[#FFFDF7] border border-[#121214]/10 hover:border-[#EF8557]/55 transition-colors duration-300 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <span className="block font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#EF8557] mb-3">
                  ADDRESS
                </span>
                <p className="font-sans font-medium text-[18px] sm:text-[21px] lg:text-[23px] leading-[1.4] tracking-[-0.015em] text-[#121214] max-w-[46ch]">
                  The Bombay Digital Company, Plot no. 381, RSC Rd No. 1A, Gorai 2, Borivali West, Mumbai, Maharashtra 400091
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#121214]/8">
                <p className="font-sans font-normal text-sm text-[#121214]/65">
                  Near Axis Bank, opposite Shivneri building.
                </p>
                <a
                  href="https://maps.google.com/?q=The+Bombay+Digital+Company+Borivali+West+Mumbai+400091"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#EF8557] hover:text-[#235789] transition-colors duration-200 shrink-0"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
                </a>
              </div>
            </div>

            {/* Local Time Card */}
            <div className="lg:col-span-4 rounded-[20px] bg-[#FFFDF7] border border-[#121214]/10 hover:border-[#EF8557]/55 transition-colors duration-300 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <span className="block font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#EF8557] mb-3">
                  LOCAL TIME
                </span>
                <MumbaiClock />
              </div>
              <div className="flex items-center gap-2.5 pt-4 border-t border-[#121214]/8">
                <span className="w-2 h-2 rounded-full bg-[#EF8557] animate-pulse shrink-0" />
                <span className="font-sans text-sm text-[#121214]/65">
                  Mumbai, IN · IST
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          4. WHAT NEXT CALLOUT BAND
          ============================================================== */}
      <section className="w-full py-8 sm:py-9 md:py-12 lg:py-[60px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="rounded-[20px] bg-[#FFFDF7] border border-[#121214]/10 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] font-sans font-normal text-[#121214]">
              Have an ambitious project{" "}
              <span className="font-serif not-italic font-normal text-[1.04em] leading-[1.05] tracking-[-0.015em] text-[#EF8557]">
                in mind?
              </span>
            </h2>

            <p className="font-sans text-[15px] sm:text-base leading-[1.65] text-[#121214]/65 max-w-[44ch]">
              Tell us about your goals over email or a call — we&apos;ll come back with a clear next step, not a sales pitch.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
