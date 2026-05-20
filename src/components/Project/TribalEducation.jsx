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
  BookOpen, Sun, Users, 
  Utensils, Stethoscope, Backpack, 
  ArrowRight, MapPin, CheckCircle2, ChevronDown, 
  Quote, X, TrendingUp, Target, Map,
  Camera, Layers, Sparkles, HandHeart, HeartHandshake
} from "lucide-react";

// --- Images Imports ---
import Tbel1 from "../../assets/Trible/Beltand/Tbel1.webp";
import Tbel2 from "../../assets/Trible/Beltand/Tbel2.webp";
import Tbel3 from "../../assets/Trible/Beltand/Tbel3.webp";
import Tbel4 from "../../assets/Trible/Beltand/Tbel4.webp";
import Tbel5 from "../../assets/Trible/Beltand/Tbel5.webp";

import Ba1 from "../../assets/Trible/Barigaon/Ba1.webp";
import Ba2 from "../../assets/Trible/Barigaon/Ba2.webp";
import Ba3 from "../../assets/Trible/Barigaon/Ba3.webp";
import Ba4 from "../../assets/Trible/Barigaon/Ba4.webp";
import Ba5 from "../../assets/Trible/Barigaon/Ba5.webp";

import Tled1 from "../../assets/Trible/Ledhodih/Tled1.webp";
import Tled2 from "../../assets/Trible/Ledhodih/Tled2.webp";
import Tled3 from "../../assets/Trible/Ledhodih/Tled3.webp";
import Tled4 from "../../assets/Trible/Ledhodih/Tled4.webp";
import Tled5 from "../../assets/Trible/Ledhodih/Tled5.webp";

// Import your advanced cinematic component
import Special from "../SpecialInitiatives";

/* ========================================================================
   1. DATA & CONTENT (Updated to include all 4 schools)
   ======================================================================== */

const HERO_IMAGES = [Tbel2, Tled2, Tbel4];

