"use client";

import { useEffect, useState } from "react";

export default function MumbaiClock() {
  const [clock, setClock] = useState<string>("");

  useEffect(() => {
    const formatIst = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());

    setClock(formatIst());
    const id = setInterval(() => setClock(formatIst()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="font-sans font-semibold text-2xl sm:text-3xl lg:text-[34px] leading-tight tracking-[-0.02em] text-[#121214] tabular-nums"
      suppressHydrationWarning
    >
      {clock || "--:-- --"}
    </div>
  );
}
