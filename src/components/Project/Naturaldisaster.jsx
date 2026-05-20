import React, { useRef, useState, useEffect } from "react";
import { 
  motion, 
  useScroll, 
  useTransform, 
  useInView,
  AnimatePresence 
} from "framer-motion";
import { Link } from "react-router-dom";
import { 
  AlertTriangle, HeartPulse, Home, Package, 
  Waves, ArrowRight, MapPin, CheckCircle2, 
  ChevronDown, Quote, X, TrendingUp, Target, 
  Map, Camera, Layers, HandHeart, ShieldAlert,
  Umbrella, Stethoscope, Sparkles
} from "lucide-react";

// --- IMAGE IMPORTS ---
import nd1 from "../../assets/Natdisast/nd1.webp";
import nd2 from "../../assets/Natdisast/nd2.webp";
import nd3 from "../../assets/Natdisast/nd3.webp";
import nd4 from "../../assets/Natdisast/nd4.webp";
import nd5 from "../../assets/Natdisast/nd5.webp";
import nd6 from "../../assets/Natdisast/nd6.webp";

/* ========================================================================
   1. DATA & CONTENT
   ======================================================================== */

const HERO_IMAGES = [
  nd1,
  nd3,
  nd5,
  nd6
];

const PROGRAMS = [
  {
    id: 1,
    title: "Sikkim Flood Response",
    subtitle: "Recent Operation",
    icon: Waves,
    description: "During the recent floods in Sikkim, we swiftly mobilized our resources to assist the affected population, distributing food, groceries, and warm clothes.",
    stats: ["Food & Groceries", "Warm Clothes", "Medical Aid"],
    gallery: [
      nd1,
      nd2,
      nd3,
      nd4
    ],
    impactData: {
      fullDescription: "During the recent floods in Sikkim, we swiftly mobilized our resources to assist the affected population. Our relief efforts included the distribution of food, groceries, and warm clothes to those who lost their homes and belongings. Additionally, we provided medical assistance to ensure the health and safety of the flood victims. Through our dedicated team and generous supporters, we were able to bring hope and relief to many families during this challenging time.",
      story: "When the Teesta river surged, entire villages were cut off. Our volunteers trekked carrying 20kg relief packs to reach grandmother Pema, who had lost her home but found hope in our warm clothes and ration kits.",
      achievements: [
        { label: "Families Aided", val: "500+" },
        { label: "Kits Distributed", val: "1,200" },
        { label: "Medical Camps", val: "05" }
      ],
      locations: ["North Sikkim", "Teesta Basin"],
      nextGoal: "Rebuilding 20 eco-friendly homes for displaced families."
    }
  },
  {
    id: 2,
    title: "Immediate Aid & Safety",
    subtitle: "Rapid Response Unit",
    icon: ShieldAlert,
    description: "Our disaster relief programs are designed to offer immediate and essential support to those in need, ensuring their safety and well-being during times of crisis.",
    stats: ["48hr Response", "Essential Supplies"],
    gallery: [
      nd4,
      nd6,
      nd1,
      nd5
    ],
    impactData: {
      fullDescription: "The Seva Patra Foundation is dedicated to providing timely and effective assistance to communities affected by natural disasters. Our specialized disaster relief programs are designed to offer immediate and essential support to those in need, ensuring their safety and well-being during times of crisis. We rapidly deploy 'First Responder' teams to provide not just food and water, but order and calm, setting up triage tents and community kitchens immediately.",
      story: "Chaos reigns after a disaster. Our rapid deployment during the regional landslides ensured that over 300 stranded passengers received safe drinking water and hot meals within 12 hours.",
      achievements: [
        { label: "Response Time", val: "<24 Hrs" },
        { label: "Meals/Day", val: "2,000+" },
        { label: "Hygiene Kits", val: "5,000+" }
      ],
      locations: ["Flood Zones", "Drought Areas"],
      nextGoal: "Creating a dedicated stockpile warehouse for rapid deployment."
    }
  },
  {
    id: 3,
    title: "Long-term Recovery",
    subtitle: "Rebuilding Resilience",
    icon: Home,
    description: "Our commitment extends beyond immediate aid, as we focus on long-term recovery and rebuilding efforts to help communities regain stability and resilience.",
    stats: ["Home Reconstruction", "Livelihood Support"],
    gallery: [
      nd6,
      nd2,
      nd3,
      nd5
    ],
    impactData: {
      fullDescription: "Our commitment to disaster relief extends far beyond immediate aid. We understand that once the cameras leave, the real struggle begins. Therefore, we focus heavily on long-term recovery and rebuilding efforts to help communities regain stability and resilience. This includes reconstructing damaged homes, restoring destroyed school buildings, and providing micro-grants to small business owners who lost their livelihoods to the disaster.",
      story: "After the waters recede, the real struggle begins. We helped Ramesh re-open his small shop and rebuilt the village school, ensuring life returns to normal.",
      achievements: [
        { label: "Homes Repaired", val: "150+" },
        { label: "Jobs Restored", val: "80%" },
        { label: "Schools Rebuilt", val: "03" }
      ],
      locations: ["Post-Disaster Zones"],
      nextGoal: "Implementing flood-resistant housing designs in vulnerable villages."
    }
  }
];

