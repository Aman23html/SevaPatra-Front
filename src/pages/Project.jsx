import React from "react";
import { 
  motion, 
  useMotionTemplate, 
  useMotionValue 
} from "framer-motion";
import { 
  Briefcase, BookOpen, Heart, Waves, Leaf, Flower2, 
  ArrowRight, Layers, ArrowUpRight, Activity 
} from "lucide-react";

// --- LOCAL ASSET IMPORTS ---
import YDeadd1 from "../assets/YouthEmpowerment/Deadd/YDeadd1.webp";
import Tbel4 from "../assets/Trible/Beltand/Tbel4.webp";
import Fd1 from "../assets/FoodCloth/Fooddist/Fd1.webp";
import env4 from "../assets/Environment/env4.webp";
import nd1 from "../assets/Natdisast/nd1.webp";
// Fallbacks for categories without specific local imports in the prompt

const WOMEN_IMG = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop";

/* ========================================================================
   1. DATA & CONFIGURATION
   ======================================================================== */

const PROJECTS = [
  {
    id: "youth",
    title: "Youth Empowerment",
    category: "Livelihood",
    description: "Transforming the youth of coal belts into skilled professionals through vocational training and career workshops.",
    icon: Briefcase,
    color: "from-cyan-500 to-blue-600",
    shadow: "shadow-cyan-500/30",
    text: "text-cyan-400",
    bg: "bg-cyan-500",
    image: YDeadd1,
    path: "/projects/youth-empowerment"
  },
  {
    id: "tribal",
    title: "Tribal Education",
    category: "Education",
    description: "Holistic schooling, nutrition, and healthcare for children in remote tribal villages like Birgaon and Ledhodih.",
    icon: BookOpen,
    color: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-500/30",
    text: "text-emerald-400",
    bg: "bg-emerald-500",
    image: Tbel4,
    path: "/projects/tribal-education"
  },
  {
    id: "food",
    title: "Food & Medicine",
    category: "Relief",
    description: "Providing dignity through daily meals, clothing drives, and medical camps for the homeless and underprivileged.",
    icon: Heart,
    color: "from-orange-500 to-rose-600",
    shadow: "shadow-orange-500/30",
    text: "text-orange-400",
    bg: "bg-orange-500",
    image: Fd1,
    path: "/projects/free-food-medical"
  },
  {
    id: "disaster",
    title: "Disaster Relief",
    category: "Emergency",
    description: "Rapid response units for flood and crisis victims, providing immediate shelter, food, and long-term rehabilitation.",
    icon: Waves,
    color: "from-rose-500 to-red-600",
    shadow: "shadow-rose-500/30",
    text: "text-rose-400",
    bg: "bg-rose-500",
    image: nd1,
    path: "/projects/disaster-relief"
  },
  {
    id: "environment",
    title: "Eco Protection",
    category: "Sustainability",
    description: "Restoring green cover through mass plantation drives and promoting zero-waste living in urban areas.",
    icon: Leaf,
    color: "from-lime-500 to-green-600",
    shadow: "shadow-lime-500/30",
    text: "text-lime-400",
    bg: "bg-lime-500",
    image: env4,
    path: "/projects/environment"
  },
  {
    id: "women",
    title: "Women Power",
    category: "Social Justice",
    description: "Fostering financial independence and leadership among women through skill development and legal awareness.",
    icon: Flower2,
    color: "from-fuchsia-500 to-purple-600",
    shadow: "shadow-fuchsia-500/30",
    text: "text-fuchsia-400",
    bg: "bg-fuchsia-500",
    image: WOMEN_IMG,
    path: "/projects/women-empowerment"
  }
];

/* ========================================================================
   2. MAIN COMPONENT
   ======================================================================== */

