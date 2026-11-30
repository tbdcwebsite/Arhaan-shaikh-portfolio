"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface RoadmapStep {
  id: string;
  number: string;
  title: string;
  description: string;
  iconSrc: string;
}

const PROCESS_STEPS: RoadmapStep[] = [
  {
    id: "step-1",
    number: "01",
    title: "Listen",
    description: "Understand the business, goals and audience.",
    iconSrc: "/icons/listen.svg",
  },
  {
    id: "step-2",
    number: "02",
    title: "Audit",
    description: "Find the gaps across brand, content, channels and performance.",
    iconSrc: "/icons/audit.svg",
  },
  {
    id: "step-3",
    number: "03",
    title: "Strategize",
    description: "Build a tailored roadmap with clear priorities.",
    iconSrc: "/icons/strategize.svg",
  },
  {
    id: "step-4",
    number: "04",
    title: "Execute",
    description: "Turn plans into results with the right team and tools.",
    iconSrc: "/icons/execute.svg",
  },
];

const ROADMAP_STEPS = PROCESS_STEPS;

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileTimelineRef = useRef<HTMLDivElement>(null);

  // Outer runway scroll progress (Desktop sticky horizontal timeline)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.45,
  });

  // Mobile vertical timeline scroll progress (completes when Step 04 Execute is comfortably in view)
  const { scrollYProgress: mobileScrollYProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ["start 78%", "end 65%"],
  });

  const smoothMobileProgress = useSpring(mobileScrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.4,
  });

  // Desktop Node Transforms
  const node1Bg = useTransform(smoothProgress, [0, 0.05], ["#226192", "#226192"]);
  const node1Filter = useTransform(smoothProgress, [0, 0.05], ["brightness(0) invert(1)", "brightness(0) invert(1)"]);

  const node2Bg = useTransform(smoothProgress, [0.30, 0.34], ["#FFFFFF", "#226192"], {
    clamp: true,
  });
  const node2Filter = useTransform(smoothProgress, [0.30, 0.34], ["none", "brightness(0) invert(1)"], {
    clamp: true,
  });

  const node3Bg = useTransform(smoothProgress, [0.58, 0.62], ["#FFFFFF", "#226192"], {
    clamp: true,
  });
  const node3Filter = useTransform(smoothProgress, [0.58, 0.62], ["none", "brightness(0) invert(1)"], {
    clamp: true,
  });

  const node4Bg = useTransform(smoothProgress, [0.85, 0.88], ["#FFFFFF", "#226192"], {
    clamp: true,
  });
  const node4Filter = useTransform(smoothProgress, [0.85, 0.88], ["none", "brightness(0) invert(1)"], {
    clamp: true,
  });

  // Mobile Node Transforms (clamped [0, 1], reaches 04 Execute at 0.92)
  const mNode1Bg = useTransform(smoothMobileProgress, [0, 0.05], ["#226192", "#226192"], { clamp: true });
  const mNode1Filter = useTransform(smoothMobileProgress, [0, 0.05], ["brightness(0) invert(1)", "brightness(0) invert(1)"], { clamp: true });

  const mNode2Bg = useTransform(smoothMobileProgress, [0.28, 0.36], ["#FFFFFF", "#226192"], { clamp: true });
  const mNode2Filter = useTransform(smoothMobileProgress, [0.28, 0.36], ["none", "brightness(0) invert(1)"], { clamp: true });

  const mNode3Bg = useTransform(smoothMobileProgress, [0.58, 0.66], ["#FFFFFF", "#226192"], { clamp: true });
  const mNode3Filter = useTransform(smoothMobileProgress, [0.58, 0.66], ["none", "brightness(0) invert(1)"], { clamp: true });

  const mNode4Bg = useTransform(smoothMobileProgress, [0.85, 0.95], ["#FFFFFF", "#226192"], { clamp: true });
  const mNode4Filter = useTransform(smoothMobileProgress, [0.85, 0.95], ["none", "brightness(0) invert(1)"], { clamp: true });

  // Continuous desktop horizontal rail fill (0.05 -> 0.88)
  const desktopLineScale = useTransform(smoothProgress, [0.05, 0.88], [0, 1], {
    clamp: true,
  });

  // Per-segment mobile vertical rail fills (each spans exactly between circle i and circle i+1)
  const mSeg1Scale = useTransform(smoothMobileProgress, [0.04, 0.30], [0, 1], { clamp: true });
  const mSeg2Scale = useTransform(smoothMobileProgress, [0.35, 0.60], [0, 1], { clamp: true });
  const mSeg3Scale = useTransform(smoothMobileProgress, [0.65, 0.88], [0, 1], { clamp: true });
  const mobileSegScales = [mSeg1Scale, mSeg2Scale, mSeg3Scale];

  const nodeBgs = [node1Bg, node2Bg, node3Bg, node4Bg];
  const nodeFilters = [node1Filter, node2Filter, node3Filter, node4Filter];
  const mobileNodeBgs = [mNode1Bg, mNode2Bg, mNode3Bg, mNode4Bg];
  const mobileNodeFilters = [mNode1Filter, mNode2Filter, mNode3Filter, mNode4Filter];

  return (
    <div
      ref={containerRef}
      id="process"
      style={{ backgroundColor: "#EAE6DE" }}
      className="relative w-full h-auto md:h-[115vh] bg-[#EAE6DE]"
    >
      {/* Sticky Viewport on Desktop, Natural Flow on Mobile */}
      <section
        style={{ backgroundColor: "#EAE6DE" }}
        className="relative md:sticky md:top-0 w-full text-[#121214] overflow-hidden select-none py-[72px] sm:py-[84px] md:pt-[96px] lg:pt-[120px] md:pb-0 px-5 sm:px-8 lg:px-16"
      >
        <div className="w-full max-w-[1320px] mx-auto relative z-10">

          {/* ==============================================================
              SECTION HEADER
              ============================================================== */}
          <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 shrink-0">
            <div className="flex flex-col">
              <SectionEyebrow text="A CLEAR PATH TO GROWTH" />

              <h2 className="text-[32px] sm:text-[44px] lg:text-[56px] xl:text-[60px] leading-[1.08] tracking-[-0.02em] font-normal text-[#121214]">
                <span className="font-sans font-normal leading-[1.08] tracking-[-0.02em]">
                  Roadmap to{" "}
                </span>
                <span className="font-serif not-italic font-normal text-[1.04em] leading-[1.05] tracking-[-0.015em] text-[#EF8557]">
                  Success.
                </span>
              </h2>
            </div>

            <p className="font-sans font-normal text-[16px] lg:text-[17px] leading-[1.6] text-[#121214]/75 max-w-xs md:text-right mt-4 md:mt-0">
              Brand, performance, content and tech working as one connected system.
            </p>
          </div>

          {/* ==============================================================
              DESKTOP VIEW: HORIZONTAL CONNECTED ROADMAP (IMAGE 1:1)
              ============================================================== */}
          <div className="hidden md:flex w-full items-center justify-between relative mt-10 lg:mt-12">
            <div className="relative w-full">
              {/* Single Continuous Collinear Rail */}
              <div className="absolute left-[12.5%] right-[12.5%] top-[48px] lg:top-[56px] -translate-y-1/2 h-[2px] bg-[#121214]/15 z-0">
                {/* Terracotta Accent Dots at Segment Midpoints */}
                <span className="absolute left-[16.67%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#EF8557] ring-4 ring-[#EAE6DE] z-10 shadow-sm" />
                <span className="absolute left-[50%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#EF8557] ring-4 ring-[#EAE6DE] z-10 shadow-sm" />
                <span className="absolute left-[83.33%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#EF8557] ring-4 ring-[#EAE6DE] z-10 shadow-sm" />

                {/* Animated Active Fill */}
                <motion.div
                  style={{
                    scaleX: desktopLineScale,
                    transformOrigin: "left",
                  }}
                  className="w-full h-full bg-[#226192] origin-left will-change-transform"
                />
              </div>

              {/* 4 Step Columns */}
              <div className="w-full grid grid-cols-4 items-start">
                {ROADMAP_STEPS.map((step, idx) => (
                  <div
                    key={step.id}
                    className="relative flex flex-col items-center text-center px-2"
                  >
                    {/* Circular Node with Optical Isolation Ring */}
                    <motion.div
                      style={{
                        backgroundColor: nodeBgs[idx],
                      }}
                      className="relative z-10 w-24 h-24 lg:w-28 lg:h-28 rounded-full flex items-center justify-center border border-[#121214]/15 shadow-[0_10px_25px_rgba(18,18,20,0.08)] cursor-default ring-8 ring-[#EAE6DE]"
                    >
                      <motion.div style={{ filter: nodeFilters[idx] }} className="flex items-center justify-center">
                        <Image
                          src={step.iconSrc}
                          alt={step.title}
                          width={32}
                          height={32}
                          className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                        />
                      </motion.div>
                    </motion.div>

                    {/* Enlarged Typography */}
                    <div className="flex flex-col items-center max-w-[240px] mx-auto mt-5">
                      <span className="index-numeral text-[26px] sm:text-[28px] lg:text-[32px] text-[#EF8557]">
                        {step.number}
                      </span>
                      <h3 className="font-sans font-normal text-[22px] sm:text-[24px] lg:text-[28px] leading-[1.2] tracking-[-0.015em] text-[#121214] mt-1.5">
                        {step.title}
                      </h3>
                      <p className="font-sans font-normal text-[16px] lg:text-[17px] leading-[1.55] text-[#121214]/75 max-w-[240px] mx-auto mt-2.5">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ==============================================================
              MOBILE VIEW: VERTICAL TIMELINE (EXACT MIDPOINT CONNECTOR DOTS)
              ============================================================== */}
          <div
            ref={mobileTimelineRef}
            className="flex md:hidden w-full flex-col relative mt-10"
          >
            {ROADMAP_STEPS.map((step, idx) => {
              const hasConnector = idx < ROADMAP_STEPS.length - 1;
              return (
                <div
                  key={step.id}
                  className="grid grid-cols-[56px_1fr] sm:grid-cols-[64px_1fr] gap-x-4 sm:gap-x-5 items-stretch"
                >
                  {/* Left Icon Rail + Inter-Step Connector Segment */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      style={{
                        backgroundColor: mobileNodeBgs[idx],
                      }}
                      className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full shrink-0 flex items-center justify-center border border-[#121214]/15 shadow-[0_6px_16px_rgba(18,18,20,0.06)] ring-4 ring-[#EAE6DE]"
                    >
                      <motion.div style={{ filter: mobileNodeFilters[idx] }} className="flex items-center justify-center">
                        <Image
                          src={step.iconSrc}
                          alt={step.title}
                          width={32}
                          height={32}
                          className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                        />
                      </motion.div>
                    </motion.div>

                    {hasConnector && (
                      <div className="flex-1 relative w-full min-h-[36px] flex items-center justify-center">
                        {/* Base Track */}
                        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#121214]/15" />

                        {/* Animated Blue Progress Stroke */}
                        <motion.div
                          style={{
                            scaleY: mobileSegScales[idx],
                            transformOrigin: "top",
                          }}
                          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#235789] will-change-transform"
                        />

                        {/* Centered Orange Connector Dot at Exact 50% Midpoint */}
                        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#EF8557] ring-4 ring-[#EAE6DE] z-10 shadow-sm" />
                      </div>
                    )}
                  </div>

                  {/* Right Step Metadata */}
                  <div
                    className={`flex flex-col items-start pt-0.5 pr-1 ${
                      hasConnector ? "pb-9 sm:pb-10" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5 mb-0.5">
                      <span className="index-numeral text-[26px] sm:text-[28px] text-[#EF8557]">
                        {step.number}
                      </span>
                      <h3 className="font-sans font-normal text-[22px] sm:text-[24px] leading-[1.2] tracking-[-0.015em] text-[#121214]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[1.6] text-[#121214]/75 max-w-[270px] sm:max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
}

export { ProcessSection };
