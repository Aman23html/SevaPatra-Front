import React, { useState, useEffect, useRef } from "react";
import { 
  motion, 
  AnimatePresence,
  useInView
} from "framer-motion";
import { 
  Sparkles, Maximize2, X, ChevronLeft, ChevronRight, 
  Palette, Scissors, PartyPopper, Cpu, FlaskConical, Trophy,
  ArrowRight, Image as ImageIcon, CheckCircle2, Zap
} from "lucide-react";

// ========================================================================
// 1. IMAGE IMPORTS
// ========================================================================
import ss1 from "../assets/Sports/ss1.webp";
import ss2 from "../assets/Sports/ss2.webp";
import ss3 from "../assets/Sports/ss3.webp";
import ss4 from "../assets/Sports/ss4.webp";
import ss5 from "../assets/Sports/ss5.webp";
import ss6 from "../assets/Sports/ss6.webp";
import ss7 from "../assets/Sports/ss7.webp";
import ss8 from "../assets/Sports/ss8.webp";

import sev1 from "../assets/Seva/sev1.webp";
import sev2 from "../assets/Seva/sev2.webp";
import sev3 from "../assets/Seva/sev3.webp";
import sev4 from "../assets/Seva/sev4.webp";
import sev5 from "../assets/Seva/sev5.webp";
import sev6 from "../assets/Seva/sev6.webp";
import sev7 from "../assets/Seva/sev7.webp";
import sev8 from "../assets/Seva/sev8.webp";
import sev9 from "../assets/Seva/sev9.webp";
import sev10 from "../assets/Seva/sev10.webp";

import rob1 from "../assets/Robos/rob1.webp";
import rob2 from "../assets/Robos/rob2.webp";
import rob3 from "../assets/Robos/rob3.webp";
import rob4 from "../assets/Robos/rob4.webp";
import rob5 from "../assets/Robos/rob5.webp";
import rob6 from "../assets/Robos/rob6.webp";
import rob7 from "../assets/Robos/rob7.webp";
import rob8 from "../assets/Robos/rob8.webp";
import rob9 from "../assets/Robos/rob9.webp";
import rob10 from "../assets/Robos/rob10.webp";
import rob11 from "../assets/Robos/rob11.webp";
import rob12 from "../assets/Robos/rob12.webp";

import ctd1 from "../assets/Crafting/ctd1.webp";
import ctd2 from "../assets/Crafting/ctd2.webp";
import ctd3 from "../assets/Crafting/ctd3.webp";
import ctd4 from "../assets/Crafting/ctd4.webp";
import ctd5 from "../assets/Crafting/ctd5.webp";
import ctd6 from "../assets/Crafting/ctd6.webp";
import ctd7 from "../assets/Crafting/ctd7.webp";
import ctd8 from "../assets/Crafting/ctd8.webp";
import ctd9 from "../assets/Crafting/ctd9.webp";
import ctd10 from "../assets/Crafting/ctd10.webp";

import col1 from "../assets/Colours/col1.webp";
import col2 from "../assets/Colours/col2.webp";
import col3 from "../assets/Colours/col3.webp";
import col4 from "../assets/Colours/col4.webp";
import col5 from "../assets/Colours/col5.webp";
import col6 from "../assets/Colours/col6.webp";
import col7 from "../assets/Colours/col7.webp";
import col8 from "../assets/Colours/col8.webp";
import col9 from "../assets/Colours/col9.webp";
import col10 from "../assets/Colours/col10.webp";

import liv1 from "../assets/Living/liv1.webp";
import liv2 from "../assets/Living/liv2.webp";
import liv3 from "../assets/Living/liv3.webp";
import liv4 from "../assets/Living/liv4.webp";
import liv5 from "../assets/Living/liv5.webp";
import liv6 from "../assets/Living/liv6.webp";
import liv7 from "../assets/Living/liv7.webp";
import liv8 from "../assets/Living/liv8.webp";
import liv9 from "../assets/Living/liv9.webp";
import liv10 from "../assets/Living/liv10.webp";
import liv11 from "../assets/Living/liv11.webp";

/* ========================================================================
   2. DATA STRUCTURING 
   ======================================================================== */
const generateImages = (imports, prefix, color, category) => 
  imports.map((src, i) => ({ 
    id: `${prefix}-${i}`, 
    src, 
    title: `${category} Moment ${i + 1}`,
    color,
    category 
  }));

