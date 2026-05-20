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
  Utensils, Stethoscope, Home, Shirt, 
  Heart, Sparkles, ArrowRight, MapPin, 
  CheckCircle2, ChevronDown, Quote, X, 
  TrendingUp, Target, Map, Camera, 
  Layers, HandHeart, ShieldPlus, PackageOpen
} from "lucide-react";

import Fm1 from "../../assets/FoodCloth/medi/FC1.webp";
import Fm4 from "../../assets/FoodCloth/medi/FC4.webp";
import Fm2 from "../../assets/FoodCloth/medi/FC2.webp";
import Fm3 from "../../assets/FoodCloth/medi/FC3.webp";

import Fd1 from "../../assets/FoodCloth/Fooddist/Fd1.webp";
import Fd2 from "../../assets/FoodCloth/Fooddist/Fd2.webp";
import Fd3 from "../../assets/FoodCloth/Fooddist/Fd3.webp";
import Fd4 from "../../assets/FoodCloth/Fooddist/Fd4.webp";
import Fd5 from "../../assets/FoodCloth/Fooddist/Fd5.webp";
import Fd6 from "../../assets/FoodCloth/Fooddist/Fd6.webp";
import Fd7 from "../../assets/FoodCloth/Fooddist/Fd7.webp";
import Fd8 from "../../assets/FoodCloth/Fooddist/Fd8.webp";
import Fd9 from "../../assets/FoodCloth/Fooddist/Fd9.webp";
import Fd10 from "../../assets/FoodCloth/Fooddist/Fd10.webp";
import Fd11 from "../../assets/FoodCloth/Fooddist/Fd11.webp";

import cd1 from "../../assets/FoodCloth/clothdist/cd1.webp";
import cd2 from "../../assets/FoodCloth/clothdist/cd2.webp";
import cd3 from "../../assets/FoodCloth/clothdist/cd3.webp";
import cd4 from "../../assets/FoodCloth/clothdist/cd4.webp";
import wc1 from "../../assets/FoodCloth/wintcloth/wc1.webp";
import wc2 from "../../assets/FoodCloth/wintcloth/wc2.webp";
import wc3 from "../../assets/FoodCloth/wintcloth/wc3.webp";

/* ========================================================================
   1. DATA & CONTENT
   ======================================================================== */

const HERO_IMAGES = [
  Fm1,
  Fm2,
  Fm3,
  Fd1,
  Fd3,
  Fd4,
  Fd5,
  Fd8,
  Fd7,
];

