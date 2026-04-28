"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const duration = 2500; // 2.5 seconds
    const intervalTime = 20;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setProgress((currentStep / steps) * 100);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          onLoadingComplete();
        }, 400); // Wait a tiny bit at 100% before triggering exit
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%", opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }} // Smooth, luxurious easing
      className="fixed inset-0 z-[99999] bg-[#060606] flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="flex flex-col items-center gap-8 w-full max-w-sm px-6">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-black text-transparent bg-clip-text animate-gradient bg-gradient-to-r from-white via-gray-300 to-gray-500 tracking-[0.2em] uppercase"
        >
          Anurag
        </motion.h1>

        {/* Progress Bar Track */}
        <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          {/* Progress Bar Fill */}
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#7f1d1d] to-red-500 rounded-full shadow-[0_0_15px_rgba(127,29,29,0.8)]"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        
        <div className="flex justify-between w-full text-xs text-gray-500 font-mono tracking-widest uppercase">
          <span>Loading Experience</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
