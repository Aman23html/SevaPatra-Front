import { motion } from "framer-motion";
import logo from "../assets/sevalogo.svg";

export default function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group flex items-center gap-3 sm:gap-4 select-none cursor-pointer  "
    >
      {/* --- LOGO ICON --- */}
      <motion.div
        initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
        className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 relative"
      >
        {/* Subtle glow behind the logo on hover */}
        <div className="absolute inset-0 bg-[#1591b3]/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <img 
          src={logo} 
          alt="Seva Patra Foundation Logo" 
          className="w-full h-full object-contain relative z-10 group-hover:scale-105 transition-transform duration-300 " 
        />
      </motion.div>

      {/* --- TEXT SECTION --- */}
      <div className="flex flex-col justify-center">
        
        {/* Main Title (SEVA) */}
        <motion.h1
          initial={{ letterSpacing: "0.5em", opacity: 0, filter: "blur(4px)" }}
          animate={{ letterSpacing: "0.05em", opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700 leading-none tracking-tight"
          // NOTE: If using a dark navbar, change the colors above to: "from-white to-slate-300"
        >
          SEVA
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-[10px] sm:text-xs font-extrabold text-[#1591b3] uppercase tracking-[0.2em] leading-tight mt-0.5"
        >
          Patra Foundation
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-[9px] sm:text-[10px] italic text-slate-500 font-medium mt-0.5"
        >
          Serving with compassion
        </motion.p>
        
      </div>
    </motion.div>
  );
}