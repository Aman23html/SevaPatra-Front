import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ArrowLeft, ArrowRight, TrendingUp, Zap, ArrowUpRight } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// ========================================================================
// 1. LOCAL IMAGE IMPORTS
// ========================================================================
import YSkill1 from "../../assets/YouthEmpowerment/Skill/YSkill1.webp"; // Youth Empowerment
import Tled2 from "../../assets/Trible/Ledhodih/Tled2.webp";             // Tribal Education
import Fd1 from "../../assets/FoodCloth/Fooddist/Fd4.webp";              // Food & Medical
import nd3 from "../../assets/Natdisast/nd2.webp";                       // Disaster Relief
import env1 from "../../assets/Environment/env1.webp";                   // Eco Protection
import ctd2 from "../../assets/Women/wedu2.webp";                      // Women Power

// --- DATA SOURCE ---
const PROJECT_DATA = [
  {
    category: "Education",
    title: "Youth Empowerment",
    image: YSkill1,
    description: "5000+ Youths beneficiaries of soft skill based & technical training (STW) and career workshops.",
    path: "/projects/youth-empowerment",
    progress: 85,
    impact_goal: "Target: 6,000 Youths"
  },
  {
    category: "Rural Development",
    title: "Tribal Education",
    image: Tled2,
    description: "150+ Tribal Children are getting Free Education and Food in two tribal villages daily.",
    path: "/projects/tribal-education",
    progress: 92,
    impact_goal: "Target: 200 Children"
  },
  {
    category: "Community Care",
    title: "Food & Medical",
    image: Fd1,
    description: "1,50,000+ food plates served. 500+ cloth beneficiaries and medical care for 500+ people.",
    path: "/projects/food-medical",
    progress: 78,
    impact_goal: "Target: 200k Meals"
  },
  {
    category: "Crisis Response",
    title: "Disaster Relief",
    image: nd3,
    description: "Immediate groceries, warm clothes, and medical help for 150+ Sikkim flood victims.",
    path: "/projects/disaster-relief",
    progress: 100,
    impact_goal: "Mission Complete"
  },
  {
    category: "Sustainability",
    title: "Eco Protection",
    image: env1,
    description: "200+ fruit trees planted and multiple street cleaning drives organized by volunteers.",
    path: "/projects/eco-protection",
    progress: 45,
    impact_goal: "Target: 1,000 Trees"
  },
  {
    category: "Social Impact",
    title: "Women Power",
    image: ctd2,
    description: "Value education and skill-based training for 500+ women beneficiaries.",
    path: "/projects/women-empowerment",
    progress: 60,
    impact_goal: "Target: 1,000 Women"
  }
];

/* ========================================================================
   2. MAIN COMPONENT
   ======================================================================== */
