import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ShieldCheck, Heart, HandHeart, BookOpen, Leaf, Users } from "lucide-react";

// --- LOCAL ASSET IMPORTS ---
import env4 from "../../assets/Environment/env4.webp";
import env5 from "../../assets/Environment/env5.webp";
import Tbel3 from "../../assets/Trible/Beltand/Tbel3.webp";
import Tbel4 from "../../assets/Trible/Beltand/Tbel4.webp";

// Active Background Images
const BG_IMAGES = [
  env4,
  Tbel3,
  env5,
  Tbel4
];

// Configuration for the floating background icons (Scaled down for <300px screens)
const FLOATING_ICONS = [
  { Icon: HandHeart, size: "w-10 h-10 sm:w-16 sm:h-16 md:w-24 md:h-24", top: "15%", left: "5%", delay: 0, duration: 6 },
  { Icon: BookOpen, size: "w-8 h-8 sm:w-10 sm:h-10 md:w-16 md:h-16", top: "25%", left: "80%", delay: 1.5, duration: 7 },
  { Icon: Heart, size: "w-10 h-10 sm:w-12 sm:h-12 md:w-20 md:h-20", top: "65%", left: "8%", delay: 0.5, duration: 5 },
  { Icon: Leaf, size: "w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20", top: "75%", left: "75%", delay: 2, duration: 8 },
  { Icon: Users, size: "w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14", top: "45%", left: "85%", delay: 1, duration: 6 },
];

export default function HeroSection() {
  const containerRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Image Slideshow Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % BG_IMAGES.length);
    }, 6000); 
    return () => clearInterval(timer);
  }, []);

  // --- PARALLAX SCROLL MATH ---
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section
      ref={containerRef}
      // Adjusted min-height to accommodate super small landscape phones
      className="relative h-[100svh] min-h-[400px] flex flex-col justify-center items-center bg-slate-950 overflow-hidden px-3 sm:px-6"
    >
      {/* 1. SCROLLING PARALLAX BACKGROUND (Image Carousel) */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 w-full h-[125%] -top-[10%] z-0 pointer-events-none"
      >
        <AnimatePresence mode="popLayout">
          <motion.img 
            key={currentImageIndex}
            src={BG_IMAGES[currentImageIndex]}
            alt="Hero Background"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 0.4, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity"
          />
        </AnimatePresence>
      </motion.div>

      {/* 2. FLOATING SEVA ICONS */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {FLOATING_ICONS.map((item, index) => (
          <motion.div
            key={index}
            className={`absolute text-[#1591b3]/15 md:text-[#1591b3]/20 ${item.size}`}
            style={{ top: item.top, left: item.left }}
            animate={{ 
              y: [0, -20, 0], 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              duration: item.duration, 
              repeat: Infinity, 
              delay: item.delay,
              ease: "easeInOut" 
            }}
          >
            <item.Icon className="w-full h-full" />
          </motion.div>
        ))}
      </div>

      {/* 3. ATMOSPHERIC OVERLAYS */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 z-0 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150vw] sm:w-[100vw] md:w-[60vw] h-[30vh] md:h-[40vh] bg-[#1591b3] blur-[100px] md:blur-[150px] opacity-30 rounded-full z-0 pointer-events-none" />

      {/* 4. FOREGROUND CONTENT */}
      <motion.div
        style={{ y: yHero, opacity: opacityHero }}
        className="relative z-10 text-center w-full max-w-5xl mx-auto flex flex-col items-center"
      >
        {/* Responsive Badge - Highly optimized for < 300px */}
        <div className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-full border border-white/20 bg-white/10 text-sky-100 text-[8px] sm:text-[10px] md:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] mb-4 sm:mb-6 md:mb-8 backdrop-blur-md shadow-2xl max-w-full text-center">
          <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 shrink-0 text-[#1591b3]" />
          <span>Registered Section 8 Non-Profit</span>
        </div>

        {/* Fluid Typography H1 - Lowered clamp minimum to 2.5rem for ultra-small screens */}
        <h1 className="text-[clamp(2.5rem,15vw,6rem)] md:text-8xl font-black text-white mb-3 sm:mb-4 md:mb-8 leading-[1.05] tracking-tight drop-shadow-2xl">
          Serving with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-[#1591b3] to-blue-400">
            Compassion.
          </span>
        </h1>

        {/* Responsive Subtitle - Lowered clamp minimum to 0.75rem */}
        <p className="text-[clamp(0.75rem,5vw,1.5rem)] text-slate-300 max-w-[95%] sm:max-w-[90%] md:max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-lg">
          Founded by alumni of <span className="text-white font-bold">IITs & NITs</span>,
          engineering solutions for social change.
        </p>
      </motion.div>
    </section>
  );
}