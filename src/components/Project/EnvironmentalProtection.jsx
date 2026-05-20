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
  Leaf, Sprout, Recycle, Trash2, 
  ArrowRight, MapPin, CheckCircle2, 
  ChevronDown, Quote, X, TrendingUp, Target, Map,
  Camera, Layers, Sparkles, HeartHandshake, Trees
} from "lucide-react";

import env1 from "../../assets/Environment/env1.webp";
import env2 from "../../assets/Environment/env2.webp";
import env3 from "../../assets/Environment/env3.webp";
import env4 from "../../assets/Environment/env4.webp";
import env5 from "../../assets/Environment/env5.webp";
import env6 from "../../assets/Environment/env6.webp";
import env7 from "../../assets/Environment/env7.webp";

/* ========================================================================
   1. DATA & CONTENT
   ======================================================================== */

const HERO_IMAGES = [
  env1,
  env2,
  env3,
  env4,
  env6
];

const INITIATIVES = [
  {
    id: "plantation",
    title: "Tree Plantation Drives",
    subtitle: "Restoring Green Cover",
    icon: Trees,
    description: "Our cornerstone effort to combat deforestation and improve air quality. We organize mass plantation drives in urban and rural belts, turning barren lands into breathing spaces.",
    stats: ["10k+ Saplings", "Urban Forests"],
    gallery: [
      env1,
      env2,
      env5,
      "https://images.unsplash.com/photo-1598454443453-9f642ae2a87f?q=80&w=400"
    ],
    impactData: {
      fullDescription: "Our tree plantation drives are a cornerstone of our efforts, where we plant trees in urban and rural areas to combat deforestation, improve air quality, and provide green spaces for communities. The Seva Patra Foundation is committed to safeguarding the environment through a variety of proactive initiatives aimed at promoting sustainability and enhancing the natural beauty of our surroundings.",
      story: "In the dusty mining belt of Jharia, Mrs. Devi watched her grandchildren play in the dust. Today, after our 'Green Shield' drive, they play under the shade of Neem and Peepal trees we planted three years ago.",
      achievements: [
        { label: "Survival Rate", val: "85%" },
        { label: "CO2 Offset est.", val: "50 Tons" },
        { label: "Volunteers", val: "1,200+" }
      ],
      locations: ["Mining Periphery", "School Campuses"],
      nextGoal: "Planting 50,000 trees using the Miyawaki method."
    }
  },
  {
    id: "sustainability",
    title: "Eco-Friendly Living",
    subtitle: "Zero-Waste Initiatives",
    icon: Recycle,
    description: "Advocating for the switch from plastic to biodegradable solutions. We use and promote leaf plates (Pattal) and clay utensils to reduce landfill waste.",
    stats: ["Plastic Ban", "Bio-degradable"],
    gallery: [
      "https://images.unsplash.com/photo-1605600659908-0ef719419d56?q=80&w=800",
      "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=400",
      "https://images.unsplash.com/photo-1542601906990-b4d3fb7d5763?q=80&w=400",
      "https://images.unsplash.com/photo-1536617621972-09d556c89487?q=80&w=400"
    ],
    impactData: {
      fullDescription: "We strongly advocate for and use biodegradable plates and utensils to reduce plastic waste and its harmful impact on the environment. Through these activities, the Seva Patra Foundation strives to foster a culture of environmental stewardship and responsibility among individuals and communities, ensuring that our daily habits do not destroy the very earth we live on.",
      story: "By switching to Sal leaf plates for our daily meal distribution, we eliminated over 100,000 plastic items from entering Dhanbad's landfills last year alone.",
      achievements: [
        { label: "Plastic Saved", val: "2 Tons" },
        { label: "Events Greened", val: "100+" },
        { label: "Awareness Reach", val: "50k+" }
      ],
      locations: ["Community Feasts", "Public Events"],
      nextGoal: "Launching a community composting unit for wet waste management."
    }
  },
  {
    id: "cleanliness",
    title: "Cleanliness Drives",
    subtitle: "Swachhata Abhiyan",
    icon: Trash2,
    description: "Regular cleaning drives to clean areas and streets, ensuring cleaner and healthier living spaces while reducing disease vectors.",
    stats: ["Weekly Drives", "Disease Control"],
    gallery: [
      env4,
      env6,
      env7,
      env3
    ],
    impactData: {
      fullDescription: "Moreover, our foundation organizes regular cleaning drives to clean areas and streets, ensuring cleaner and healthier living spaces. These initiatives not only beautify our environment but also raise awareness about the importance of maintaining cleanliness and reducing pollution. We mobilize youth and residents to take ownership of their surroundings, transforming neglected streets into healthy living spaces.",
      story: "The market square was once a garbage dump. After 4 weekends of relentless cleaning by our youth volunteers, it is now a clean walkway used by elders for morning walks.",
      achievements: [
        { label: "Waste Cleared", val: "15 Tons" },
        { label: "Spots Fixed", val: "25+" },
        { label: "Dustbins Installed", val: "50" }
      ],
      locations: ["Urban Slums", "Public Parks"],
      nextGoal: "Implementing 'Adopt a Street' program for local residents."
    }
  }
];

