"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface GrowthNote {
  id: string;
  number: string;
  title: string;
  imageSrc: string;
  mobileImageSrc: string;
  alt: string;
  href: string;
}

const NOTES_DATA: GrowthNote[] = [
  {
    id: "note-1",
    number: "01",
    title: "Disrupt The Market",
    imageSrc: "/blogs/disrupt market.png",
    mobileImageSrc: "/blogs/disruptthemarket.png",
    alt: "Disrupt The Market",
    href: "/blogs/disrupt-the-market",
  },
  {
    id: "note-2",
    number: "02",
    title: "Clarity Before Channels",
    imageSrc: "/blogs/clarity channels.png",
    mobileImageSrc: "/blogs/claritybeforechannels.png",
    alt: "Clarity Before Channels",
    href: "/blogs/clarity-before-channels",
  },
  {
    id: "note-3",
    number: "03",
    title: "Bad Positioning Is Expensive",
    imageSrc: "/blogs/Bad positioning.png",
    mobileImageSrc: "/blogs/badpositioningisexpensive.png",
    alt: "Bad Positioning Is Expensive",
    href: "/blogs/bad-positioning-is-expensive",
  },
  {
    id: "note-4",
    number: "04",
    title: "Virality Is A Piece Of Art",
    imageSrc: "/blogs/Virality.png",
    mobileImageSrc: "/blogs/viralityispieceofart.png",
    alt: "Virality Is A Piece Of Art",
    href: "/blogs/virality-is-a-piece-of-art",
  },
  {
    id: "note-5",
    number: "05",
    title: "Conversion Is A Context Problem",
    imageSrc: "/blogs/Conversion.png",
    mobileImageSrc: "/blogs/conversioncontext.png",
    alt: "Conversion Is A Context Problem",
    href: "/blogs/conversion-is-a-context-problem",
  },
];

