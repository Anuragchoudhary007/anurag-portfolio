"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function GlobalCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !dotRef.current || !ringRef.current) return;

    // Fast inner dot
    const dotXTo = gsap.quickTo(dotRef.current, "x", { duration: 0.05, ease: "power3" });
    const dotYTo = gsap.quickTo(dotRef.current, "y", { duration: 0.05, ease: "power3" });

    // Delayed outer ring
    const ringXTo = gsap.quickTo(ringRef.current, "x", { duration: 0.3, ease: "power3" });
    const ringYTo = gsap.quickTo(ringRef.current, "y", { duration: 0.3, ease: "power3" });

    const moveCursor = (e) => {
      // Offset calculation depending on hovering state vs base state
      dotXTo(e.clientX - 4); // Dot is 8px (w-2 h-2), offset by 4
      dotYTo(e.clientY - 4);

      const ringOffset = isHovering ? 24 : 16; // Ring expands from 32px (16) to 48px (24)
      ringXTo(e.clientX - ringOffset);
      ringYTo(e.clientY - ringOffset);
    };

    window.addEventListener("mousemove", moveCursor);

    // Interactive element detection (growing cursor ring)
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.group') ||
        target.closest('.cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isHovering]);

  return (
    <>
      {/* Hide default cursor globally */}
      <style dangerouslySetInnerHTML={{__html: `
        * {
          cursor: none !important;
        }
      `}} />

      {/* Inner Dot (Instant) */}
      <div 
        ref={dotRef} 
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full mix-blend-screen transition-opacity duration-300 w-2 h-2 ${
          isHovering ? 'bg-white opacity-0' : 'bg-[#7f1d1d] opacity-100 shadow-[0_0_10px_rgba(127,29,29,0.8)]'
        }`}
      />

      {/* Outer Ring (Trailing) */}
      <div 
        ref={ringRef} 
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full mix-blend-screen transition-all duration-300 border ${
          isHovering 
            ? 'w-12 h-12 border-white/40 bg-white/10 backdrop-blur-sm shadow-[0_0_20px_rgba(255,255,255,0.4)]' 
            : 'w-8 h-8 border-[#7f1d1d]/50 shadow-[0_0_15px_rgba(127,29,29,0.5)]'
        }`}
      />
    </>
  );
}