/* ========================================================================
   2. MAIN COMPONENT
   ======================================================================== */

export default function EnvironmentalProtection() {
  return (
    <div className="relative bg-slate-950 font-sans text-slate-200 selection:bg-emerald-500 selection:text-white overflow-x-hidden">
      
      {/* Background Atmosphere (Green/Lime) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-emerald-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vh] bg-lime-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <HeroSection />
      <VisionSection />

      {/* INITIATIVES (Bento Grid) */}
      <div className="relative py-16 md:py-24 space-y-24 md:space-y-40">
        {INITIATIVES.map((item, index) => (
          <EcoStorySection key={item.id} data={item} index={index} />
        ))}
      </div>

      <EcoStats />
      <GreenTimeline />
      <CTASection />

    </div>
  );
}

/* ========================================================================
   SUB-COMPONENTS
   ======================================================================== */

// --- 1. HERO SECTION ---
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
          animate={{ opacity: 0.6, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950 z-10" />

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-900/20 text-emerald-400 font-bold tracking-widest text-xs mb-4 backdrop-blur-md"
        >
          <Leaf className="w-4 h-4 text-lime-400" /> GUARDIANS OF THE GREEN
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.6 }} 
          className="text-emerald-400 font-bold tracking-widest uppercase text-sm md:text-base mb-2"
        >
          Environment Protection
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-tight mb-8 drop-shadow-2xl"
        >
          Heal the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-500">Earth.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-lg md:text-2xl text-slate-300 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-md"
        >
          From planting forests to cleaning streets, we foster a culture of environmental stewardship for a cleaner, greener tomorrow.
        </motion.p>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Our Initiatives</span>
        <ArrowRight className="w-5 h-5 rotate-90" />
      </motion.div>
    </section>
  );
}

// --- 2. VISION SUMMARY (Aligned with Youth Empowerment Design) ---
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Sustainability in <span className="text-emerald-500">Action</span>, <br/> 
            For a Greener <span className="text-lime-400">Tomorrow</span>.
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            The Seva Patra Foundation is committed to safeguarding the environment through proactive initiatives. We don't just talk about climate change; we plant the solution, one sapling at a time.
          </p>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Our programs beautify our surroundings while raising critical awareness about pollution, plastic waste, and the responsibility we owe to our planet.
          </p>
          <div className="flex flex-wrap gap-4">
            {["Reforestation", "Waste Reduction", "Community Cleanups"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-500 font-bold text-sm">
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
          {/* Rotated background matching Youth Empowerment layout */}
          <div className="absolute inset-0 bg-emerald-500 rounded-[2rem] rotate-3 opacity-20 blur-lg" />
          <img 
            src={env1} 
            alt="Vision" 
            className="relative rounded-[2rem] shadow-2xl border border-white/10 w-full object-cover h-[400px] md:h-[500px]" 
          />
        </motion.div>
      </div>
    </section>
  );
}

