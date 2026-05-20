import React, { useState, useRef } from "react";
import { 
  motion, 
  useMotionValue, 
  useTransform, 
  useSpring,
  AnimatePresence,
  useScroll
} from "framer-motion";
import { 
  Mail, Phone, MapPin, Send, CheckCircle2, 
  Loader2, ArrowRight, HeartHandshake, 
  Twitter, Linkedin, Instagram, Facebook
} from "lucide-react";

/* ========================================================================
   1. MAIN PAGE COMPONENT
   ======================================================================== */

export default function ContactUsSeva() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax Transforms
  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yHeader = useTransform(scrollYProgress, [0, 0.5], ["0%", "-50%"]);
  const opacityHeader = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const yForm = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section ref={containerRef} className="relative min-h-screen bg-slate-950 overflow-hidden font-sans selection:bg-[#1591b3] selection:text-white">
      
      {/* --- PARALLAX BACKGROUND FX --- */}
      <motion.div style={{ y: yBackground }} className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
         
         {/* Soft Blue Glow (Trust) */}
         <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-[#1591b3]/15 blur-[80px] md:blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
         
         {/* Warm Amber Glow (Compassion) */}
         <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-amber-500/10 blur-[80px] md:blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
         
         {/* Snowfall effect! */}
         <Snowfall count={25} />
         
         {/* Floating Particles (Simulated) */}
         {[...Array(5)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1.5 h-1.5 md:w-2 md:h-2 bg-white/20 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
         ))}
      </motion.div>
      

      <div className="container mx-auto px-4 sm:px-6 pt-16 md:pt-24 pb-16 md:pb-20 relative z-10 max-w-7xl">
        
        {/* --- HEADER (Scrolls away faster) --- */}
        <motion.div 
          style={{ y: yHeader, opacity: opacityHeader }} 
          className="max-w-3xl mb-10 md:mb-16 relative z-20 text-center lg:text-left mx-auto lg:mx-0"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(2.5rem,8vw,4.5rem)] font-black text-white leading-[1.05] tracking-tight"
          >
            Helping Each Other <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] via-teal-400 to-amber-300">
              Makes the World Better.
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 md:mt-6 text-[clamp(0.875rem,4vw,1.125rem)] text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0"
          >
            Seva Patra Foundation is dedicated to serving the community. Whether you want to volunteer, donate, or partner with us to empower children and women, we are here to listen.
          </motion.p>
        </motion.div>

        {/* --- MAIN GRID --- */}
        <div className="grid lg:grid-cols-12 gap-8 md:gap-10 items-start">
          
          {/* LEFT: THE FORM (Parallax Movement on Desktop) */}
          <motion.div style={{ y: yForm }} className="lg:col-span-7 relative z-30 order-2 lg:order-1">
             <GlassForm />
          </motion.div>

          {/* RIGHT: INFO DECK (Standard Scroll) */}
          <div className="lg:col-span-5 flex flex-col gap-4 md:gap-6 relative z-30 order-1 lg:order-2">
             <InfoDeck />
          </div>

        </div>
      </div>
    </section>
  );
}

/* ========================================================================
   2. GLASS FORM COMPONENT (Integrated with Google Sheets)
   ======================================================================== */

