"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import Research from "../components/Research";
import Loader from "../components/Loader";
import SocialBar from "../components/SocialBar";

const playBassHit = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    
    // Frequency drop for sub-bass thump (150Hz -> 30Hz)
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.5);
    
    // Volume envelope
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05); // Smooth attack
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0); // Long decay
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 2.0);
  } catch (e) {
    console.error("Audio Context playback failed", e);
  }
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Lock body scroll while loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    // Cleanup 
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoading]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    playBassHit();
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" onLoadingComplete={handleLoadingComplete} />}
      </AnimatePresence>

      <SocialBar />

      <main className="flex min-h-screen flex-col bg-[#060606]">
        <Hero />
        <Projects />
        <Certifications />
        <Research />
      </main>
    </>
  );
}