const PROGRAMS = [
  {
    id: 1,
    title: "Nutritious Meals",
    subtitle: "Zero Hunger Initiative",
    icon: Utensils,
    description: "We distribute hot, nutritious meals in tribal villages and slums, ensuring no stomach goes empty and no spirit remains hungry.",
    stats: ["Daily Distribution", "High Nutrition"],
    gallery: [
      Fd1,
      Fd4,
      Fd5,
      Fd8
    ],
    impactData: {
      fullDescription: "The Seva Patra Foundation extends a compassionate hand to the poor and underprivileged in tribal villages, slums, and impoverished areas. We distribute nutritious meals, ensuring no stomach goes empty and no spirit remains hungry. A well-fed community is the first step toward a resilient society. Through these efforts, the foundation not only meets immediate needs but also fosters hope and resilience within communities.",
      story: "For 70-year-old Kamala, our mobile food van is her only source of a guaranteed meal. 'It is not just food,' she says, 'It is the only time of day someone asks me how I am.'",
      achievements: [
        { label: "Meals Served", val: "500k+" },
        { label: "Slums Covered", val: "12" },
        { label: "Malnutrition Drop", val: "30%" }
      ],
      locations: ["Railway Station", "Brick Kilns", "Tribal Belts"],
      nextGoal: "Establishing a centralized mega-kitchen to serve 5,000 meals daily."
    }
  },
  {
    id: 2,
    title: "Clothing Distribution",
    subtitle: "Warmth & Dignity",
    icon: Shirt,
    description: "Clothing is offered with warmth and dignity, shielding the vulnerable against harsh elements and instilling a sense of pride.",
    stats: ["Winter Drives", "Clean Apparel"],
    gallery: [
      cd1,
      cd2,
      cd3,
      cd4
    ],
    impactData: {
      fullDescription: "Providing essential support for their basic needs, clothing is offered with warmth and dignity. We conduct seasonal drives to meet specific weather needs, shielding the vulnerable against harsh elements and instilling a sense of pride. By addressing these fundamental necessities, we empower individuals to face daily challenges with dignity.",
      story: "During the severe cold wave in January, our blanket drive reached the remote village of Tundi. Seeing children finally sleeping soundly without shivering was our greatest reward.",
      achievements: [
        { label: "Clothes Dist.", val: "50k+" },
        { label: "Blankets", val: "10k+" },
        { label: "Villages Reached", val: "45" }
      ],
      locations: ["Remote Tundi", "Jharia Outskirts"],
      nextGoal: "Launch of a 'Vastra Bank' where people can pick what they need for free."
    }
  },
  {
    id: 3,
    title: "Medical Assistance",
    subtitle: "Health & Healing",
    icon: Stethoscope,
    description: "A cornerstone of our mission. We deliver healthcare through mobile camps and clinics, addressing both urgent needs and ongoing health concerns.",
    stats: ["Free Checkups", "Medicine Support"],
    gallery: [
      Fm1,
      Fm2,
      Fm3,
      Fm4
    ],
    impactData: {
      fullDescription: "Medical assistance is a cornerstone of our mission, delivering healthcare through camps and clinics, addressing both urgent needs and ongoing health concerns for those who cannot afford hospitals. We ensure that quality medical advice and essential medicines reach the most impoverished areas, preventing minor ailments from becoming life-threatening diseases.",
      story: "We identified a cataract epidemic in a local slum. Through our intervention, 50 elderly residents received free surgery and regained their sight within a month.",
      achievements: [
        { label: "Patients Treated", val: "15k+" },
        { label: "Surgeries Funded", val: "200+" },
        { label: "Camps Held", val: "60+" }
      ],
      locations: ["Mobile Van Units", "Village Centers"],
      nextGoal: "Procuring a fully equipped Advanced Life Support Ambulance."
    }
  },
  {
    id: 4,
    title: "Shelter Support",
    subtitle: "Refuge & Safety",
    icon: Home,
    description: "Temporary shelters are provided to those without homes, offering a safe refuge amidst uncertainty.",
    stats: ["Safe Beds", "Family Support"],
    gallery: [
      wc1,
      wc2,
      wc3,
      cd1
    ],
    impactData: {
      fullDescription: "Temporary shelters are provided to those without homes, offering a safe refuge amidst uncertainty. We foster resilience by ensuring that no family has to sleep under the open sky. Through these efforts, the foundation not only meets immediate needs but also empowers individuals to build a better future.",
      story: "When the monsoon floods hit, 20 families lost their makeshift huts. Our temporary shelter provided them dry beds and hot food until they could rebuild.",
      achievements: [
        { label: "Nights Sheltered", val: "5000+" },
        { label: "Renovations", val: "50+ Huts" },
        { label: "Families", val: "100+" }
      ],
      locations: ["Urban Slums", "Disaster Prone Areas"],
      nextGoal: "Building a permanent 'Seva Ashray' for the homeless elderly."
    }
  }
];

/* ========================================================================
   2. MAIN COMPONENT
   ======================================================================== */