const INITIATIVES = [
  {
    id: "colours",
    title: "Colours in Little Hands",
    icon: Palette,
    color: "from-rose-400 to-pink-600",
    solidColor: "bg-rose-500",
    tagline: "Creativity & Healing",
    desc: "We believe art is a powerful medium for healing. This initiative provides underprivileged children with canvases and paints, allowing them to color outside the lines of their daily struggles.",
    images: generateImages([col1, col2, col3, col4, col5, col6, col7, col8, col9, col10], "col", "from-rose-400 to-pink-600", "Colours in Little Hands")
  },
  {
    id: "crafting",
    title: "Crafting the Dreams",
    icon: Scissors,
    color: "from-amber-400 to-orange-600",
    solidColor: "bg-amber-500",
    tagline: "Sustainable Livelihoods",
    desc: "Empowering youth and women by reviving traditional handicraft skills. We conduct extensive workshops teaching pottery, sewing, and local arts to create financial independence.",
    images: generateImages([ctd1, ctd2, ctd3, ctd4, ctd5, ctd6, ctd7, ctd8, ctd9, ctd10], "ctd", "from-amber-400 to-orange-600", "Crafting the Dreams")
  },
  {
    id: "festivals",
    title: "Living the Festivals",
    icon: PartyPopper,
    color: "from-orange-400 to-red-600",
    solidColor: "bg-red-500",
    tagline: "Community Joy",
    desc: "Festivals are about community. We bridge the gap by bringing the joy of Diwali, Holi, and local festivals directly to orphanages and tribal hamlets with new clothes and shared laughter.",
    images: generateImages([liv1, liv2, liv3, liv4, liv5, liv6, liv7, liv8, liv9, liv10, liv11], "liv", "from-orange-400 to-red-600", "Living the Festivals")
  },
  {
    id: "robos",
    title: "Robos in Woods",
    icon: Cpu,
    color: "from-emerald-400 to-teal-600",
    solidColor: "bg-emerald-500",
    tagline: "Digital Inclusion",
    desc: "Bridging the digital divide by taking cutting-edge technology into forests. We introduce tribal students to robotics and basic coding, proving innovation has no geographical boundaries.",
    images: generateImages([rob1, rob2, rob3, rob4, rob5, rob6, rob7, rob8, rob9, rob10, rob11, rob12], "rob", "from-emerald-400 to-teal-600", "Robos in Woods")
  },
  {
    id: "science",
    title: "Seva Labs: Science",
    icon: FlaskConical,
    color: "from-cyan-400 to-blue-600",
    solidColor: "bg-cyan-500",
    tagline: "Scientific Inquiry",
    desc: "Igniting the spark of scientific inquiry. We organize interactive, hands-on science experiments in rural schools where laboratories don't exist.",
    images: generateImages([sev1, sev2, sev3, sev4, sev5, sev6, sev7, sev8, sev9, sev10], "sev", "from-cyan-400 to-blue-600", "Seva Labs: Science")
  },
  {
    id: "sports",
    title: "Sports Activities",
    icon: Trophy,
    color: "from-indigo-400 to-purple-600",
    solidColor: "bg-indigo-500",
    tagline: "Discipline & Health",
    desc: "Channeling youthful energy into discipline and teamwork. By organizing grassroots sports tournaments and providing essential gear, we foster physical health and identify athletic talents.",
    images: generateImages([ss1, ss2, ss3, ss4, ss5, ss6, ss7, ss8], "ss", "from-indigo-400 to-purple-600", "Sports Activities")
  }
];

/* ========================================================================
   3. MAIN SECTION COMPONENT
   ======================================================================== */