const PROGRAMS = [
  {
    id: 1,
    title: "Beltand School",
    subtitle: "Community Learning Center",
    icon: Users,
    description: "Uplifting children of the Beltand region through a robust blend of academics and life skills, completely removing the financial barriers to education.",
    stats: ["Active Students", "Free Resources"],
    gallery: [Tbel1, Tbel2, Tbel4, Tbel5],
    impactData: {
      fullDescription: "The Beltand Tribal School focuses on removing every conceivable barrier to education for marginalized families. We provide absolutely everything free of cost—from uniforms and textbooks to nutritious meals and regular health camps. Guided by a team of deeply passionate educators, we create a safe, engaging, and joyful environment that makes learning an exciting journey rather than a chore for the children of the Beltand region.",
      story: "Before the Beltand Tribal School opened, most children here spent their days working in the fields. Today, they start their day with prayers, books, and the dream of becoming doctors and engineers.",
      achievements: [
        { label: "Literacy Growth", val: "65%" },
        { label: "Vaccination", val: "100%" },
        { label: "Parent Meets", val: "Monthly" }
      ],
      locations: ["Beltand Village", "Tribal Belt"],
      nextGoal: "Expanding capacity to accommodate 100+ students with digital access."
    }
  },
  {
    id: 2,
    title: "Birgaon School",
    subtitle: "Holistic Education Center",
    icon: BookOpen,
    description: "A beacon of hope for tribal children, offering comprehensive support beyond education with a well-rounded curriculum and dedicated teachers.",
    stats: ["70 Students", "100% Nutrition"],
    gallery: [Ba1, Ba2, Ba4, Ba3],
    impactData: {
      fullDescription: "The Seva Patra Foundation's initiative at Birgaon School is a beacon of hope for 70 tribal children, offering comprehensive support beyond education. These children receive quality schooling that encompasses not only academic learning but also holistic development. Education is enriched with a well-rounded curriculum and dedicated teachers who nurture their intellectual and emotional growth. The school ensures regular mid-day meals, addressing nutrition needs crucial for their health and learning abilities. Additionally, each child is equipped with essential school kits, including books and stationery, removing barriers to learning. Healthcare remains a priority, with periodic medical check-ups and access to basic healthcare facilities provided onsite. This holistic approach ensures that every child thrives in a supportive environment, enabling them to explore their potential and build a brighter future.",
      story: "Riya, a 9-year-old student at Birgaon, used to skip meals to save for her family. Now, with our mid-day meal program, she is healthy, active, and tops her class in mathematics.",
      achievements: [
        { label: "Attendance Rate", val: "92%" },
        { label: "Health Checkups", val: "Quarterly" },
        { label: "School Kits", val: "70+" }
      ],
      locations: ["Birgaon Village", "Dhanbad District"],
      nextGoal: "Constructing a digital learning lab."
    }
  },
  {
    id: 3,
    title: "Hariadih School",
    subtitle: "Fostering Grassroots Education",
    icon: Sparkles,
    description: "Extending our educational outreach to the Hariadih community. We provide essential learning resources, nutrition, and a supportive environment for children.",
    stats: ["50+ Students", "Interactive Learning"],
    gallery: [Ba3, Tbel3, Tled5, Ba1],
    impactData: {
      fullDescription: "Our initiative at Hariadih focuses on bringing foundational education directly to a deeply marginalized community. By establishing a dedicated learning center, we ensure that children in Hariadih no longer have to walk miles for basic schooling. The school provides structured academics, daily nutritious meals, and essential learning materials like bags, books, and stationery. By involving the local community, we are building a sustainable model where education becomes a shared priority for the entire village.",
      story: "Raju, a 10-year-old from Hariadih, had never held a pencil before our center opened. Today, he proudly writes his name and helps his parents calculate their daily earnings.",
      achievements: [
        { label: "Literacy Rate", val: "55% Up" },
        { label: "Health Camps", val: "Bi-monthly" },
        { label: "Community Support", val: "100%" }
      ],
      locations: ["Hariadih Village", "Dhanbad Periphery"],
      nextGoal: "Upgrading the infrastructure with a permanent weather-proof building."
    }
  },
  {
    id: 4,
    title: "Ledhodih School",
    subtitle: "Integrated Development Hub",
    icon: Sun,
    description: "Uplifting children through a robust blend of academics and life skills. We foster a nurturing environment where health, hygiene, and education go hand in hand.",
    stats: ["40 Students", "Daily Meals"],
    gallery: [Tled1, Tled2, Tled3, Tled4],
    impactData: {
      fullDescription: "At Ledhodih, we are transforming the educational landscape for 40 bright children. We recognize that education in tribal belts cannot exist in isolation. Therefore, we provide an integrated development hub that combines standard academics with essential life skills, nutritional support through daily meals, and strict hygiene monitoring. By working closely with local families, we ensure that children are encouraged to stay in school rather than being pulled into child labor.",
      story: "Before Ledhodih School opened, most children here worked in fields. Today, 40 children start their day with prayers and books, dreaming of becoming doctors and engineers.",
      achievements: [
        { label: "Literacy Growth", val: "65%" },
        { label: "Vaccination", val: "100%" },
        { label: "Parent Meets", val: "Monthly" }
      ],
      locations: ["Ledhodih Village", "Tribal Belt"],
      nextGoal: "Expanding capacity to 100 students with new classrooms."
    }
  }
];

/* ========================================================================
   2. MAIN COMPONENT
   ======================================================================== */