export default function BasicNeedsRelief() {
  return (
    <div className="relative bg-slate-950 font-sans text-slate-200 selection:bg-orange-500 selection:text-white overflow-x-hidden">
      
      {/* Background Atmosphere (Warm Amber/Rose) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-orange-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vh] bg-rose-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <HeroSection />
      <VisionSection />

      {/* PROGRAMS (Using the Advanced Bento Grid) */}
      <div className="relative py-16 md:py-24 space-y-24 md:space-y-40">
        {PROGRAMS.map((program, index) => (
          <ReliefStorySection key={program.id} program={program} index={index} />
        ))}
      </div>

      <ImpactStats />
      <TimelineJourney />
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
      
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/20 to-slate-950 z-10" />

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-900/20 text-orange-400 font-bold tracking-widest text-xs mb-4 backdrop-blur-md"
        >
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> ESSENTIAL SUPPORT
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.6 }} 
          className="text-orange-400 font-bold tracking-widest uppercase text-sm md:text-base mb-2"
        >
          Food, Clothing, Medical Help & Shelter
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-5xl md:text-6xl lg:text-8xl font-serif font-bold text-white leading-tight mb-8 drop-shadow-xl"
        >
          Nourishing Souls, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-500">Healing Lives.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-lg md:text-2xl text-slate-300 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-md"
        >
          Extending a compassionate hand to the poor and underprivileged to build a foundation of resilience.
        </motion.p>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Our Relief Work</span>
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
            Compassion in <span className="text-orange-500">Action</span>.
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            The Seva Patra Foundation extends a compassionate hand to the poor and underprivileged in tribal villages, slums, and impoverished areas, providing essential support for their basic needs.
          </p>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Medical assistance is a cornerstone of our mission, delivering healthcare through camps and clinics. By addressing the fundamental needs of Food, Clothing, Shelter, and Health, we build a foundation of resilience, empowering communities to build a better future.
          </p>
          
          <div className="flex flex-wrap gap-4">
            {[
              "Zero Hunger", 
              "Dignity & Warmth", 
              "Accessible Healthcare"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 bg-orange-900/10 border border-orange-500/30 rounded-full text-orange-400 font-bold text-sm">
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
          <div className="absolute inset-0 bg-orange-600 rounded-[2rem] rotate-3 opacity-10 blur-lg" />
          <img 
            src={Fd11} 
            alt="Compassion" 
            className="relative rounded-[2rem] shadow-2xl border border-white/10 w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}

// --- 3. STORYBOOK SECTION (With Bento Grid & Modal) ---
function ReliefStorySection({ program, index }) {
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -80]);
  
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section ref={ref} className="container mx-auto px-6 relative z-20">
        <div className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
          
          {/* TEXT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 space-y-6 lg:space-y-8 relative z-20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-700 flex items-center justify-center text-white shadow-lg shrink-0">
                <program.icon className="w-6 h-6 lg:w-7 lg:h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-orange-500 font-bold uppercase tracking-widest text-[10px] lg:text-xs">{program.subtitle}</span>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight mb-4 lg:mb-6">{program.title}</h2>
              <p className="text-slate-300 text-base lg:text-lg leading-relaxed">{program.description}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {program.stats.map((stat, i) => (
                <div key={i} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-amber-200 text-xs lg:text-sm font-bold tracking-wide">
                  {stat}
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button 
                onClick={() => setShowModal(true)}
                className="relative z-30 group flex items-center gap-3 text-white font-bold text-xs lg:text-sm tracking-widest uppercase hover:gap-5 transition-all cursor-pointer"
              >
                <span className="border-b-2 border-orange-500 pb-1">See Full Impact</span> 
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-orange-500" />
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
                 <div className="p-2 bg-orange-500 rounded-full text-white"><Camera className="w-4 h-4" /></div>
                 <span className="text-white text-[10px] lg:text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">On Ground</span>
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
              <div className="absolute inset-0 bg-orange-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>

            {/* Bottom Right Split */}
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
               <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }} className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group">
                  <img src={program.gallery[2]} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Support" />
               </motion.div>
               <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }} className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group">
                  <img src={program.gallery[3] || program.gallery[0]} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Hope" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl" 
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
          <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-black/50 rounded-full text-white hover:bg-orange-500 transition-colors">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
            <div className="flex items-center gap-2 md:gap-3 mb-2">
               <div className="p-1.5 md:p-2 bg-orange-700 rounded-lg"><program.icon className="w-4 h-4 md:w-5 md:h-5 text-white" /></div>
               <span className="text-orange-400 font-bold uppercase tracking-wider text-xs md:text-sm">{program.subtitle}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">{program.title}</h2>
          </div>
        </div>

        <div className="p-6 md:p-12 space-y-10 md:space-y-12">
          
          {/* Detailed Overview & Story */}
          <div className="bg-orange-900/10 rounded-2xl p-6 md:p-8 border border-orange-500/10 relative overflow-hidden">
            <Quote className="absolute top-4 right-4 text-orange-500/10 w-16 h-16 md:w-20 md:h-20" />
            <h3 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-500" /> Detailed Overview
            </h3>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed relative z-10 mb-6">
              {program.impactData.fullDescription}
            </p>

            <div className="border-t border-orange-500/20 pt-6 mt-4">
              <h4 className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">A Story of Change</h4>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed italic relative z-10 font-medium">
                "{program.impactData.story}"
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-500" /> Key Outcomes
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {program.impactData.achievements.map((item, i) => (
                <div key={i} className="p-4 md:p-6 bg-slate-800/40 rounded-2xl md:rounded-3xl border border-white/5 text-center hover:border-orange-500/30 transition-colors">
                  <div className="text-2xl md:text-4xl font-black text-orange-400 mb-1">{item.val}</div>
                  <div className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 border-t border-white/10 pt-8 md:pt-10">
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Map className="w-4 h-4 text-orange-500" /> Active Locations
              </h4>
              <div className="flex flex-wrap gap-2">
                {program.impactData.locations.map((loc, i) => (
                  <span key={i} className="px-3 md:px-4 py-1 md:py-1.5 bg-slate-800 rounded-full text-slate-300 text-xs md:text-sm border border-white/5">{loc}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Target className="w-4 h-4 text-rose-500" /> Goal for this year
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
    <section className="py-24 bg-gradient-to-r from-orange-900 to-rose-900 text-white my-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/10 relative z-10">
        {[
          { num: "500k+", label: "Meals Served", icon: Utensils },
          { num: "50k+", label: "Clothes Dist.", icon: Shirt },
          { num: "15k+", label: "Medical Aid", icon: Stethoscope },
          { num: "5000+", label: "Shelter Nights", icon: Home }
        ].map((stat, i) => (
          <div key={i} className="px-4">
            <stat.icon className="mx-auto mb-4 text-orange-300 opacity-80 w-6 h-6 md:w-8 md:h-8" />
            <h3 className="text-4xl md:text-5xl font-black text-white mb-1">{stat.num}</h3>
            <p className="text-orange-100 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TimelineJourney() {
  const steps = [
    { title: "Needs Assessment", desc: "Surveying tribal villages and slums to identify the most urgent lack of basic needs.", date: "Step 01" },
    { title: "Resource Mobilization", desc: "Gathering food, clothes, and medical supplies from donors, partners, and local markets.", date: "Step 02" },
    { title: "Direct Distribution", desc: "Reaching the unreached with dignity, ensuring zero wastage and fair allocation.", date: "Step 03" },
    { title: "Sustainable Support", desc: "Setting up regular medical camps and transitioning from temporary to permanent solutions.", date: "Step 04" }
  ];

  return (
    <section className="container mx-auto px-6 py-24">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">How We Serve</h2>
        <p className="text-slate-400 text-lg">Efficiency meets Empathy in our distribution network.</p>
      </div>
      
      <div className="max-w-5xl mx-auto relative">
        <div className="absolute left-[19px] top-0 bottom-0 w-1 bg-gradient-to-b from-orange-600 to-slate-800 rounded-full md:left-1/2 md:-ml-0.5" />
        
        <div className="space-y-20">
          {steps.map((step, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.2 }} 
              className={`relative flex items-center md:justify-between ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-4 border-orange-500 z-10 flex items-center justify-center shadow-[0_0_20px_#f97316]">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <div className="ml-16 md:ml-0 md:w-[45%] p-8 bg-slate-900 border border-white/10 rounded-2xl hover:border-orange-500/50 transition-colors shadow-lg relative group">
                <span className="text-orange-500 font-black text-xs uppercase tracking-widest mb-2 block">{step.date}</span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors font-serif">{step.title}</h3>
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
        
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 text-center md:text-left">
          <div className="hidden md:flex w-14 h-14 bg-orange-500/20 rounded-full items-center justify-center shrink-0">
            <HandHeart className="w-7 h-7 text-orange-500" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white mb-2">Feed a <span className="text-orange-500">Soul</span> today.</h2>
            <p className="text-slate-300 text-sm md:text-base max-w-md">Your contribution fills plates, heals bodies, and warms hearts in our most vulnerable communities.</p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
          <Link to="/donate" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-orange-900/30 text-sm md:text-base whitespace-nowrap">
              Donate Essentials
            </button>
          </Link>
          <Link to="/volunteer" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 border-2 border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-colors text-sm md:text-base whitespace-nowrap">
              Volunteer in Camps
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}