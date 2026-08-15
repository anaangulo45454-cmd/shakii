"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      setPointer({ x, y });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[#000000]"
      />

      {/* Replace these three layers with the final warrior artwork. */}
      <motion.div
        aria-hidden
        className="absolute inset-[-4%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10),transparent_45%)]"
        animate={{
          x: pointer.x * -10,
          y: pointer.y * -10,
        }}
        transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
      />

      <motion.div
        aria-hidden
        className="absolute inset-[-5%] opacity-70"
        animate={{
          x: pointer.x * 18,
          y: pointer.y * 12,
        }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
      >
        <div className="absolute left-[18%] top-[20%] h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-[16%] right-[15%] h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="max-w-[680px]">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Genesis Warriors
          </p>

          <h1 className="text-wrap-balance bg-gradient-to-r from-white to-[#9B9B9B] bg-clip-text text-5xl font-bold leading-none text-transparent md:text-7xl">
            Enter the world of Genesis Warriors
          </h1>

          <p className="mt-6 max-w-[680px] text-base leading-6 text-zinc-400 md:text-lg">
            A cinematic warrior universe built around characters, quests,
            progression and battle.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#warriors"
              className="rounded-lg bg-white px-4 py-2 text-base font-semibold text-black transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              Explore warriors
            </a>
            <a
              href="#story"
              className="rounded-lg bg-[#181818] px-4 py-2 text-base font-semibold text-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#272727] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              Discover the world
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}