export default function TribalEducationDetailed() {
  return (
    <div className="relative bg-slate-950 font-sans text-slate-200 selection:bg-[#1591b3] selection:text-white overflow-x-hidden">
      
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-[#1591b3]/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vh] bg-teal-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <HeroCarousel />
      <VisionSection />

      {/* PROGRAMS (Using the Advanced Bento Grid) */}
      <div className="relative py-16 md:py-24 space-y-24 md:space-y-40">
        {PROGRAMS.map((program, index) => (
          <ProgramStorySection key={program.id} program={program} index={index} />
        ))}
      </div>

      <ImpactStats />
      {/* --- CINEMATIC EMOTIONAL PEAK --- */}
      <div className="relative z-20 mb-16 md:mb-24">
        <Special />
      </div>
      <TimelineJourney />
      
      

      <CTASection />

    </div>
  );
}

/* ========================================================================
   SUB-COMPONENTS
   ======================================================================== */

// --- 1. HERO CAROUSEL ---
function HeroCarousel() {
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
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/20 to-slate-950 z-10" />

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 text-white font-bold tracking-widest text-xs mb-4 backdrop-blur-md"
        >
          <Sun className="w-4 h-4 text-[#1591b3]" /> NURTURING DREAMS IN NATURE
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.6 }} 
          className="text-[#1591b3] font-bold tracking-widest uppercase text-sm md:text-base mb-2"
        >
          Tribal Education Services
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-tight mb-8 drop-shadow-xl"
        >
          Roots of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-teal-400">Knowledge.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-lg md:text-2xl text-slate-200 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-md"
        >
          Bridging the gap for the children of tribal villages. Providing not just education, but a foundation of health, nutrition, and hope.
        </motion.p>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Our Schools</span>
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Breaking Barriers to <span className="text-[#1591b3]">Access</span>.
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            In remote tribal belts, children face multifaceted challenges. It isn't just about the lack of schools; it's about the lack of nutrition, healthcare, and resources that make learning possible.
          </p>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Our approach goes beyond the classroom walls to build a holistic ecosystem of support.
          </p>
          
          <div className="flex flex-wrap gap-4">
            {[
              "Holistic Curriculum", 
              "Daily Nutrition", 
              "Healthcare & Hygiene"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 bg-[#1591b3]/10 border border-[#1591b3]/30 rounded-full text-[#1591b3] font-bold text-sm">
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
          <div className="absolute inset-0 bg-[#1591b3] rounded-[2rem] rotate-3 opacity-20 blur-lg" />
          <img 
            src={Tbel4} 
            alt="Vision" 
            className="relative rounded-[2rem] shadow-2xl border border-white/10 w-full object-cover h-[400px] md:h-[500px]"
          />
          <div className="absolute -bottom-10 -left-10 bg-slate-900 p-6 rounded-2xl border border-white/10 shadow-xl max-w-xs hidden md:block">
            <Quote className="w-8 h-8 text-[#1591b3] mb-2" />
            <p className="text-slate-300 italic text-sm">"Potential is universal, opportunity is not."</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- 3. SCHOOL SECTION (With Bento Grid & Modal) ---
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
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-gradient-to-br from-[#1591b3] to-teal-600 flex items-center justify-center text-white shadow-lg shrink-0">
                <program.icon className="w-6 h-6 lg:w-7 lg:h-7" />
              </div>
              <span className="text-[#1591b3] font-bold tracking-widest uppercase text-xs lg:text-sm">{program.subtitle}</span>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 lg:mb-6">{program.title}</h2>
              <p className="text-slate-300 text-base lg:text-lg leading-relaxed">{program.description}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {program.stats.map((stat, i) => (
                <div key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-slate-300 text-xs lg:text-sm font-bold">
                  {stat}
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button 
                onClick={() => setShowModal(true)}
                className="relative z-30 group flex items-center gap-3 text-white font-bold text-xs lg:text-sm tracking-widest uppercase hover:gap-5 transition-all cursor-pointer"
              >
                <span className="border-b-2 border-[#1591b3] pb-1">See Full Impact</span> 
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-[#1591b3]" />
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
                 <div className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white"><Camera className="w-4 h-4" /></div>
                 <span className="text-white text-[10px] lg:text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">Classroom View</span>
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
              <div className="absolute inset-0 bg-[#1591b3]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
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

// --- IMPACT MODAL ---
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
          <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-black/50 rounded-full text-white hover:bg-[#1591b3] transition-colors">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
            <div className="flex items-center gap-2 md:gap-3 mb-2">
               <div className="p-1.5 md:p-2 bg-[#1591b3] rounded-lg"><program.icon className="w-4 h-4 md:w-5 md:h-5 text-white" /></div>
               <span className="text-[#1591b3] font-bold uppercase tracking-wider text-xs md:text-sm">{program.subtitle}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white">{program.title}</h2>
          </div>
        </div>

        <div className="p-6 md:p-12 space-y-10 md:space-y-12">
          
          {/* Detailed Overview & Story */}
          <div className="bg-[#1591b3]/10 rounded-2xl p-6 md:p-8 border border-[#1591b3]/10 relative overflow-hidden">
            <Quote className="absolute top-4 right-4 text-[#1591b3]/10 w-16 h-16 md:w-20 md:h-20" />
            <h3 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#1591b3]" /> Detailed Overview
            </h3>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed relative z-10 mb-6">
              {program.impactData.fullDescription}
            </p>

            <div className="border-t border-[#1591b3]/20 pt-6 mt-4">
              <h4 className="text-[#1591b3] text-xs font-bold uppercase tracking-widest mb-2">A Story of Change</h4>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed italic relative z-10 font-medium">
                "{program.impactData.story}"
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#1591b3]" /> Impact Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {program.impactData.achievements.map((item, i) => (
                <div key={i} className="p-4 md:p-6 bg-slate-800/40 rounded-2xl md:rounded-3xl border border-white/5 text-center hover:border-[#1591b3]/30 transition-colors">
                  <div className="text-2xl md:text-4xl font-black text-white mb-1 md:mb-2">{item.val}</div>
                  <div className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 border-t border-white/10 pt-8 md:pt-10">
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Map className="w-4 h-4 text-[#1591b3]" /> Active Locations
              </h4>
              <div className="flex flex-wrap gap-2">
                {program.impactData.locations.map((loc, i) => (
                  <span key={i} className="px-3 md:px-4 py-1 md:py-1.5 bg-slate-800 rounded-full text-slate-300 text-xs md:text-sm border border-white/5">{loc}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 md:mb-4 text-sm md:text-base">
                <Target className="w-4 h-4 text-teal-400" /> Goal for this year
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
    <section className="py-24 bg-gradient-to-r from-[#1591b3] to-teal-700 text-white my-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/20 relative z-10">
        {[
          { num: "110+", label: "Children Educated", icon: Users },
          { num: "35k+", label: "Meals Served", icon: Utensils },
          { num: "12+", label: "Medical Camps", icon: Stethoscope },
          { num: "150+", label: "School Kits", icon: Backpack }
        ].map((stat, i) => (
          <div key={i} className="px-4">
            <stat.icon className="mx-auto mb-4 text-white/80 w-6 h-6 md:w-8 md:h-8" />
            <h3 className="text-4xl md:text-5xl font-black text-white mb-1">{stat.num}</h3>
            <p className="text-white/80 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// FIX: Redesigned the Path of Progress Timeline to match previous aesthetics exactly
function TimelineJourney() {
  const steps = [
    { title: "Infrastructure Setup", desc: "Setting up basic classrooms and safe learning spaces in the village.", date: "Phase 01" },
    { title: "Enrollment & Trust", desc: "Building trust with tribal families to encourage sending children to school.", date: "Phase 02" },
    { title: "Holistic Integration", desc: "Introducing mid-day meals, hygiene kits, and regular health checkups.", date: "Phase 03" },
    { title: "Sustainable Growth", desc: "Expanding to digital literacy and higher education support.", date: "Phase 04" }
  ];

  return (
    <section className="container mx-auto px-6 py-24">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">The Path of Progress</h2>
        <p className="text-slate-400 text-lg italic">"Building a future, one step at a time."</p>
      </div>
      
      <div className="max-w-5xl mx-auto relative">
        {/* Center Line for Desktop / Left Line for Mobile */}
        <div className="absolute left-[19px] top-0 bottom-0 w-1 bg-gradient-to-b from-[#1591b3] to-slate-800 rounded-full md:left-1/2 md:-ml-0.5" />
        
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
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-4 border-[#1591b3] z-10 flex items-center justify-center shadow-[0_0_20px_rgba(21,145,179,0.5)]">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              
              {/* Content Card */}
              <div className="ml-16 md:ml-0 md:w-[45%] p-8 bg-slate-900 border border-white/10 rounded-2xl md:rounded-3xl hover:border-[#1591b3]/50 transition-colors shadow-lg relative group">
                <span className="text-[#1591b3] font-black text-xs uppercase tracking-widest mb-2 block">{step.date}</span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#1591b3] transition-colors">{step.title}</h3>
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
          <div className="hidden md:flex w-14 h-14 bg-[#1591b3]/20 rounded-full items-center justify-center shrink-0">
            <HeartHandshake className="w-7 h-7 text-[#1591b3]" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Join the <span className="text-[#1591b3]">Mission</span>.</h2>
            <p className="text-slate-400 text-sm md:text-base max-w-md">Your support provides books, meals, and medical care to children who dream of a better future.</p>
          </div>
        </div>

        {/* Right Side Buttons (Wrapped in Links) */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
          <Link to="/donate" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 bg-[#1591b3] hover:bg-[#12809e] text-white font-bold rounded-xl transition-all shadow-xl shadow-[#1591b3]/30 text-sm md:text-base whitespace-nowrap">
              Donate Now
            </button>
          </Link>
          <Link to="/volunteer" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 border-2 border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-colors text-sm md:text-base whitespace-nowrap">
              Volunteer
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}