export default function OurProjectsPremium() {
  return (
    <section className="py-20 md:py-32 relative bg-[#020617] overflow-hidden font-sans selection:bg-[#1591b3] selection:text-white">
      
      {/* --- ADVANCED BACKGROUND FX --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Tech Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1591b315_1px,transparent_1px),linear-gradient(to_bottom,#1591b315_1px,transparent_1px)] bg-[size:30px_30px] md:bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        {/* Deep Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[80vw] md:w-[50vw] h-[50vh] bg-[#1591b3]/15 blur-[100px] md:blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[80vw] md:w-[50vw] h-[50vh] bg-indigo-900/15 blur-[100px] md:blur-[120px] rounded-full mix-blend-screen" />
        
        {/* Subtle Noise Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[1600px]">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-[#1591b3]/30 bg-[#1591b3]/10 backdrop-blur-md mb-4 md:mb-6"
            >
              <Zap className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#1591b3] fill-[#1591b3]" /> 
              <span className="text-[#1591b3] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">Our Impact</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              // Responsive fluid typography
              className="text-[clamp(2.5rem,8vw,4.5rem)] font-black text-white tracking-tight leading-[1.05]"
            >
              Projects that <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-cyan-300">
                Change Lives.
              </span>
            </motion.h2>
          </div>

          {/* Navigation Buttons (Aligned elegantly on mobile) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 md:gap-3 self-start lg:self-end mt-2 lg:mt-0"
          >
            <button className="swiper-custom-prev group flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-slate-300 hover:bg-[#1591b3] hover:border-[#1591b3] hover:text-white transition-all duration-300 shadow-lg">
              <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button className="swiper-custom-next group flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-slate-300 hover:bg-[#1591b3] hover:border-[#1591b3] hover:text-white transition-all duration-300 shadow-lg">
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* --- SWIPER CAROUSEL --- */}
        <div className="-mx-4 px-4 md:mx-0 md:px-0">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            navigation={{
              nextEl: '.swiper-custom-next',
              prevEl: '.swiper-custom-prev',
            }}
            breakpoints={{
              0: { slidesPerView: 1.05, spaceBetween: 16 }, // Smartwatch/Tiny phones
              480: { slidesPerView: 1.2, spaceBetween: 20 }, // Standard mobile
              768: { slidesPerView: 2.2, spaceBetween: 24 }, // Tablets
              1024: { slidesPerView: 3.2, spaceBetween: 32 }, // Laptops
              1440: { slidesPerView: 4.2, spaceBetween: 40 }, // 4K/Ultrawide
            }}
            className="!overflow-visible project-swiper pb-16 md:pb-20"
          >
            {PROJECT_DATA.map((project, index) => (
              <SwiperSlide key={index} className="h-full pt-4 md:pt-10">
                <AdvancedPremiumCard project={project} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================
   3. ADVANCED CARD COMPONENT
   ======================================================================== */
function AdvancedPremiumCard({ project, index }) {
  // Mouse tracking for subtle spotlight effect (only visible on desktop)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const isCompleted = project.progress >= 100;

  return (
    <motion.a 
      href={project.path}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
      onMouseMove={handleMouseMove}
      // Fluid height: shorter on mobile, taller on desktop
      className="group relative h-[420px] sm:h-[480px] lg:h-[550px] flex flex-col block transform-gpu"
    >
      {/* 1. Dynamic Hover Spotlight (Desktop only for performance) */}
      <motion.div
        className="pointer-events-none hidden md:block absolute -inset-px rounded-[2rem] lg:rounded-[2.5rem] opacity-0 transition duration-300 group-hover:opacity-100 z-20"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(21,145,179,0.15),
              transparent 80%
            )
          `,
        }}
      />

      {/* 2. Glassmorphic Chassis */}
      <div className="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-2xl rounded-[2rem] lg:rounded-[2.5rem] border border-white/10 shadow-2xl group-hover:border-[#1591b3]/40 group-hover:shadow-[0_20px_50px_-12px_rgba(21,145,179,0.3)] transition-all duration-500 ease-out md:group-hover:-translate-y-2" />
      
      {/* 3. Content Wrapper */}
      <div className="relative h-full p-3 md:p-4 flex flex-col z-10">
        
        {/* IMAGE AREA */}
        <div className="relative h-[50%] md:h-[55%] w-full rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden bg-slate-900 border border-white/5">
          <img 
            src={project.image} 
            alt={project.title} 
            loading="lazy"
            className="w-full h-full object-cover transform-gpu transition-transform duration-1000 ease-out group-hover:scale-110"
          />
          
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90" />
          <div className="absolute inset-0 bg-[#1591b3]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
          
          {/* Top Right Tag */}
          <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/10 backdrop-blur-md border border-white/10 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-cyan-100 shadow-lg">
            {project.category}
          </div>
        </div>

        {/* TEXT AREA */}
        <div className="flex-1 flex flex-col justify-between pt-4 md:pt-6 px-2 md:px-4 pb-1 md:pb-2">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3 leading-tight flex items-center justify-between group-hover:text-[#1591b3] transition-colors">
              <span className="truncate pr-2">{project.title}</span>
              <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 shrink-0 text-slate-500 group-hover:text-[#1591b3] transform md:group-hover:translate-x-1 md:group-hover:-translate-y-1 transition-all duration-300" />
            </h3>
            <p className="text-slate-400 text-xs md:text-sm font-light leading-relaxed line-clamp-2 md:line-clamp-3 group-hover:text-slate-300 transition-colors">
              {project.description}
            </p>
          </div>

          {/* PROGRESS REPORT AREA */}
          <div className="mt-4 md:mt-6 border-t border-white/10 pt-4 md:pt-5">
             <div className="flex justify-between items-center mb-2 md:mb-3">
                <div className="flex items-center gap-1.5 md:gap-2 text-[#1591b3]">
                   <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                   <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Impact Progress</span>
                </div>
                <span className="text-xs md:text-sm font-black text-white">{project.progress}%</span>
             </div>
             
             {/* Progress Bar Track */}
             <div className="h-1 md:h-1.5 w-full bg-slate-800 rounded-full overflow-hidden shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${project.progress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  className={`h-full rounded-full relative ${isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-[#1591b3] to-cyan-300'}`}
                >
                  {/* Glowing end dot */}
                  <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]`} />
                </motion.div>
             </div>
             
             <div className="mt-2.5 md:mt-3 flex justify-between items-center">
                <div className="flex items-center gap-1 md:gap-1.5">
                  <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${isCompleted ? 'bg-green-500' : 'bg-[#1591b3] animate-pulse'}`} />
                  <span className="text-[8px] md:text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                    {isCompleted ? 'Completed' : 'Active'}
                  </span>
                </div>
                <span className="text-[8px] md:text-[10px] font-bold text-slate-300 uppercase tracking-wider bg-white/5 px-2 py-1 rounded-md">
                  {project.impact_goal}
                </span>
             </div>
          </div>
        </div>

      </div>
    </motion.a>
  );
}