export default function ProjectsHub() {
  return (
    <section className="relative min-h-screen py-16 md:py-24 lg:py-32 bg-[#02040a] font-sans text-slate-200 selection:bg-[#1591b3] selection:text-white overflow-hidden">
      
      {/* --- AMBIENT BACKGROUND FX --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 mix-blend-overlay" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100vw] md:w-[80vw] h-[40vh] md:h-[50vh] bg-[#1591b3]/15 blur-[100px] md:blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 right-0 w-[50vw] h-[50vh] bg-indigo-900/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(2.5rem,8vw,4.5rem)] font-black text-white tracking-tight leading-[1.05] mb-4 md:mb-6"
          >
            Our Mission <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-cyan-300">
              In Action.
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[clamp(0.875rem,4vw,1.125rem)] text-slate-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Explore the diverse initiatives where Seva Patra is making a tangible difference. 
            Six pillars of change, one unified vision.
          </motion.p>
        </div>

        {/* --- PROJECT GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} data={project} index={index} />
          ))}
        </div>

        {/* --- BOTTOM CTA --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 text-center"
        >
          <button className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-950 font-bold rounded-full overflow-hidden shadow-xl shadow-white/5 transition-all hover:-translate-y-1 active:scale-95 text-sm md:text-base">
            <span className="relative z-10 flex items-center gap-2">
              View Impact Reports <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-slate-200 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

/* ========================================================================
   3. ADVANCED 3D PROJECT CARD COMPONENT
   ======================================================================== */

function ProjectCard({ data, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Mouse tracking for spotlight effect (Visible mostly on desktop)
  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    x.set(clientX - left);
    y.set(clientY - top);
  }

  return (
    <motion.a 
      href={data.path}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      className={`group relative h-[380px] sm:h-[420px] lg:h-[480px] w-full rounded-[1.5rem] md:rounded-[2rem] bg-slate-900 border border-white/10 overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer ${data.shadow} block`}
    >
      
      {/* 1. DYNAMIC SPOTLIGHT OVERLAY */}
      <motion.div
        className="pointer-events-none hidden md:block absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100 z-30"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              500px circle at ${x}px ${y}px,
              rgba(255,255,255,0.15),
              transparent 80%
            )
          `,
        }}
      />

      {/* 2. FULL BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <img 
          src={data.image} 
          alt={data.title} 
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 grayscale-[0.4] group-hover:grayscale-0"
        />
        
        {/* Gradients to ensure text is always readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#02040a]/40 via-transparent to-[#02040a]/90 z-10 opacity-90" />
        <div className={`absolute inset-0 bg-gradient-to-br ${data.color} mix-blend-multiply opacity-0 group-hover:opacity-60 transition-opacity duration-500 z-10`} />
      </div>

      {/* 3. TOP CATEGORY BADGE */}
      <div className="absolute top-4 right-4 md:top-5 md:right-5 z-20">
        <div className="px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
          {data.category}
        </div>
      </div>

      {/* 4. CONTENT BODY (Sliding Glass Sheet) */}
      <div className="relative z-20 mt-auto p-4 md:p-6 w-full transform translate-y-4 md:translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
        
        <div className="bg-[#0f172a]/70 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-[1.5rem] p-5 shadow-2xl group-hover:border-white/20 transition-colors duration-500">
           
           {/* Header: Icon & Title */}
           <div className="flex items-center gap-3 md:gap-4 mb-3">
             <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/10 border border-white/10 flex shrink-0 items-center justify-center transition-transform duration-500 group-hover:scale-110 shadow-inner group-hover:bg-gradient-to-br ${data.color}`}>
               <data.icon className={`w-5 h-5 md:w-6 md:h-6 text-white`} />
             </div>
             <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
               {data.title}
             </h3>
           </div>

           {/* Description (Fades in on hover on desktop, always visible on mobile) */}
           <div className="h-[60px] md:h-auto overflow-hidden md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 ease-out md:max-h-0 md:group-hover:max-h-[100px]">
             <p className="text-slate-300 text-xs md:text-sm leading-relaxed line-clamp-3 md:line-clamp-none">
               {data.description}
             </p>
           </div>

           {/* Footer: Live Pulse & Action */}
           <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-4 md:mt-5">
             <div className="flex items-center gap-2">
               <Activity className={`w-3.5 h-3.5 ${data.text} animate-pulse`} />
               <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-widest ${data.text}`}>Active Project</span>
             </div>

             <div className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white transition-all duration-500 bg-gradient-to-br group-hover:${data.color} shadow-lg group-hover:border-transparent`}>
               <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
             </div>
           </div>

        </div>
      </div>

    </motion.a>
  );
}