/* ========================================================================
   2. MAIN COMPONENT
   ======================================================================== */

export default function DisasterRelief() {
  return (
    <div className="relative bg-slate-950 font-sans text-slate-200 selection:bg-rose-500 selection:text-white overflow-x-hidden">
      
      {/* Background Atmosphere (Red/Amber for Urgency/Hope) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-rose-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vh] bg-amber-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <HeroSection />
      <VisionSection />

      {/* PROGRAMS (Using the Advanced Bento Grid) */}
      <div className="relative py-16 md:py-24 space-y-24 md:space-y-40">
        {PROGRAMS.map((program, index) => (
          <ProgramStorySection key={program.id} program={program} index={index} />
        ))}
      </div>

      <ImpactStats />
      <TimelineProtocol />
      <CTASection />

    </div>
  );
}

/* ========================================================================
   SUB-COMPONENTS
   ======================================================================== */

// --- 1. HERO CAROUSEL ---
function HeroSection() {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.img 
          key={currentImg}
          src={HERO_IMAGES[currentImg]}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.5, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950 z-10" />

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rose-500/30 bg-rose-900/20 text-rose-400 font-bold tracking-widest text-xs mb-4 backdrop-blur-md"
        >
          <AlertTriangle className="w-4 h-4 text-amber-500" /> EMERGENCY RESPONSE UNIT
        </motion.div>
        
        {/* ADDED: Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.6 }} 
          className="text-rose-400 font-bold tracking-widest uppercase text-sm md:text-base mb-2"
        >
          Natural Disaster Relief Programs
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold text-white leading-tight mb-8 drop-shadow-xl"
        >
          Hope in the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">Aftermath.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-lg md:text-2xl text-stone-300 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-md"
        >
          Swift mobilization. Essential support. Long-term rebuilding. <br className="hidden md:block"/>
          We stand between disaster and despair.
        </motion.p>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Our Relief Efforts</span>
        <ArrowRight className="w-5 h-5 rotate-90" />
      </motion.div>
    </section>
  );
}

// --- 2. VISION STATEMENT ---
function VisionSection() {
  return (
    <section className="container mx-auto px-6 py-24 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
            Rapid Action, <span className="text-rose-500">Resilient</span> Future.
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            The Seva Patra Foundation is dedicated to providing timely and effective assistance to communities affected by natural disasters. Our disaster relief programs are designed to offer immediate and essential support to those in need, ensuring their safety and well-being during times of crisis.
          </p>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Our commitment to disaster relief extends beyond immediate aid, as we also focus on long-term recovery and rebuilding efforts to help communities regain stability and resilience.
          </p>
          
          <div className="flex flex-wrap gap-4">
            {[
              "Immediate Aid", 
              "Medical Assistance", 
              "Rebuilding Lives"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 bg-rose-900/10 border border-rose-500/30 rounded-full text-rose-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" /> {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-rose-600 rounded-[2rem] rotate-3 opacity-10 blur-lg" />
          <img 
            src={nd3} 
            alt="Relief Camp" 
            className="relative rounded-[2rem] shadow-2xl border border-white/10 w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}

// --- 3. STORYBOOK SECTION (With Bento Grid & Modal) ---
function ProgramStorySection({ program, index }) {
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -80]);
  
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section ref={ref} className="container mx-auto px-6 relative z-20">
        <div className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
          
          {/* TEXT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 space-y-6 lg:space-y-8 relative z-20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-gradient-to-br from-rose-600 to-amber-700 flex items-center justify-center text-white shadow-lg shrink-0">
                <program.icon className="w-6 h-6 lg:w-7 lg:h-7" />
              </div>
              <span className="text-rose-500 font-bold tracking-widest uppercase text-xs lg:text-sm">{program.subtitle}</span>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-4 lg:mb-6">{program.title}</h2>
              <p className="text-slate-300 text-base lg:text-lg leading-relaxed">{program.description}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {program.stats.map((stat, i) => (
                <div key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-amber-200 text-xs lg:text-sm font-bold">
                  {stat}
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button 
                onClick={() => setShowModal(true)}
                className="relative z-30 group flex items-center gap-3 text-white font-bold text-xs lg:text-sm tracking-widest uppercase hover:gap-5 transition-all cursor-pointer"
              >
                <span className="border-b-2 border-rose-500 pb-1">See Full Impact</span> 
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-rose-500" />
              </button>
            </div>
          </motion.div>

          {/* --- BENTO GRID LAYOUT --- */}
          <div className="flex-1 w-full h-[400px] lg:h-[600px] relative hidden md:grid grid-cols-2 grid-rows-2 gap-3 lg:gap-4 z-10">
            
            {/* Main Image (Large) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="row-span-2 relative rounded-2xl lg:rounded-[2.5rem] overflow-hidden group cursor-pointer border border-white/10 shadow-2xl"
            >
              <img src={program.gallery[0]} alt="Activity" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 flex items-center gap-2">
                 <div className="p-2 bg-rose-600 rounded-full text-white"><Camera className="w-4 h-4" /></div>
                 <span className="text-white text-[10px] lg:text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">Ground Zero</span>
              </div>
            </motion.div>

            {/* Top Right Image */}
            <motion.div 
              style={{ y: yParallax }}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl lg:rounded-[2rem] overflow-hidden group border border-white/10 shadow-xl"
            >
              <img src={program.gallery[1]} alt="Detail" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-rose-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>

            {/* Bottom Right Split */}
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
               <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }} className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group">
                  <img src={program.gallery[2]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Support" />
               </motion.div>
               <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }} className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group">
                  <img src={program.gallery[3] || program.gallery[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Hope" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                     <Layers className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
               </motion.div>
            </div>

          </div>

          {/* Mobile Carousel Fallback */}
          <div className="w-full md:hidden flex overflow-x-auto gap-4 pb-4 snap-x no-scrollbar mt-6">
             {program.gallery.map((img, i) => (
               <img key={i} src={img} className="w-[80vw] h-56 object-cover rounded-2xl snap-center shrink-0 border border-white/10 shadow-lg" alt="Program" />
             ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showModal && <ImpactModal program={program} onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </>
  );
}

/* ========================================================================
   MODAL COMPONENT
   ======================================================================== */

function ImpactModal({ program, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl" 
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 50, scale: 0.95 }} 
        animate={{ y: 0, scale: 1 }} 
        exit={{ y: 50, scale: 0.95 }} 
        onClick={(e) => e.stopPropagation()} 
        className="bg-slate-900 border border-white/10 rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative no-scrollbar shadow-2xl"
      >
        <div className="relative h-48 md:h-64 overflow-hidden shrink-0">
          <img src={program.gallery[0]} className="w-full h-full object-cover" alt="Detail Header" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-black/50 rounded-full text-white hover:bg-rose-500 transition-colors">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
            <div className="flex items-center gap-2 md:gap-3 mb-2">
               <div className="p-1.5 md:p-2 bg-rose-700 rounded-lg"><program.icon className="w-4 h-4 md:w-5 md:h-5 text-white" /></div>
               <span className="text-rose-400 font-bold uppercase tracking-wider text-xs md:text-sm">{program.subtitle}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">{program.title}</h2>
          </div>
        </div>

        <div className="p-6 md:p-12 space-y-10 md:space-y-12">
          {/* Detailed Overview & Story */}
          <div className="bg-rose-900/10 rounded-2xl p-6 md:p-8 border border-rose-500/10 relative overflow-hidden">
            <Quote className="absolute top-4 right-4 text-rose-500/10 w-16 h-16 md:w-20 md:h-20" />
            <h3 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-rose-500" /> Detailed Overview
            </h3>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed relative z-10 mb-6">
              {program.impactData.fullDescription}
            </p>

            <div className="border-t border-rose-500/20 pt-6 mt-4">
              <h4 className="text-rose-400 text-xs font-bold uppercase tracking-widest mb-2">A Story of Change</h4>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed italic relative z-10 font-medium">
                "{program.impactData.story}"
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-rose-500" /> Impact Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {program.impactData.achievements.map((item, i) => (
                <div key={i} className="p-4 md:p-6 bg-slate-800/40 rounded-2xl md:rounded-3xl border border-white/5 text-center hover:border-rose-500/30 transition-colors">
                  <div className="text-2xl md:text-4xl font-black text-rose-400 mb-1">{item.val}</div>
                  <div className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 border-t border-white/10 pt-8 md:pt-10">
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Map className="w-4 h-4 text-rose-500" /> Active Locations
              </h4>
              <div className="flex flex-wrap gap-2">
                {program.impactData.locations.map((loc, i) => (
                  <span key={i} className="px-3 md:px-4 py-1 md:py-1.5 bg-slate-800 rounded-full text-slate-300 text-xs md:text-sm border border-white/5">{loc}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Target className="w-4 h-4 text-amber-500" /> Goal for this year
              </h4>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{program.impactData.nextGoal}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ========================================================================
   OTHER SECTIONS
   ======================================================================== */

function ImpactStats() {
  return (
    <section className="py-24 bg-gradient-to-r from-rose-900 to-slate-900 text-white my-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/10 relative z-10">
        {[
          { num: "10+", label: "Major Operations", icon: Umbrella },
          { num: "50k+", label: "Kits Distributed", icon: Package },
          { num: "5k+", label: "Medical Aid", icon: Stethoscope },
          { num: "200+", label: "Shelters Built", icon: Home }
        ].map((stat, i) => (
          <div key={i} className="px-4">
            <stat.icon className="mx-auto mb-4 text-rose-300 opacity-80 w-6 h-6 md:w-8 md:h-8" />
            <h3 className="text-4xl md:text-5xl font-black text-white mb-1">{stat.num}</h3>
            <p className="text-rose-100 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TimelineProtocol() {
  const steps = [
    { title: "Immediate Assessment", desc: "Our field team reaches ground zero within 24 hours to assess damage and needs.", date: "Hour 0-24" },
    { title: "Rapid Relief", desc: "Distribution of food, water, and warm clothes to immediate survivors.", date: "Day 1-7" },
    { title: "Medical Intervention", desc: "Setting up camps to prevent disease outbreaks and treat injuries.", date: "Week 1-4" },
    { title: "Long-term Rehabilitation", desc: "Rebuilding homes and schools to restore normalcy.", date: "Month 1+" }
  ];

  return (
    <section className="container mx-auto px-6 py-24">
      <div className="text-center mb-24">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 md:mb-6">Disaster Response Protocol</h2>
        <p className="text-slate-400 text-base md:text-lg italic">From crisis to stability, we are there every step of the way.</p>
      </div>
      
      <div className="max-w-5xl mx-auto relative">
        {/* Center Line */}
        <div className="absolute left-[19px] top-0 bottom-0 w-1 bg-gradient-to-b from-rose-600 to-slate-800 rounded-full md:left-1/2 md:-ml-0.5" />
        
        <div className="space-y-20">
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className={`relative flex items-center md:justify-between ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-4 border-rose-600 z-10 flex items-center justify-center shadow-[0_0_20px_rgba(225,29,72,0.5)]">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              
              {/* Content Card */}
              <div className="ml-16 md:ml-0 md:w-[45%] p-8 bg-slate-900 border border-white/10 rounded-2xl hover:border-rose-500/50 transition-colors shadow-lg relative group">
                <span className="text-rose-500 font-black text-xs uppercase tracking-widest mb-2 block">{step.date}</span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-rose-400 transition-colors font-serif">{step.title}</h3>
                <p className="text-slate-400 text-base leading-relaxed">{step.desc}</p>
              </div>
              
              <div className="hidden md:block md:w-[45%]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-8 md:py-16 px-4 md:px-6 mb-12">
      <div className="max-w-6xl mx-auto bg-slate-900 border border-white/10 rounded-2xl md:rounded-[2rem] p-6 md:p-8 lg:p-10 text-center relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
        
        {/* Left Side Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 text-center md:text-left">
          <div className="hidden md:flex w-14 h-14 bg-rose-500/20 rounded-full items-center justify-center shrink-0">
            <HandHeart className="w-7 h-7 text-rose-500" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white mb-2">Stand With <span className="text-rose-500">Survivors.</span></h2>
            <p className="text-slate-400 text-sm md:text-base max-w-md">Disasters strike without warning. Your contribution to our Emergency Fund ensures we are always ready to act.</p>
          </div>
        </div>

        {/* Right Side Buttons (Wrapped in Links) */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
          <Link to="/donate" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-rose-900/30 text-sm md:text-base whitespace-nowrap">
              Donate to Emergency Fund
            </button>
          </Link>
          <Link to="/volunteer" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 border-2 border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-colors text-sm md:text-base whitespace-nowrap">
              Volunteer for Relief
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}