import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Leaf,
  Heart,
  Users,
  Stethoscope,
  Shirt,
  ArrowRight,
  School,
  CheckCircle2,
  Target,
  HandHeart
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- IMAGE IMPORTS ---
import About1 from "../../assets/About/About1.webp";
import About2 from "../../assets/About/About2.webp";
import About3 from "../../assets/About/About3.webp";
import About4 from "../../assets/About/About4.webp";
import About5 from "../../assets/About/About5.webp";
import About7 from "../../assets/About/About7.webp";
import About8 from "../../assets/About/about8.webp";

import c1 from "../../assets/Community/c1.webp";
import c2 from "../../assets/Community/c2.webp";
import c3 from "../../assets/Community/c3.webp";
import c4 from "../../assets/Community/c4.webp";
import c5 from "../../assets/Community/c5.webp";

// --- DATA ---
const FOCUS_AREAS = [
  { icon: GraduationCap, label: "Education" },
  { icon: Users, label: "Youth" },
  { icon: Heart, label: "Women" },
  { icon: Leaf, label: "Nature" },
  { icon: Stethoscope, label: "Health" },
  { icon: Shirt, label: "Relief" },
];

const ALUMNI_INSTITUTES = [
  "IIT Dhanbad", 
  "BIT Sindri", 
  "IIEST Shibpur", 
  "NIT Jamshedpur"
];

const MARQUEE_IMAGES_1 = [About1, About2, About3];
const MARQUEE_IMAGES_2 = [About4, About5, About7, About8];
const COMMUNITY_IMAGES = [c1, c2, c3, c4, c5];  