// =========================================================================
// MOBILE STICKY STACKED CARD (MATCHES ServicesSection / QuestionsSection)
// =========================================================================
function MobileNoteCard({
  note,
  index,
  total,
}: {
  note: GrowthNote;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isLast = index === total - 1;

  const { scrollYProgress: cardProgress } = useScroll({
    target: cardRef,
    offset: ["start 120px", "end start"],
  });

  const scale = useTransform(
    cardProgress,
    [0, 1],
    [1, isLast ? 1 : 0.94],
    { clamp: true }
  );

  const stickyTop = 88 + Math.min(index, 4) * 8;

  return (
    <div
      ref={cardRef}
      style={{
        top: `${stickyTop}px`,
        zIndex: index + 10,
      }}
      className="sticky w-full flex justify-center"
    >
      <motion.div
        style={{ scale }}
        className="w-full origin-top will-change-transform"
      >
        <Link
          href={note.href}
          aria-label={`${note.number} ${note.title}`}
          className="group block aspect-[860/940] w-full relative overflow-hidden rounded-[20px] bg-[#FAF9F6] border border-white/90 shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#226192] focus-visible:ring-offset-2"
        >
          <img
            src={note.mobileImageSrc}
            alt={`${note.number} ${note.title}`}
            className="w-full h-full object-cover block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 pointer-events-none select-none"
          />

          <div className="absolute bottom-5 right-5 z-10 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#226192] text-white flex items-center justify-center shrink-0 shadow-none transition-all duration-300 group-hover:bg-[#EF8557] group-hover:scale-105">
            <ArrowRight className="w-4 h-4 stroke-[2.4] transition-transform duration-300 ease-out group-hover:-rotate-45" />
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export default function NotesOnGrowth() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Sync scroll progress and toggle button states
  const updateScrollMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;

    if (maxScroll <= 0) {
      setScrollProgress(0);
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    const progress = Math.min(1, Math.max(0, scrollLeft / maxScroll));
    setScrollProgress(progress);
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft < maxScroll - 6);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollMetrics();
    el.addEventListener("scroll", updateScrollMetrics, { passive: true });
    window.addEventListener("resize", updateScrollMetrics);

    return () => {
      el.removeEventListener("scroll", updateScrollMetrics);
      window.removeEventListener("resize", updateScrollMetrics);
    };
  }, [updateScrollMetrics]);

  // Click handler for Chevron buttons
  const scrollByStep = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardStep = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === "right" ? cardStep : -cardStep,
      behavior: "smooth",
    });
  };

  return (
    <div id="journal" className="relative w-full bg-[#EAE6DE] overflow-x-clip">
      {/* ==============================================================
          MOBILE VIEW (< md): STICKY CARD-OVER-CARD STACK
          ============================================================== */}
      <section
        style={{ backgroundColor: "#EAE6DE" }}
        className="block md:hidden relative w-full text-[#121214] py-8 sm:py-9 px-5 sm:px-8 select-none overflow-x-clip"
      >
        <div className="max-w-[1320px] mx-auto w-full relative z-10">
          <div className="w-full flex flex-col items-start">
            <SectionEyebrow text="NOTES ON GROWTH " href="/blogs" />

            <h2 className="text-[32px] sm:text-[44px] leading-[1.08] tracking-[-0.02em] font-normal text-[#121214]">
              <span className="font-sans font-normal leading-[1.08] tracking-[-0.02em]">
                Notes On{" "}
              </span>
              <span className="font-serif not-italic font-normal text-[1.04em] leading-[1.05] tracking-[-0.015em] text-[#EF8557]">
                Growth.
              </span>
            </h2>

            <p className="font-sans font-normal text-[16px] leading-[1.6] text-[#121214]/65 mt-4 max-w-[54ch]">
              Ideas worth thinking about.
            </p>
          </div>

          <div className="flex w-full justify-center mt-8">
            <div className="w-full max-w-[390px] sm:max-w-[430px] flex flex-col gap-6">
              {NOTES_DATA.map((note, idx) => (
                <MobileNoteCard
                  key={`mobile-${note.id}`}
                  note={note}
                  index={idx}
                  total={NOTES_DATA.length}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          DESKTOP VIEW (>= md): UNCHANGED HORIZONTAL CAROUSEL
          ============================================================== */}
      <section
        style={{ backgroundColor: "#EAE6DE" }}
        className="hidden md:block relative w-full text-[#121214] py-8 sm:py-9 md:py-12 lg:py-[60px] px-5 sm:px-8 lg:px-16 select-none overflow-hidden"
      >
      <div className="max-w-[1320px] mx-auto w-full relative z-10">

        {/* ==============================================================
            HEADER ROW
            ============================================================== */}
        <div className="w-full flex flex-col items-start">
          <SectionEyebrow text="NOTES ON GROWTH " href="/blogs" />

          <h2 className="text-[32px] sm:text-[44px] lg:text-[56px] xl:text-[60px] leading-[1.08] tracking-[-0.02em] font-normal text-[#121214]">
            <span className="font-sans font-normal leading-[1.08] tracking-[-0.02em]">
              Notes On{" "}
            </span>
            <span className="font-serif not-italic font-normal text-[1.04em] leading-[1.05] tracking-[-0.015em] text-[#EF8557]">
              Growth.
            </span>
          </h2>

          <p className="font-sans font-normal text-[16px] lg:text-[17px] leading-[1.6] text-[#121214]/65 mt-4 max-w-[54ch]">
            Ideas worth thinking about.
          </p>
        </div>

        {/* ==============================================================
            CAROUSEL: CARDS WITH FULL-BLEED BACKGROUND IMAGES
            ============================================================== */}
        <div
          ref={scrollRef}
          className="w-full flex items-stretch gap-5 lg:gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory mt-8 md:mt-10 lg:mt-12 px-1 [&::-webkit-scrollbar]:hidden"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {NOTES_DATA.map((note) => (
            <Link
              key={note.id}
              href={note.href}
              className="group snap-start shrink-0 rounded-[20px] p-6 lg:p-7 flex flex-col justify-end 
                relative overflow-hidden cursor-pointer transition-colors duration-300
                bg-[#FAF9F6] border border-white/90 shadow-none hover:shadow-none focus-visible:shadow-none
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#226192] focus-visible:ring-offset-2
                w-[280px] xs:w-[310px] sm:w-[330px] lg:w-[calc((100%-3*24px)/4)] lg:min-w-[calc((100%-3*24px)/4)] h-[440px] lg:h-[470px]"
            >
              {/* Accessibility / SEO Title */}
              <span className="sr-only">{note.title}</span>

              {/* CARD IMAGE FRAME (FULL BACKGROUND ASSET) */}
              <div className="absolute inset-0 z-0 bg-[#F4EDE3] pointer-events-none">
                <Image
                  src={note.imageSrc}
                  alt={note.alt}
                  fill
                  sizes="340px"
                  unoptimized={true}
                  className="w-full h-full object-cover object-center pointer-events-none select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>

              {/* BOTTOM: RIGHT-ALIGNED ARROW BUTTON */}
              <div className="w-full flex items-center justify-end relative z-10">
                <div className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#226192] text-white flex items-center justify-center shrink-0 self-center shadow-none transition-all duration-300 group-hover:bg-[#EF8557] group-hover:scale-105">
                  <ArrowRight className="w-4 h-4 stroke-[2.4] transition-transform duration-300 ease-out group-hover:-rotate-45" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* ==============================================================
            BOTTOM SCRUBBER & RESTORED CHEVRON BUTTONS (< & >)
            ============================================================== */}
        <div className="w-full flex items-center justify-center gap-4 mt-7 md:mt-8 lg:mt-10">
          {/* Previous Button (<) */}
          <button
            type="button"
            onClick={() => scrollByStep("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className="w-11 h-11 min-w-[44px] min-h-[44px] shrink-0 p-0 rounded-full border border-[#121214]/25 bg-white/60 backdrop-blur-sm inline-flex items-center justify-center text-[#121214] transition-all duration-200 hover:border-[#226192] hover:bg-white hover:text-[#226192] disabled:opacity-30 disabled:cursor-not-allowed shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#226192] focus-visible:ring-offset-2 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* Synchronized Progress Track */}
          <div className="w-44 sm:w-60 md:w-72 h-[3px] bg-[#121214]/15 rounded-full relative overflow-hidden">
            <div
              style={{
                width: "42%",
                transform: `translateX(${scrollProgress * 138}%)`,
              }}
              className="h-full bg-[#EF8557] rounded-full transition-transform duration-100 ease-out will-change-transform shadow-sm"
            />
          </div>

          {/* Next Button (>) */}
          <button
            type="button"
            onClick={() => scrollByStep("right")}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className="w-11 h-11 min-w-[44px] min-h-[44px] shrink-0 p-0 rounded-full border border-[#121214]/25 bg-white/60 backdrop-blur-sm inline-flex items-center justify-center text-[#121214] transition-all duration-200 hover:border-[#226192] hover:bg-white hover:text-[#226192] disabled:opacity-30 disabled:cursor-not-allowed shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#226192] focus-visible:ring-offset-2 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>

      </div>
      </section>
    </div>
  );
}

export { NotesOnGrowth, NotesOnGrowth as JournalSection };
