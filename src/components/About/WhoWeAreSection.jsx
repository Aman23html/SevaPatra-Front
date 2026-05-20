import React from "react";
import { motion } from "framer-motion";
import { Target, Heart } from "lucide-react";

// --- LOCAL ASSETS ---
import env3 from "../../assets/Environment/env3.webp";
import env4 from "../../assets/Environment/env4.webp";
import env5 from "../../assets/Environment/env5.webp";

import Tbel3 from "../../assets/Trible/Beltand/Tbel3.webp";
import Tbel4 from "../../assets/Trible/Beltand/Tbel4.webp";
import Tbel5 from "../../assets/Trible/Beltand/Tbel5.webp";

import Fd1 from "../../assets/FoodCloth/Fooddist/Fd1.webp";
import Fd2 from "../../assets/FoodCloth/Fooddist/Fd2.webp";
import Fd3 from "../../assets/FoodCloth/Fooddist/Fd3.webp";
import Ba1 from "../../assets/Trible/Barigaon/Ba1.webp";
import Ba2 from "../../assets/Trible/Barigaon/Ba2.webp";

const GALLERY_1 = [env3, env4, env5, Tbel3, Tbel4, Tbel5];
const GALLERY_2 = [Fd1, Fd2, Fd3, Ba1, Ba2];

// Combined array for the mobile horizontal scroller
const MOBILE_GALLERY = [...GALLERY_1, ...GALLERY_2];

