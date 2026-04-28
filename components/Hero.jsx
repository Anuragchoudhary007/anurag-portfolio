"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const skills = [
  { name: "ENGINEER", color: "text-white" },
  { name: "CLOUD", color: "text-red-400" },
  { name: "DATA SCIENCE", color: "text-purple-400" },
  { name: "SECURITY", color: "text-red-500" },
  { name: "DEVELOPMENT", color: "text-gray-300" },
];

export default function Hero() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const name1Ref = useRef(null);
  const name2Ref = useRef(null);
  const bgBlobsRef = useRef(null);

  useEffect(() => {
    // 🎬 Entry animation
    gsap.from([name1Ref.current, name2Ref.current, imageRef.current], {
      opacity: 0,
      y: 60,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.15,
    });

    // 🎯 Scroll fade out
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    scrollTl.to(
      [name1Ref.current, name2Ref.current, imageRef.current],
      {
        y: -120,
        opacity: 0,
        stagger: 0.1,
      },
      0
    );

    return () => {
      scrollTl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-[#060606] overflow-hidden flex items-center justify-center font-serif"
    >
      {/* 🔥 Background Glow */}
      <div ref={bgBlobsRef} className="absolute inset-0 opacity-[0.08]">
        <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-red-900/30 blur-[140px] rounded-full" />
        <div className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-purple-900/20 blur-[160px] rounded-full" />
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative z-20 w-full max-w-[1100px] mx-auto px-6 flex flex-col items-center justify-center text-center">

        {/* 🔠 NAME + IMAGE */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 w-full mb-12">

          {/* LEFT NAME */}
          <div ref={name1Ref} className="flex-shrink-0">
            <h1 className="whitespace-nowrap font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-red-600/70 text-[clamp(2.5rem,6vw,6.5rem)] transition-all duration-500 hover:drop-shadow-[0_0_25px_rgba(127,29,29,0.6)]">
              ANURAG
            </h1>
          </div>

          {/* 👤 IMAGE */}
          <div ref={imageRef} className="relative flex-shrink-0">

            {/* glow */}
            <div className="absolute inset-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-red-900/40 blur-[180px] rounded-full mx-auto" />

            <div className="relative w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px] lg:w-[520px] lg:h-[520px] translate-y-8 lg:translate-y-12">

              {/* shadow */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] h-[60px] bg-black blur-[60px] rounded-full" />

              <Image
                src="/profile.png"
                alt="Anurag"
                fill
                className="object-contain brightness-[0.95] contrast-[1.1]"
                priority
              />
            </div>
          </div>

          {/* RIGHT NAME */}
          <div ref={name2Ref} className="flex-shrink-0">
            <h1 className="whitespace-nowrap font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-red-600/70 text-[clamp(2.5rem,6vw,6.5rem)] transition-all duration-500 hover:drop-shadow-[0_0_25px_rgba(127,29,29,0.6)]">
              CHOUDHARY
            </h1>
          </div>
        </div>

        {/* 🔻 BOTTOM CONTENT */}
        <div className="w-full flex flex-col lg:flex-row items-end justify-between gap-10 max-w-5xl">

          {/* TEXT */}
          <div className="text-left max-w-sm">
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 italic leading-snug">
              Building systems that think, scale, and perform.
            </p>
          </div>

          {/* SKILLS */}
          <div className="flex flex-col gap-2 text-xs sm:text-sm tracking-[0.4em] uppercase text-right">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className={`${skill.color} opacity-70 hover:opacity-100 transition-opacity`}
              >
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🔽 FOOTER */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.6em] opacity-30">
        EXPLORE →
      </div>
    </section>
  );
}