export default function SpecialInitiativesSection() {
  const [lightboxData, setLightboxData] = useState(null);

  // Lock body scroll when Lightbox is open
  useEffect(() => {
    if (lightboxData !== null) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [lightboxData]);

  const openLightbox = (images, startIndex) => {
    setLightboxData({ images, index: startIndex });
  };

  return (
    <section className="relative bg-[#02040a] w-full text-slate-200 font-sans selection:bg-amber-500 selection:text-white pb-32 overflow-hidden">
      
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-[#1591b3]/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Intro Header */}
      <SectionIntro />

      {/* --- INITIATIVES LIST (Vertical Normal Scrolling) --- */}
      <div className="relative z-10 flex flex-col gap-24 md:gap-32 container mx-auto px-4 md:px-8 max-w-7xl pb-24">
        {INITIATIVES.map((initiative, index) => (
          <InitiativePanel 
            key={initiative.id} 
            initiative={initiative} 
            index={index} 
            openLightbox={openLightbox} 
          />
        ))}
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxData !== null && (
          <Lightbox 
            data={lightboxData} 
            setIndex={(newIndex) => setLightboxData({ ...lightboxData, index: newIndex })} 
            onClose={() => setLightboxData(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ========================================================================
   4. UI COMPONENTS
   ======================================================================== */

// --- SECTION INTRO ---
function SectionIntro() {
  return (
    <div className="relative pt-32 pb-16 md:pb-24 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-4xl transform-gpu flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.2)]">
          <Sparkles className="w-4 h-4 text-amber-500" /> Special Initiatives
        </div>
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter drop-shadow-2xl">
          Joy Beyond <br className="hidden sm:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500">Boundaries.</span>
        </h2>
        
        <p className="mt-6 text-base md:text-xl text-slate-400 font-light max-w-2xl px-4">
          A beautiful visual journey through the smiles, achievements, and milestones of our grassroots initiatives.
        </p>
      </motion.div>
    </div>
  );
}

// --- INITIATIVE PANEL (Alternating Layout) ---
function InitiativePanel({ initiative, index, openLightbox }) {
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  return (
    <div ref={ref} className={`w-full flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center justify-center`}>
      
      {/* Left/Right: Text Content */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 space-y-6 lg:space-y-8 w-full z-20"
      >
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${initiative.color} flex items-center justify-center text-white shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
            <initiative.icon className="w-7 h-7" />
          </div>
          <div>
            <span className={`block font-bold tracking-widest uppercase text-[10px] lg:text-xs text-transparent bg-clip-text bg-gradient-to-r ${initiative.color}`}>
              Initiative 0{index + 1}
            </span>
            <span className="text-slate-400 text-xs font-mono mt-1 block">{initiative.tagline}</span>
          </div>
        </div>
        
        <div>
          <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.1] mb-6">
            {initiative.title}
          </h3>
          <p className="text-slate-300 text-lg leading-relaxed font-light">
            {initiative.desc}
          </p>
        </div>

        <div className="pt-4">
          <button 
            onClick={() => openLightbox(initiative.images, 0)}
            className="group flex items-center gap-4 px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full hover:bg-white/10 transition-all w-full sm:w-auto justify-center sm:justify-start shadow-xl overflow-hidden relative"
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${initiative.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
            <ImageIcon className="w-5 h-5 text-white/70 group-hover:text-white relative z-10" />
            <span className="text-white font-bold text-sm tracking-wider relative z-10">
              View Gallery ({initiative.images.length})
            </span>
            <ArrowRight className="w-4 h-4 text-white/50 group-hover:translate-x-2 group-hover:text-white transition-all relative z-10" />
          </button>
        </div>
      </motion.div>

      {/* Left/Right: Advanced Organic Cyclic Grid */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex-1 w-full h-[400px] md:h-[500px] relative z-10"
      >
         <OrganicCyclicGrid initiative={initiative} isEven={isEven} openLightbox={openLightbox} />
      </motion.div>
    </div>
  );
}

// --- ORGANIC CYCLIC GRID (Floating Bubbles Aesthetic) ---
function OrganicCyclicGrid({ initiative, isEven, openLightbox }) {
  const images = initiative.images;
  const [offset, setOffset] = useState(0);

  // Auto-cycle images every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setOffset((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Derive the 3 images to show
  const img1 = images[(offset) % images.length];
  const img2 = images[(offset + 1) % images.length];
  const img3 = images[(offset + 2) % images.length];

  return (
    <div className="absolute inset-0 w-full h-full flex items-center justify-center">
      
      {/* Ambient Back Glow */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${initiative.color} opacity-20 blur-[100px] rounded-full pointer-events-none`} />

      {/* Main Large Canvas (Positioned based on isEven for symmetry) */}
      <motion.div 
        className={`absolute w-[75%] h-[80%] ${isEven ? 'right-[5%] md:right-[15%]' : 'left-[5%] md:left-[15%]'} rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] cursor-pointer group z-10`}
        onClick={() => openLightbox(images, (offset) % images.length)}
      >
        <AnimatePresence mode="wait">
          <motion.img 
            key={img1.id} src={img1.src}
            initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </AnimatePresence>
        <HoverGlass overlayText="Focus" />
      </motion.div>

      {/* Overlapping Circular Bubble */}
      <motion.div 
        className={`absolute top-[2%] ${isEven ? 'right-0' : 'left-0'} w-[35%] md:w-[40%] aspect-square rounded-full overflow-hidden border-4 md:border-8 border-[#02040a] shadow-2xl cursor-pointer group z-20`}
        onClick={() => openLightbox(images, (offset + 1) % images.length)}
      >
        <AnimatePresence mode="wait">
          <motion.img 
            key={img2.id} src={img2.src}
            initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, delay: 0.1 }}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </AnimatePresence>
        <HoverGlass overlayText="Details" />
      </motion.div>

      {/* Overlapping Squircle */}
      <motion.div 
        className={`absolute bottom-[5%] ${isEven ? 'left-[5%]' : 'right-[5%]'} w-[45%] md:w-[50%] aspect-[4/3] rounded-[2rem] overflow-hidden border-4 md:border-8 border-[#02040a] shadow-2xl cursor-pointer group z-30`}
        onClick={() => openLightbox(images, (offset + 2) % images.length)}
      >
        <AnimatePresence mode="wait">
          <motion.img 
            key={img3.id} src={img3.src}
            initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </AnimatePresence>
        <HoverGlass overlayText="Context" />
      </motion.div>

      {/* Floating Glass Statistic Badge */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        className={`absolute bottom-[10%] ${isEven ? 'right-[-5%] md:right-0' : 'left-[-5%] md:left-0'} bg-white/10 backdrop-blur-2xl border border-white/20 p-4 md:p-5 rounded-2xl md:rounded-[2rem] shadow-2xl z-40 max-w-[160px] md:max-w-[200px]`}
      >
         <div className="flex items-center gap-2 mb-1 md:mb-2">
            <CheckCircle2 className={`w-4 h-4 md:w-5 md:h-5 text-transparent bg-clip-text bg-gradient-to-r ${initiative.color} ${initiative.solidColor} rounded-full`} />
            <p className="text-white font-black text-xl md:text-3xl">{images.length * 24}k</p>
         </div>
         <p className="text-slate-300 text-[10px] md:text-xs leading-tight font-medium">Lives impacted through <br/><span className="text-white">{initiative.tagline}</span></p>
      </motion.div>

    </div>
  );
}

// Reusable Glass Hover State for Organic Grid
function HoverGlass({ overlayText }) {
  return (
    <>
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 pointer-events-none">
         <div className="w-10 h-10 md:w-14 md:h-14 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center shadow-2xl border border-white/30 mb-2">
            <Maximize2 className="w-4 h-4 md:w-6 md:h-6 text-white" />
         </div>
         <span className="text-white font-bold tracking-widest uppercase text-[8px] md:text-[10px] drop-shadow-md">{overlayText}</span>
      </div>
    </>
  );
}

/* ========================================================================
   5. LIGHTBOX COMPONENT (Displays ALL images for the clicked category)
   ======================================================================== */
function Lightbox({ data, setIndex, onClose }) {
  const { images, index } = data;
  const currentImage = images[index];

  const handleNext = (e) => { e.stopPropagation(); setIndex((index + 1) % images.length); };
  const handlePrev = (e) => { e.stopPropagation(); setIndex((index - 1 + images.length) % images.length); };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext(e);
      if (e.key === 'ArrowLeft') handlePrev(e);
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
      animate={{ opacity: 1, backdropFilter: "blur(30px)" }}
      exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[200] bg-[#02040a]/95 flex flex-col items-center justify-center p-2 sm:p-4 md:p-8 transform-gpu"
      onClick={onClose}
    >
      <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-6 flex items-center justify-between z-50">
        <div className="text-white/80 font-mono text-[10px] sm:text-sm tracking-widest px-4 py-2 bg-white/10 rounded-full backdrop-blur-xl border border-white/20 shadow-lg">
          {index + 1} <span className="opacity-50">/</span> {images.length}
        </div>
        <button onClick={onClose} className="p-3 bg-white/10 hover:bg-rose-500 rounded-full text-white transition-all backdrop-blur-xl border border-white/20 group shadow-lg">
          <X className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      <div className="relative w-full max-w-7xl flex-1 flex items-center justify-center my-12 sm:my-16">
        <button onClick={handlePrev} className="absolute left-2 md:-left-8 p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all z-50 backdrop-blur-md">
          <ChevronLeft className="w-8 h-8 sm:w-12 sm:h-12" />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage.id}
            src={currentImage.src}
            alt={currentImage.title}
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="max-h-full max-w-full object-contain rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.8)] transform-gpu border border-white/10"
            onClick={(e) => e.stopPropagation()}
          />
        </AnimatePresence>

        <button onClick={handleNext} className="absolute right-2 md:-right-8 p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all z-50 backdrop-blur-md">
          <ChevronRight className="w-8 h-8 sm:w-12 sm:h-12" />
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
        key={`title-${currentImage.id}`} 
        className="absolute bottom-6 sm:bottom-10 text-center flex flex-col items-center z-50 px-4 w-full"
      >
        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentImage.color} text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] mb-2`}>
          {currentImage.category}
        </span>
        <h4 className="text-xl sm:text-3xl md:text-4xl font-black text-white tracking-tight flex items-center justify-center text-center drop-shadow-2xl">
          <span className="truncate max-w-[90vw]">{currentImage.title}</span>
        </h4>
      </motion.div>
    </motion.div>
  );
}