export default function WhoWeAreSection() {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
        
        {/* ==========================================
            IMAGE GALLERY SECTION
            ========================================== */}
            
        {/* 1. DESKTOP VIEW: Tall Vertical Parallax (Hidden on Mobile) */}
        <div className="hidden lg:flex relative h-[800px] w-full overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-100 gap-5 p-5 shadow-2xl shadow-slate-200/50 sticky top-10">
           <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-50 z-10 pointer-events-none" />
           <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 z-10 pointer-events-none" />
           
           <ParallaxColumn images={GALLERY_1} speed={20} />
           <ParallaxColumn images={GALLERY_2} speed={25} reverse />
           
           {/* Center Badge (Desktop) */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] text-center border border-white/50 w-56 transform hover:scale-105 transition-transform duration-500">
              <div className="w-14 h-14 bg-gradient-to-br from-[#1591b3] to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-blue-500/30">
                 <Target className="w-7 h-7" />
              </div>
              <div className="text-3xl font-black text-slate-900 mb-1">1 Lakh+</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Lives Impacted</div>
           </div>
        </div>

        {/* 2. MOBILE VIEW: Compact Horizontal Marquee (Hidden on Desktop) */}
        <div className="flex lg:hidden relative h-[300px] sm:h-[350px] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-slate-50 border border-slate-100 items-center shadow-xl shadow-slate-200/50">
           {/* Edge Fades for smooth scrolling illusion */}
           <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-slate-50 z-10 pointer-events-none" />
           <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-slate-50 z-10 pointer-events-none" />
           
           {/* Horizontal Scroll Track */}
           <motion.div 
             animate={{ x: ["0%", "-50%"] }}
             transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
             className="flex gap-3 sm:gap-4 w-max px-4"
           >
             {[...MOBILE_GALLERY, ...MOBILE_GALLERY].map((src, i) => (
               <div key={i} className="relative rounded-xl sm:rounded-2xl overflow-hidden h-[240px] sm:h-[280px] w-[160px] sm:w-[200px] shadow-md bg-slate-200 shrink-0">
                 <img src={src} alt="Gallery" className="w-full h-full object-cover" loading="lazy" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
               </div>
             ))}
           </motion.div>

           {/* Center Badge (Mobile Compact) */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white/95 backdrop-blur-xl p-4 sm:p-6 rounded-[1.25rem] sm:rounded-2xl shadow-2xl text-center border border-white/50 w-[140px] sm:w-48">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#1591b3] to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3 text-white shadow-lg">
                 <Target className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mb-0.5">1 Lakh+</div>
              <div className="text-[8px] sm:text-[9px] font-bold text-slate-500 uppercase tracking-widest">Lives Impacted</div>
           </div>
        </div>

        {/* ==========================================
            TEXT & NARRATIVE SECTION
            ========================================== */}
        <div className="space-y-10 lg:space-y-16 pt-2 lg:pt-10">
           
           {/* Intro */}
           <div className="space-y-4 lg:space-y-6">
              <div className="flex items-center gap-3">
                 <div className="h-px w-8 lg:w-12 bg-[#1591b3]" />
                 <span className="text-[#1591b3] font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs lg:text-sm">Who We Are</span>
              </div>
              
              {/* Fluid Typography: Scales down beautifully on tiny phones */}
              <h2 className="text-[clamp(2.25rem,8vw,3.75rem)] font-extrabold text-slate-900 leading-[1.05] tracking-tight">
                A Movement for <br/> 
                <span className="text-slate-400 font-serif italic font-normal tracking-normal">Global Good.</span>
              </h2>
              
              <div className="space-y-4 pt-2">
                <p className="text-[clamp(0.875rem,4vw,1.125rem)] text-slate-600 leading-relaxed font-medium">
                  <span className="font-bold text-slate-900">Seva Patra Foundation</span> is a private limited company founded by alumni of premier institutes like IIT Dhanbad, IIT KGP, and NIT Jamshedpur.
                </p>
                <p className="text-[clamp(0.875rem,4vw,1.125rem)] text-slate-600 leading-relaxed font-medium">
                  Our focus is on improving the lives of children, young people, and women through education, healthcare, and rural development.
                </p>
              </div>
           </div>

           {/* Vision Card (Responsive Padding) */}
           <div className="p-6 sm:p-8 rounded-3xl lg:rounded-[2rem] bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden shadow-2xl shadow-slate-900/30 group hover:scale-[1.02] transition-transform duration-500">
              <div className="relative z-10 space-y-4 lg:space-y-6">
                 <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10">
                    <Heart className="w-5 h-5 lg:w-6 lg:h-6 text-[#1591b3] fill-[#1591b3]" />
                 </div>
                 <h3 className="text-2xl sm:text-3xl font-bold">Our Vision</h3>
                 <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                   To bring happiness to everyone. We believe no one should be deprived of happiness due to poverty.
                 </p>
                 <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                   By providing food, clothing, education, and shelter, we create a compassionate society where everyone thrives.
                 </p>
              </div>
           </div>

           {/* Mission Section */}
           <div className="space-y-4 lg:space-y-6">
              <div className="flex items-center gap-2 sm:gap-3">
                 <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#1591b3]" />
                 <span className="text-slate-500 font-bold uppercase tracking-widest text-[9px] sm:text-xs">Mission by this year</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">Target: 1 Lakh Lives</h3>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
                By this year, our goal is to provide basic necessities to 100,000 individuals, making a tangible positive impact.
              </p>
              
              {/* Progress Bar */}
              <div className="pt-2 lg:pt-4">
                 <div className="flex justify-between text-[10px] sm:text-xs font-bold text-slate-500 mb-2">
                    <span>Progress</span>
                    <span className="text-[#1591b3]">On Track</span>
                 </div>
                 <div className="h-2.5 sm:h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "45%" }}
                      transition={{ duration: 1.5, delay: 0.2 }}
                      className="h-full bg-[#1591b3] rounded-full"
                    />
                 </div>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}

// Helper: Vertical Parallax Column (Used only on Desktop)
function ParallaxColumn({ images, speed, reverse = false }) {
  return (
    <div className="flex-1 overflow-hidden relative">
      <motion.div 
        animate={{ y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex flex-col gap-5 w-full"
      >
        {[...images, ...images, ...images].map((src, i) => (
          <div key={i} className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-lg bg-slate-200">
            <img src={src} alt="Gallery" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}