// Combined array for mobile horizontal scroller
const MOBILE_GALLERY = [...MARQUEE_IMAGES_1, ...MARQUEE_IMAGES_2];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function AboutUsPremium() {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-white overflow-hidden font-sans">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:32px_32px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_60%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-b from-white via-white/80 to-transparent z-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        
        {/* --- 1. GLOBAL HEADER --- */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-16 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6"
          >
            <Target className="w-3.5 h-3.5 text-[#1591b3]" /> 
            Who We Are
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(2.25rem,8vw,4rem)] lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.05]"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-teal-500">Seva Patra</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 sm:mt-6 text-[clamp(0.875rem,4vw,1.125rem)] text-slate-500 max-w-2xl px-2"
          >
            Bridging the gap between privilege and need through sustainable, community-driven initiatives.
          </motion.p>
        </div>

        {/* --- 2. MOBILE VISUAL ENGINE (Compact Horizontal Marquee) --- */}
        <div className="flex lg:hidden relative h-[260px] sm:h-[320px] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-white border border-slate-100 items-center shadow-xl shadow-slate-200/50 mb-10">
           {/* Edge Fades for smooth scrolling illusion */}
           <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-white z-10 pointer-events-none" />
           <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-white z-10 pointer-events-none" />
           
           {/* Horizontal Scroll Track */}
           <motion.div 
             animate={{ x: ["0%", "-50%"] }}
             transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
             className="flex gap-3 sm:gap-4 w-max px-4"
           >
             {[...MOBILE_GALLERY, ...MOBILE_GALLERY].map((src, i) => (
               <div key={i} className="relative rounded-xl sm:rounded-2xl overflow-hidden h-[200px] sm:h-[260px] w-[140px] sm:w-[180px] shadow-md bg-slate-200 shrink-0">
                 <img src={src} alt="Gallery" className="w-full h-full object-cover" loading="lazy" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
               </div>
             ))}
           </motion.div>

           {/* Center Badge (Mobile Compact) */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-max">
             <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white/95 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-[1rem] sm:rounded-2xl">
                <div className="relative flex-shrink-0">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#1591b3] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#1591b3]/20">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-green-500 border-2 border-white"></span>
                  </span>
                </div>
                <div className="text-left">
                  <h3 className="text-lg sm:text-xl font-black text-slate-800 leading-none">500+</h3>
                  <p className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Active Volunteers</p>
                </div>
             </div>
           </div>
        </div>

        {/* --- 3. CONTENT GRID --- */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* LEFT: DESKTOP VISUAL ENGINE (Sticky & Taller - Hidden on Mobile) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block lg:col-span-5 relative lg:sticky lg:top-8"
          >
            <div className="relative grid grid-cols-2 gap-4 h-[700px] overflow-hidden rounded-[2.5rem] bg-white border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-3">
              <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white via-white/90 to-transparent z-10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/90 to-transparent z-10 pointer-events-none" />

              <ParallaxColumn images={MARQUEE_IMAGES_1} speed={25} />
              <ParallaxColumn images={MARQUEE_IMAGES_2} speed={30} reverse />

              {/* Floating Stat Badge (Desktop) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-max">
                 <motion.div 
                   whileHover={{ scale: 1.05 }}
                   className="flex items-center gap-4 p-5 bg-white/90 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-2xl cursor-pointer"
                 >
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 bg-[#1591b3] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#1591b3]/20">
                        <Users className="w-6 h-6" />
                      </div>
                      <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-white"></span>
                      </span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-slate-800 leading-none">500+</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Active Volunteers</p>
                    </div>
                 </motion.div>
              </div>
            </div>
            
            {/* Decor blob */}
            <div className="absolute -z-10 bottom-20 -left-12 w-48 h-48 bg-gradient-to-br from-[#1591b3] to-teal-400 rounded-full blur-3xl opacity-10" />
          </motion.div>


          {/* RIGHT: CONTENT ENGINE */}
          <motion.div 
            className="lg:col-span-7 space-y-8 md:space-y-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            
            {/* Lead Narrative */}
            <motion.div variants={itemVariants} className="space-y-4 sm:space-y-6 text-[clamp(0.875rem,4vw,1.125rem)] text-slate-600 leading-relaxed">
              <p>
                <span className="font-bold text-slate-900">Seva Patra</span> is a non-profit organization founded by alumni of prestigious institutes like <span className="text-[#1591b3] font-semibold">IIT Dhanbad, BIT Sindri, IIEST Shibpur, and NIT Jamshedpur</span>.
              </p>
              <p>
                This NGO is dedicated to addressing a variety of social issues, such as Youth Empowerment, Tribal Children Education, Women Empowerment, environmental protection, poverty alleviation, and healthcare.
              </p>
              <p>
                Through its programs, <span className="font-bold text-slate-900">Seva Patra</span> seeks to promote positive change in society. The organization is run by a dedicated team of volunteers passionate about creating a better world.
              </p>
              
              {/* Quote Block */}
              <div className="p-4 sm:p-6 bg-[#1591b3]/5 border-l-4 border-[#1591b3] rounded-r-xl md:rounded-r-2xl mt-6">
                 <p className="italic text-slate-700 font-medium text-sm md:text-base leading-relaxed">
                  "By working in collaboration with local communities, Seva Patra Foundation is able to deliver effective solutions and support to those who need it the most."
                 </p>
              </div>
            </motion.div>

            {/* Bento Grid: Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              
              {/* Card A: Roots */}
              <motion.div 
                variants={itemVariants}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-[#1591b3]/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 mb-4">
                  <div className="p-2 sm:p-2.5 bg-slate-50 rounded-xl group-hover:bg-[#1591b3] transition-colors">
                    <School className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900">Our Roots</h4>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {ALUMNI_INSTITUTES.map((inst, i) => (
                    <span key={i} className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-[#1591b3] shrink-0" /> {inst}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Card B: Community */}
              <motion.div 
                variants={itemVariants}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-[#1591b3]/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                  <div className="p-2 sm:p-2.5 bg-slate-50 rounded-xl group-hover:bg-[#1591b3] transition-colors">
                    <HandHeart className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900">Community Driven</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mb-3 sm:mb-4">
                   Passionate volunteers creating a better world through direct action.
                </p>
                <div className="flex items-center -space-x-2 sm:-space-x-3 pl-1 sm:pl-2">
                    {COMMUNITY_IMAGES.map((img, i) => (
                        <div key={i} className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative shadow-sm">
                             <img src={img} alt="Volunteer" className="w-full h-full object-cover opacity-90" />
                        </div>
                    ))}
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[9px] sm:text-[10px] font-bold text-white shadow-sm z-10">
                      +500
                    </div>
                </div>
              </motion.div>
            </div>

            {/* Focus Areas Grid */}
            <motion.div variants={itemVariants}>
              <h5 className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 sm:mb-4">Areas of Impact</h5>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
                {FOCUS_AREAS.map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl bg-white border border-slate-100 shadow-sm cursor-pointer hover:shadow-lg hover:shadow-slate-200/50 hover:border-[#1591b3]/30 transition-all"
                  >
                    <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 hover:text-[#1591b3] transition-colors mb-1.5 sm:mb-2" />
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-600 text-center leading-tight">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants} className="pt-4 sm:pt-2">
              <button 
                onClick={() => navigate("/contact")} 
                className="w-full sm:w-auto group relative inline-flex justify-center items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-slate-900 text-white rounded-full text-sm sm:text-base font-bold overflow-hidden shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-[#1591b3]/40 transition-all hover:-translate-y-1"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Join Our Mission <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#1591b3] to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Helper: Parallax Column (Used only on Desktop)
function ParallaxColumn({ images, speed, reverse = false }) {
  return (
    <div className="flex-1 overflow-hidden relative">
      <motion.div 
        animate={{ y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex flex-col gap-4 w-full"
      >
        {[...images, ...images, ...images].map((src, i) => (
          <div key={i} className="relative rounded-2xl overflow-hidden h-48 sm:h-56 shadow-lg bg-slate-200">
            <img src={src} alt="Gallery" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}