"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface SuccessStory {
  id: string;
  slug: string;
  title: string;
  imageSrc?: string;
  href?: string;
}

const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-1",
    slug: "carlos-philip",
    title: "Carlos Philip",
    imageSrc: "/case studies/carlos.png",
  },
  {
    id: "story-2",
    slug: "airpay-money",
    title: "Airpay Money",
    imageSrc: "/case studies/Airpay money.png",
    href: "#",
  },
  {
    id: "story-3",
    slug: "thatgal",
    title: "ThatGal",
    imageSrc: "/case studies/ThatGal.png",
  },
  {
    id: "story-4",
    slug: "living-spaces",
    title: "Living Spaces",
    imageSrc: "/case studies/living spaces.png",
  },
];

export default function SuccessStories() {
  return (
    <section
      id="case-studies"
      style={{ backgroundColor: "#EAE6DE" }}
      className="relative w-full text-[#121214] py-8 sm:py-9 md:py-12 lg:py-[60px] px-5 sm:px-8 lg:px-16 select-none overflow-hidden"
    >
      {/* Anchor alias for backwards-compatibility */}
      <span id="success-stories" className="sr-only" />

      <div className="max-w-[1320px] mx-auto w-full relative z-10">

        {/* ==============================================================
            HEADER ROW
            ============================================================== */}
        <div className="w-full flex flex-col items-start">
          <SectionEyebrow text="OUR LATEST CAMPAIGNS" />

          <h2 className="text-[32px] sm:text-[44px] lg:text-[56px] xl:text-[60px] leading-[1.08] tracking-[-0.02em] font-normal text-[#121214]">
            <span className="font-sans font-normal leading-[1.08] tracking-[-0.02em]">
              Success{" "}
            </span>
            <span className="font-serif not-italic font-normal text-[1.04em] leading-[1.05] tracking-[-0.015em] text-[#EF8557]">
              Stories.
            </span>
          </h2>

          <p className="font-sans font-normal text-[16px] lg:text-[17px] leading-[1.6] text-[#121214]/65 mt-4 max-w-[54ch]">
            Selected campaigns delivering measurable ROI and scalable brand equity.
          </p>
        </div>

        {/* ==============================================================
            4-COLUMN EDITORIAL CARDS
            ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 sm:gap-10 lg:gap-6 w-full mt-8 md:mt-10 lg:mt-12">
          {SUCCESS_STORIES.map((story) => {
            const cardHref = story.href ?? `/case-studies/${story.slug}`;
            const isPlaceholderLink = cardHref === "#";

            return (
              <Link
                key={story.id}
                href={cardHref}
                onClick={isPlaceholderLink ? (e) => e.preventDefault() : undefined}
                className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#226192] focus-visible:ring-offset-2 rounded-[20px]"
              >
              {/* CARD IMAGE FRAME (100% CLEAN IMAGE OR BLANK PLACEHOLDER) */}
              <div
                className={`relative w-full h-[380px] xs:h-[400px] lg:h-[420px] rounded-[20px] overflow-hidden border border-white/80 shadow-[0_12px_32px_rgba(18,18,20,0.06)] hover:shadow-[0_22px_44px_rgba(34,97,146,0.16)] transition-shadow duration-500 ${
                  story.imageSrc ? "bg-[#161618]" : "bg-[#EAE4DA]"
                }`}
              >
                {story.imageSrc && (
                  <Image
                    src={story.imageSrc}
                    alt={story.title}
                    fill
                    unoptimized={true}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center pointer-events-none select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                )}
              </div>

              {/* CARD METADATA ROW: BRAND NAME (LEFT) + ARROW BUTTON (RIGHT) */}
              <div className="w-full flex items-center justify-between pt-3.5 px-1">
                {/* Brand Name */}
                <h3 className="font-sans font-bold text-base lg:text-[17px] tracking-tight text-[#121214] group-hover:text-[#EF8557] transition-colors duration-200 truncate pr-2">
                  {story.title}
                </h3>

                {/* Circular Arrow Button */}
                <div className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#EF8557] text-[#FFFDF7] flex items-center justify-center shrink-0 self-center shadow-none transition-all duration-300 group-hover:scale-105 group-hover:bg-[#226192]">
                  <ArrowRight className="w-4 h-4 stroke-[2.4] transition-transform duration-300 ease-out group-hover:-rotate-45" />
                </div>
              </div>
            </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export { SuccessStories };
