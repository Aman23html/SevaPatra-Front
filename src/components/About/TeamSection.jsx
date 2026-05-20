import React, { useState } from "react";
import { 
  motion, 
  useMotionValue, 
  useAnimationFrame,
  AnimatePresence 
} from "framer-motion";
import { 
  GraduationCap, Briefcase, ChevronUp 
} from "lucide-react";

import Sumit from "../../assets/Team/Sumit.webp";
import Nitish from "../../assets/Team/Nitish.webp";
import Ravi from "../../assets/Team/Ravi.webp";
import Dishank from "../../assets/Team/Dishank.webp";
import Harsh from "../../assets/Team/Harsh.webp";
import Preet from "../../assets/Team/Preet.webp";
import Rahul from "../../assets/Team/Rahul.webp";

/* ========================================================================
   1. TEAM DATA
   ======================================================================== */

const TEAM_MEMBERS = [
  { 
    name: "Ravi Shankar", 
    role: "Director", 
    education: ["IIT ISM Dhanbad", "B.Tech Mining, '17"], 
    work: ["Senior Research Analyst", "RocSearch"], 
    img: Ravi 
  },
  { 
    name: "Dishank Chauhan", 
    role: "Director", 
    education: ["ISM Dhanbad", "B.Tech Electrical, '17"], 
    work: ["Ex-Analyst, Capgemini", "Co-founder, Kreativemarketers"], 
    img: Dishank 
  },
  { 
    name: "Nitish Kumar", 
    role: "Director", 
    education: ["BIT Sindri", "B.Tech Electrical, '18"], 
    work: ["Software Developer", "TCS"], 
    img: Nitish 
  },
  { 
    name: "Preet Thobhani", 
    role: "Strategy Advisor", 
    education: ["IIT ISM Dhanbad", "B.Tech Mechanical, '18"], 
    work: ["Strategy Advisor", "Technical Consultant"], 
    img: Preet 
  },
  { 
    name: "Rahul Ranjan", 
    role: "Project Manager", 
    education: ["IIT Kharagpur", "Dual Mining Eng. '17-22"], 
    work: ["Project Manager", "Operations Lead"], 
    img: Rahul
  },
  { 
    name: "Harsh Kumar", 
    role: "Technical Asst.", 
    education: ["IIT ISM Dhanbad", "Mineral & Metallurgy, '19"], 
    work: ["Technical Assistant", "BeeHive"], 
    img: Harsh
  },
  { 
    name: "Sumit Ranjan", 
    role: "Admin Manager", 
    education: ["IIEST Shibpur", "B.Tech Civil, '15"], 
    work: ["Administrative Manager", "Ex-PAT, Cognizant"], 
    img: Sumit
  }
];

/* ========================================================================
   2. TEAM SECTION COMPONENT
   ======================================================================== */