// --- 3. INITIATIVE SECTION (Bento Grid) ---
function EcoStorySection({ data, index }) {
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
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-lime-700 flex items-center justify-center text-white shadow-lg shrink-0">
                <data.icon className="w-6 h-6 lg:w-7 lg:h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-emerald-500 font-bold uppercase tracking-widest text-[10px] lg:text-xs">{data.subtitle}</span>
                <span className="text-slate-400 text-[10px] flex items-center gap-1 mt-0.5">Seva Patra Green Initiative</span>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4 lg:mb-6">{data.title}</h2>
              <p className="text-slate-300 text-base lg:text-lg leading-relaxed">{data.description}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {data.stats.map((stat, i) => (
                <div key={i} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-lime-400 text-xs lg:text-sm font-bold tracking-wide">
                  {stat}
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button 
                onClick={() => setShowModal(true)}
                className="relative z-30 group flex items-center gap-3 text-white font-bold text-xs lg:text-sm tracking-widest uppercase hover:gap-5 transition-all cursor-pointer"
              >
                <span className="border-b-2 border-emerald-500 pb-1">See Full Impact</span> 
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-emerald-500" />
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
              <img src={data.gallery[0]} alt="Activity" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 flex items-center gap-2">
                 <div className="p-2 bg-emerald-500 rounded-full text-white"><Camera className="w-4 h-4" /></div>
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
              <img src={data.gallery[1]} alt="Detail" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-emerald-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>

            {/* Bottom Right Split */}
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
               <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }} className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group">
                  <img src={data.gallery[2]} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Support" />
               </motion.div>
               <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }} className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group">
                  <img src={data.gallery[3] || data.gallery[0]} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Hope" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                     <Layers className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
               </motion.div>
            </div>

          </div>

          {/* Mobile Carousel Fallback */}
          <div className="w-full md:hidden flex overflow-x-auto gap-4 pb-4 snap-x no-scrollbar mt-6">
             {data.gallery.map((img, i) => (
               <img key={i} src={img} className="w-[80vw] h-56 object-cover rounded-2xl snap-center shrink-0 border border-white/10 shadow-lg" alt="Eco" />
             ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showModal && <EcoImpactModal data={data} onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </>
  );
}

/* ========================================================================
   MODAL COMPONENT
   ======================================================================== */

function EcoImpactModal({ data, onClose }) {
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
          <img src={data.gallery[0]} className="w-full h-full object-cover" alt="Detail Header" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
          <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-black/50 rounded-full text-white hover:bg-emerald-500 transition-colors">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
            <div className="flex items-center gap-3 mb-2">
               <div className="p-1.5 md:p-2 bg-emerald-700 rounded-lg"><data.icon className="w-4 h-4 md:w-5 md:h-5 text-white" /></div>
               <span className="text-emerald-400 font-bold uppercase tracking-wider text-xs md:text-sm">{data.subtitle}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white">{data.title}</h2>
          </div>
        </div>

        <div className="p-6 md:p-12 space-y-10 md:space-y-12">
          {/* Story */}
          <div className="bg-emerald-900/10 rounded-2xl p-6 md:p-8 border border-emerald-500/10 relative overflow-hidden">
            <Quote className="absolute top-4 right-4 text-emerald-500/10 w-16 h-16 md:w-20 md:h-20" />
            <h3 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-500" /> Detailed Overview
            </h3>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed relative z-10 mb-6">
              {data.impactData.fullDescription}
            </p>

            <div className="border-t border-emerald-500/20 pt-6 mt-4">
              <h4 className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">A Story of Change</h4>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed italic relative z-10 font-medium">
                "{data.impactData.story}"
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" /> Green Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {data.impactData.achievements.map((item, i) => (
                <div key={i} className="p-4 md:p-6 bg-slate-800/40 rounded-2xl md:rounded-3xl border border-white/5 text-center hover:border-emerald-500/30 transition-colors">
                  <div className="text-2xl md:text-4xl font-black text-emerald-400 mb-1">{item.val}</div>
                  <div className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 border-t border-white/10 pt-8 md:pt-10">
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Map className="w-4 h-4 text-emerald-500" /> Impact Zones
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.impactData.locations.map((loc, i) => (
                  <span key={i} className="px-3 md:px-4 py-1 md:py-1.5 bg-slate-800 rounded-full text-slate-300 text-xs md:text-sm border border-white/5">{loc}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Target className="w-4 h-4 text-lime-500" /> Goal for this year
              </h4>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{data.impactData.nextGoal}</p>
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

function EcoStats() {
  return (
    <section className="py-24 bg-gradient-to-r from-emerald-800 to-lime-900 text-white my-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/10 relative z-10">
        {[
          { num: "10k+", label: "Trees Planted", icon: Sprout },
          { num: "5 Tons", label: "Waste Reduced", icon: Recycle },
          { num: "100+", label: "Clean Drives", icon: Trash2 },
          { num: "20+", label: "Green Zones", icon: Trees }
        ].map((stat, i) => (
          <div key={i} className="px-4">
            <stat.icon className="mx-auto mb-4 text-emerald-300 opacity-80 w-6 h-6 md:w-8 md:h-8" />
            <h3 className="text-4xl md:text-5xl font-black text-white mb-1">{stat.num}</h3>
            <p className="text-emerald-100 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// Aligned tightly with the Youth Empowerment Timeline design
function GreenTimeline() {
  const steps = [
    { title: "Site Identification", desc: "Identifying barren lands or neglected urban spots for intervention.", date: "Step 01" },
    { title: "Community Mobilization", desc: "Rallying locals and youth volunteers to take ownership.", date: "Step 02" },
    { title: "Action & Restoration", desc: "Plantation drives, waste removal, and installing eco-infrastructure.", date: "Step 03" },
    { title: "Sustainable Maintenance", desc: "Regular watering and monitoring to ensure long-term impact.", date: "Step 04" }
  ];
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">The Restoration Cycle</h2>
        <p className="text-slate-400 text-lg">Nature heals when we lend a steady hand.</p>
      </div>
      
      <div className="max-w-5xl mx-auto relative">
        {/* Center Line aligned to 19px left for mobile and center for desktop */}
        <div className="absolute left-[19px] top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 to-slate-800 rounded-full md:left-1/2 md:-ml-0.5" />
        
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
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-4 border-emerald-500 z-10 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.5)]">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              
              {/* Content Card */}
              <div className="ml-16 md:ml-0 md:w-[45%] p-8 bg-slate-900 border border-white/10 rounded-2xl hover:border-emerald-500/50 transition-colors shadow-lg relative group">
                <span className="text-emerald-500 font-black text-xs uppercase tracking-widest mb-2 block">{step.date}</span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{step.title}</h3>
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
          <div className="hidden md:flex w-14 h-14 bg-emerald-500/20 rounded-full items-center justify-center shrink-0">
            <HeartHandshake className="w-7 h-7 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Plant a <span className="text-emerald-500">Future</span>.</h2>
            <p className="text-slate-400 text-sm md:text-base max-w-md">Join us in making Dhanbad greener, cleaner, and healthier.</p>
          </div>
        </div>

        {/* Right Side Buttons (Wrapped in Links) */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
          <Link to="/donate" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-emerald-900/30 text-sm md:text-base whitespace-nowrap">
              Sponsor a Sapling
            </button>
          </Link>
          <Link to="/volunteer" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 border-2 border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-colors text-sm md:text-base whitespace-nowrap">
              Volunteer for Drive
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}