function GlassForm() {
  const [formState, setFormState] = useState("idle"); 

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState("loading");

    // Replace with your actual Google Script Web App URL
    const url = "https://script.google.com/macros/s/AKfycbxce8g0SLTOKlrfTslQhbnHOUB81gZpZUlUPMY-ykACQcqwZH4CL2dwpMBzhugs8BL4xQ/exec";

    const formData = new URLSearchParams({
      FirstName: e.target.firstname.value,
      LastName: e.target.lastname.value,
      Email: e.target.email.value,
      Phone: e.target.phone.value,
      Message: e.target.message.value
    });

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData
    })
    .then(res => res.text())
    .then(data => {
      setFormState("success");
      e.target.reset(); // Clear the form
      // Reset back to idle state after 3 seconds
      setTimeout(() => setFormState("idle"), 3000);
    })
    .catch(error => {
      console.error(error);
      alert("Failed to send message. Please try again later.");
      setFormState("idle");
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative p-[1px] md:p-1 rounded-[1.5rem] md:rounded-[2.5rem] bg-gradient-to-b from-white/10 to-transparent w-full"
    >
      {/* Form Container */}
      <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-[1.4rem] md:rounded-[2.4rem] p-5 sm:p-8 md:p-10 shadow-2xl overflow-hidden w-full">
        
        {/* Glow Effect */}
        <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-[#1591b3]/10 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 mb-6 md:mb-8 text-center sm:text-left">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5 md:mb-2">Write to us</h3>
          <p className="text-slate-400 text-xs md:text-sm">Together, we can create a positive impact.</p>
        </div>

        {/* Wired Form */}
        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 relative z-10 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <PremiumInput label="First Name" name="firstname" placeholder="Amit" />
            <PremiumInput label="Last Name" name="lastname" placeholder="Sharma" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <PremiumInput label="Email Address" name="email" type="email" placeholder="you@example.com" />
            <PremiumInput label="Phone Number" name="phone" type="tel" placeholder="+91 90000 00000" />
          </div>
          <PremiumInput label="How can we help?" name="message" type="textarea" placeholder="Tell us about your interest in Seva..." />

          {/* Submit Button */}
          <div className="pt-2 md:pt-4">
            <button 
              type="submit"
              disabled={formState !== "idle"}
              className="group relative w-full h-12 md:h-14 bg-white text-slate-950 rounded-xl font-bold text-sm md:text-lg overflow-hidden transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-80 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#1591b3] to-teal-400 opacity-0 group-hover:opacity-10 transition-opacity" />
              
              <div className="flex items-center justify-center gap-2 h-full">
                <AnimatePresence mode="wait">
                  {formState === "idle" && (
                    <motion.div 
                      key="idle"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  )}
                  {formState === "loading" && (
                    <motion.div 
                      key="loading"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                    >
                      <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin text-slate-900" />
                    </motion.div>
                  )}
                  {formState === "success" && (
                    <motion.div 
                      key="success"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      className="flex items-center gap-2 text-teal-700"
                    >
                      <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />
                      <span>Received with Thanks</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

// Added 'name' attribute handling to PremiumInput
function PremiumInput({ label, type = "text", placeholder, name }) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative group w-full">
      <motion.label 
        animate={{ color: focused ? "#38bdf8" : "#94a3b8" }}
        className="block text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1.5 md:mb-2 transition-colors pl-1"
      >
        {label}
      </motion.label>
      
      <div className="relative w-full">
        {type === "textarea" ? (
          <textarea 
            name={name}
            placeholder={placeholder}
            rows="3"
            required
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base text-white placeholder-slate-500 focus:outline-none focus:border-[#1591b3] focus:ring-1 focus:ring-[#1591b3]/50 transition-all resize-none shadow-sm"
          />
        ) : (
          <input 
            type={type} 
            name={name}
            placeholder={placeholder}
            required
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base text-white placeholder-slate-500 focus:outline-none focus:border-[#1591b3] focus:ring-1 focus:ring-[#1591b3]/50 transition-all shadow-sm"
          />
        )}
        
        {/* Bottom Glow Line */}
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: focused ? "100%" : "0%" }}
          className="absolute bottom-0 left-0 h-[1px] bg-[#1591b3] shadow-[0_0_10px_#1591b3]"
        />
      </div>
    </div>
  );
}

/* ========================================================================
   3. INFO DECK COMPONENT (Bento Grid - Seva Theme)
   ======================================================================== */

const SOCIALS = [
  { Icon: Linkedin, href: "https://www.linkedin.com/company/seva-patra/" },
  { Icon: Instagram, href: "https://www.instagram.com/seva_patra/" },
  { Icon: Facebook, href: "https://www.facebook.com/people/Seva-Patra-Foundation/100091249081382/" },
  { Icon: Twitter, href: "#" } 
];

function InfoDeck() {
  return (
    <>
      {/* 1. MAP CARD (Community Hub) */}
      <TiltCard className="min-h-[160px] md:h-64 bg-slate-900 border border-white/10 relative hover:border-amber-400 overflow-hidden group py-6 md:py-8">
         <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
            {/* Soft Ripples (Impact) */}
            {[1, 2, 3].map((i) => (
               <motion.div 
                 key={i}
                 animate={{ scale: [0.5, 1, 2], opacity: [0.7, 0] }}
                 transition={{ duration: 3, repeat: Infinity, delay: i * 1 }}
                 className="absolute border border-amber-400 rounded-full w-16 h-16 md:w-24 md:h-24"
               />
            ))}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px] md:bg-[size:24px_24px]" />
         </div>

         <div className="relative z-10 h-full flex flex-col justify-between p-4 md:p-6">
            <div className="flex justify-between items-start mb-4 md:mb-0">
               <div className="p-2 md:p-3 bg-white/5 backdrop-blur-md rounded-lg md:rounded-xl border border-white/10 shrink-0">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
               </div>
               <div className="px-2 py-1 md:px-3 md:py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-[8px] md:text-[10px] font-bold uppercase animate-pulse shrink-0">
                 Headquarters
               </div>
            </div>
            
            {/* --- UPDATED FULL ADDRESS --- */}
            <div>
               <p className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1 md:mb-1.5">Serving From</p>
               <p className="text-sm md:text-base font-bold text-white leading-snug">
                 Shammi Anand, Behind Mangaldeep Apartment, Dhruv Singh Colony
               </p>
               <p className="text-slate-400 text-[10px] md:text-xs mt-1">Rahargora, Dhiaya, Dhanbad - 826004</p>
            </div>
         </div>
      </TiltCard>

      {/* 2. CONTACT DETAILS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 w-full">
         <TiltCard className="p-4 md:p-6 bg-slate-900 border border-white/10 flex flex-row sm:flex-col items-center sm:items-start justify-start sm:justify-between h-auto min-h-[90px] md:h-40 group hover:border-[#1591b3]/50 hover:bg-[#1591b3]/5 transition-colors gap-3 sm:gap-0">
            <div className="w-10 h-10 shrink-0 rounded-full bg-white/5 flex items-center justify-center text-[#1591b3] group-hover:scale-110 transition-transform">
               <Mail className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <div className="flex-1 min-w-0">
               <p className="text-slate-500 text-[9px] md:text-[10px] font-bold uppercase tracking-wider mb-0.5 md:mb-1">Support Email</p>
               <a href="mailto:account@sevapatra.org" className="text-sm sm:text-xs md:text-sm lg:text-base font-bold text-white hover:text-[#1591b3] transition-colors break-all leading-tight">
                 account@sevapatra.org
               </a>
            </div>
         </TiltCard>

         <TiltCard className="p-4 md:p-6 bg-slate-900 border border-white/10 flex flex-row sm:flex-col items-center sm:items-start justify-start sm:justify-between h-auto min-h-[90px] md:h-40 group hover:border-amber-500/50 hover:bg-amber-500/5 transition-colors gap-3 sm:gap-0">
            <div className="w-10 h-10 shrink-0 rounded-full bg-white/5 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
               <Phone className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <div className="flex-1 min-w-0">
               <p className="text-slate-500 text-[9px] md:text-[10px] font-bold uppercase tracking-wider mb-0.5 md:mb-1">Helpline</p>
               <a href="tel:+919102971230" className="text-sm sm:text-xs md:text-sm lg:text-base font-bold text-white hover:text-amber-400 transition-colors leading-tight">
                 +91 91029 71230
               </a>
            </div>
         </TiltCard>
      </div>

      {/* 3. SOCIALS ROW (Updated with working links) */}
      <TiltCard className="p-4 md:p-6 bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between group gap-4 sm:gap-0 text-center sm:text-left">
         <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
               <HeartHandshake className="w-5 h-5 md:w-6 md:h-6 text-rose-500" />
            </div>
            <div>
               <p className="text-slate-900 font-bold text-base md:text-lg leading-tight">Community</p>
               <p className="text-slate-500 text-[10px] md:text-xs">Join our family</p>
            </div>
         </div>
         <div className="flex gap-2">
            {SOCIALS.map((social, i) => (
               <a 
                 key={i} 
                 href={social.href} 
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#1591b3] hover:text-white transition-all hover:-translate-y-1 shrink-0"
               >
                 <social.Icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
               </a>
            ))}
         </div>
      </TiltCard>
    </>
  );
}

/* ========================================================================
   4. UTILS: 3D TILT CARD WRAPPER & SNOWFALL
   ======================================================================== */

function TiltCard({ children, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), { damping: 15 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), { damping: 15 });

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`rounded-[1.25rem] md:rounded-[2rem] shadow-xl w-full ${className}`}
    >
      <div style={{ transform: "translateZ(20px)" }} className="w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}

function Snowfall({ count = 40 }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(count)].map((_, i) => {
        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * -20;

        return (
          <motion.span
            key={`snow-${i}`}
            initial={{
              y: "-10%",
              x: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.2,
            }}
            animate={{
              y: "110%",
              x: [
                `${Math.random() * 100}%`,
                `${Math.random() * 100}%`,
              ],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              width: size,
              height: size,
            }}
            className="absolute bg-white rounded-full blur-[0.5px]"
          />
        );
      })}
    </div>
  );
}