export default function TeamSection() {
  return (
    <section className="relative min-h-[90svh] py-16 lg:py-0 lg:h-[800px] bg-slate-950 overflow-hidden flex flex-col justify-center perspective-1000 font-sans selection:bg-[#1591b3] selection:text-white">
      
      {/* Background Texture & Gradient */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[50%] lg:h-1/2 bg-gradient-to-t from-[#1591b3]/10 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="container mx-auto px-4 md:px-6 mb-8 lg:mb-12 relative z-10 text-center">
         <motion.h2 
           initial={{ opacity: 0, y: 20 }} 
           whileInView={{ opacity: 1, y: 0 }} 
           transition={{ duration: 0.6 }}
           className="text-[clamp(2.5rem,6vw,4rem)] font-black text-white mb-1 lg:mb-3 tracking-tight leading-[1.1]"
         >
           Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-teal-400">Leadership</span>
         </motion.h2>
         <motion.p 
           initial={{ opacity: 0 }} 
           whileInView={{ opacity: 1 }} 
           transition={{ delay: 0.2, duration: 0.6 }}
           className="text-slate-400 text-xs md:text-sm uppercase tracking-widest font-bold"
         >
           Alumni Network
         </motion.p>
      </div>

      {/* Responsive Switch */}
      <div className="w-full relative z-10">
         
         {/* Desktop View: 3D Cylinder */}
         <div className="hidden lg:block h-[500px]">
            <CylindricalCarousel />
         </div>
         
         {/* Mobile View: Horizontal Snap Scroll (Updated for new Interactive Cards) */}
         <div className="lg:hidden w-full overflow-x-auto pb-6 px-4 flex gap-4 snap-x snap-mandatory no-scrollbar h-[420px] items-center">
            {TEAM_MEMBERS.map((member, i) => (
               <div key={i} className="snap-center shrink-0 w-[75vw] max-w-[300px] h-[360px]">
                  <MobileInteractiveCard member={member} />
               </div>
            ))}
         </div>
      </div>

    </section>
  );
}

/* ========================================================================
   3. DESKTOP CAROUSEL (Unchanged)
   ======================================================================== */

function CylindricalCarousel() {
  const rotation = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const CARD_WIDTH = 260; 
  const COUNT = TEAM_MEMBERS.length;
  const RADIUS = (CARD_WIDTH / (2 * Math.tan(Math.PI / COUNT))) + 280; 

  useAnimationFrame((t, delta) => {
    if (!isHovered) {
      const current = rotation.get();
      rotation.set(current + (delta * 0.015)); 
    }
  });

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center overflow-visible perspective-[1500px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div 
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: "preserve-3d", rotateY: rotation }}
      >
        {TEAM_MEMBERS.map((member, i) => {
          const angle = i * (360 / COUNT);
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2"
              style={{
                width: `${CARD_WIDTH}px`,
                marginLeft: `-${CARD_WIDTH/2}px`, 
                marginTop: "-180px", 
                transformStyle: "preserve-3d",
                transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)`
              }}
            >
              <DesktopHoverCard member={member} />
            </div>
          );
        })}
      </motion.div>
      <div className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-[#1591b3]/20 blur-[100px] rounded-[100%] pointer-events-none transform rotate-x-90" />
    </div>
  );
}

function DesktopHoverCard({ member }) {
  return (
    <div className="w-full h-full lg:h-[360px] relative group rounded-[1.5rem] lg:rounded-[2rem] bg-slate-900 border border-white/10 backdrop-blur-md shadow-2xl transition-all duration-500 lg:hover:border-[#1591b3]/50 lg:hover:shadow-[0_0_60px_rgba(21,145,179,0.3)] lg:hover:scale-[1.03] lg:hover:z-50 cursor-pointer overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={member.img} 
          alt={member.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter lg:grayscale-[0.8] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/60 to-slate-950 z-10 opacity-100 lg:opacity-90 lg:group-hover:opacity-80 transition-opacity duration-500" />
      </div>
      <div className="absolute inset-0 p-4 lg:p-5 z-20 flex flex-col justify-end pointer-events-none">
        <div className="transform translate-y-[60%] lg:translate-y-[65%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] h-full flex flex-col justify-end">
           <div className="shrink-0 mb-3">
              <div className="inline-flex mb-1.5 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 lg:delay-75">
                <span className="px-2.5 py-1 rounded-full bg-[#1591b3] text-white text-[9px] font-bold uppercase tracking-widest shadow-lg">
                  {member.role}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-[#38bdf8] transition-colors drop-shadow-lg leading-tight">
                {member.name}
              </h3>
              <div className="w-8 md:w-12 h-1 bg-[#1591b3] rounded-full mt-2 group-hover:w-full transition-all duration-500" />
           </div>
           <div className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 lg:delay-100 text-slate-200">
             <ul className="space-y-2">
               {member.education.map((item, idx) => (
                 <li key={`edu-${idx}`} className="flex items-start gap-2 text-[11px] md:text-xs font-medium text-white/90">
                   <GraduationCap className="w-3.5 h-3.5 mt-0.5 text-[#38bdf8] shrink-0" />
                   <span className="leading-snug">{item}</span>
                 </li>
               ))}
               {member.work.map((item, idx) => (
                 <li key={`work-${idx}`} className="flex items-start gap-2 text-[11px] md:text-xs font-medium text-white/90">
                   <Briefcase className="w-3.5 h-3.5 mt-0.5 text-teal-400 shrink-0" />
                   <span className="leading-snug">{item}</span>
                 </li>
               ))}
             </ul>
           </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================
   4. NEW MOBILE INTERACTIVE CARD (Tap to expand)
   ======================================================================== */

function MobileInteractiveCard({ member }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      onClick={() => setIsExpanded(!isExpanded)}
      layout
      className="w-full h-full relative rounded-3xl bg-slate-900 border border-white/10 shadow-2xl overflow-hidden cursor-pointer"
    >
      {/* Background Image (Always visible, stays at top) */}
      <div className="absolute inset-0 z-0">
        <img 
          src={member.img} 
          alt={member.name} 
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient to ensure name readability when NOT expanded */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/90 z-10" />
      </div>

      {/* The Expandable "Glass Sheet" */}
      <motion.div 
        layout
        className="absolute bottom-0 inset-x-0 bg-[#0f172a]/85 backdrop-blur-xl border-t border-white/10 z-20 flex flex-col justify-end"
        initial={{ height: "auto" }}
        animate={{ height: isExpanded ? "100%" : "auto" }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
         
         {/* Tap Indicator / Chevron */}
         <div className="w-full flex justify-center pt-2 pb-1 opacity-50">
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
               <ChevronUp className="w-5 h-5 text-white" />
            </motion.div>
         </div>

         {/* Header Info (Always Visible inside the sheet) */}
         <motion.div layout className="px-5 pb-5 shrink-0">
            <div className="inline-flex mb-1.5">
              <span className="px-2.5 py-1 rounded-full bg-[#1591b3] text-white text-[9px] font-bold uppercase tracking-widest shadow-lg">
                {member.role}
              </span>
            </div>
            <h3 className="text-2xl font-black text-white drop-shadow-lg leading-tight">
              {member.name}
            </h3>
         </motion.div>

         {/* Expanded Details (Fades in when tapped) */}
         <AnimatePresence>
           {isExpanded && (
             <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: "auto" }}
               exit={{ opacity: 0, height: 0 }}
               transition={{ duration: 0.2 }}
               className="px-5 pb-6 text-slate-200 overflow-y-auto no-scrollbar"
             >
               <div className="w-full h-px bg-white/10 mb-4" />
               <ul className="space-y-3">
                 {member.education.map((item, idx) => (
                   <li key={`m-edu-${idx}`} className="flex items-start gap-3 text-xs font-medium text-white/90">
                     <div className="p-1.5 bg-[#1591b3]/20 rounded border border-[#1591b3]/30 shrink-0">
                       <GraduationCap className="w-3.5 h-3.5 text-[#38bdf8]" />
                     </div>
                     <span className="leading-relaxed mt-0.5">{item}</span>
                   </li>
                 ))}
                 {member.work.map((item, idx) => (
                   <li key={`m-work-${idx}`} className="flex items-start gap-3 text-xs font-medium text-white/90 mt-4">
                     <div className="p-1.5 bg-[#1591b3]/20 rounded border border-[#1591b3]/30 shrink-0">
                       <Briefcase className="w-3.5 h-3.5 text-teal-400" />
                     </div>
                     <span className="leading-relaxed mt-0.5">{item}</span>
                   </li>
                 ))}
               </ul>
             </motion.div>
           )}
         </AnimatePresence>
      </motion.div>

    </motion.div>
  );
}