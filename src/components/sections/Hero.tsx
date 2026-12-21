"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface HeroSlide {
  id: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
}

// =========================================================================
// MULTI-BANNER SLIDES CONFIGURATION
// Add or swap slides here; desktop + mobile banners crossfade every 3.8s.
// =========================================================================
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    desktopSrc: "/images/fadeawaydesktop.png",
    mobileSrc: "/images/Mobile responsive (2).png",
    alt: "Smart moves, real growth — Arhaan Shaikh, Growth Strategist",
  },
  {
    id: "slide-2",
    desktopSrc: "/images/smart growth desktop.png",
    mobileSrc: "/images/Mobile responsive (1).png",
    alt: "Smart moves, real growth — Arhaan Shaikh, Growth Strategist",
  },
];

const SLIDE_INTERVAL_MS = 3500;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;

  useEffect(() => {
    if (slideCount <= 1 || isPaused) return;

    const intervalId = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [slideCount, isPaused, timerResetKey]);

  const goToSlide = (index: number) => {
    setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    setTimerResetKey((prev) => prev + 1);
  };

  const prevSlide = () => goToSlide(activeIndex - 1);
  const nextSlide = () => goToSlide(activeIndex + 1);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    setIsPaused(true);
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;

    if (slideCount > 1 && startX !== null && endX !== null) {
      const deltaX = endX - startX;
      if (Math.abs(deltaX) > 40) {
        if (deltaX < 0) {
          goToSlide(activeIndex + 1);
        } else {
          goToSlide(activeIndex - 1);
        }
      }
    }
    setIsPaused(false);
  };

  return (
    <section
      id="hero"
      aria-roledescription={slideCount > 1 ? "carousel" : undefined}
      aria-label="Hero showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-auto min-h-0 overflow-hidden bg-[#EAE6DE] pb-8 sm:pb-9 md:pb-12 lg:pb-[60px] select-none"
    >
      {/* Semantic H1 for SEO & Accessibility without altering visual layout */}
      <h1 className="sr-only">
        <span className="font-sans font-normal">Smart moves, </span>
        <span className="font-serif not-italic font-normal text-[1.04em] leading-[1.05] tracking-[-0.015em] text-[#235789]">real growth.</span>
        <span> — Arhaan Shaikh | Growth Strategist &amp; Marketing Architect</span>
      </h1>

      {/* 1. DESKTOP BANNER CAROUSEL (Visible on Tablet & Desktop: md:block) */}
      <div className="hidden md:block relative w-full h-[100svh] overflow-hidden">
        <div
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.id} className="w-full shrink-0 h-full">
              <Image
                src={slide.desktopSrc}
                alt={slide.alt}
                width={1920}
                height={1080}
                priority={idx === 0}
                loading="eager"
                fetchPriority={idx === 0 ? "high" : "auto"}
                quality={95}
                sizes="100vw"
                className="w-full h-full object-cover object-top block"
              />
            </div>
          ))}
        </div>

        {/* Desktop Left & Right Arrows */}
        {slideCount > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#121214]/80 text-[#FFFDF7] backdrop-blur-md hover:bg-[#EF8557] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF7]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#121214]/80 text-[#FFFDF7] backdrop-blur-md hover:bg-[#EF8557] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF7]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Desktop Bottom Pill Indicators */}
        {slideCount > 1 && (
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
            role="tablist"
            aria-label="Hero slide indicators"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#235789] focus-visible:ring-offset-2 ${isActive
                    ? "w-7 bg-[#235789]"
                    : "w-1.5 bg-[#121214]/25 hover:bg-[#121214]/50"
                    }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* 2. MOBILE BANNER CAROUSEL (Visible on Mobile Only: block md:hidden) */}
      <div className="block md:hidden w-full h-auto min-h-0">
        <div className="relative w-full aspect-[4/5] overflow-hidden">
          <div
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div key={slide.id} className="w-full h-full shrink-0">
                <Image
                  src={slide.mobileSrc}
                  alt={slide.alt}
                  width={800}
                  height={1000}
                  priority={idx === 0}
                  loading="eager"
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  quality={95}
                  sizes="100vw"
                  className="w-full h-full object-cover object-top block"
                />
              </div>
            ))}
          </div>

          {/* Mobile Left & Right Arrows */}
          {slideCount > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#121214]/80 text-[#FFFDF7] backdrop-blur-md hover:bg-[#EF8557] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF7]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#121214]/80 text-[#FFFDF7] backdrop-blur-md hover:bg-[#EF8557] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF7]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Mobile Bottom Pill Indicators (Tightly Anchored Below Image Frame) */}
        {slideCount > 1 && (
          <div
            className="mt-3.5 flex justify-center items-center gap-2 z-20"
            role="tablist"
            aria-label="Hero slide indicators"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#235789] focus-visible:ring-offset-2 ${isActive
                    ? "w-7 bg-[#235789]"
                    : "w-1.5 bg-[#121214]/25 hover:bg-[#121214]/50"
                    }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export { Hero };
