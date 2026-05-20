import React, { useRef, useState, useEffect } from "react";
import { 
  motion, 
  useScroll, 
  useInView,
  AnimatePresence 
} from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Briefcase, Home, ArrowRight, CheckCircle2, 
  Sparkles, Target, ShieldCheck, Tent, 
  BookOpen, HeartHandshake, Users,
  Quote, Map, Camera, Layers, TrendingUp, Phone, Brain, X
} from "lucide-react";

// --- IMAGE IMPORTS ---
import YDeadd1 from "../../assets/YouthEmpowerment/Deadd/YDeadd1.webp";
import YDeadd2 from "../../assets/YouthEmpowerment/Deadd/YDeadd2.webp";
import YDeadd3 from "../../assets/YouthEmpowerment/Deadd/YDeadd3.webp";

import Yfood1 from "../../assets/YouthEmpowerment/Food/Yfood1.webp";
import Yfood2 from "../../assets/YouthEmpowerment/Food/Yfood2.webp";
import Yfood3 from "../../assets/YouthEmpowerment/Food/Yfood3.webp";
import Yfood4 from "../../assets/YouthEmpowerment/Food/Yfood4.webp";
import Yfood5 from "../../assets/YouthEmpowerment/Food/Yfood5.webp";
import Yfood6 from "../../assets/YouthEmpowerment/Food/Yfood6.webp";

import YMega1 from "../../assets/YouthEmpowerment/Mega/YMega1.webp";
import YMega2 from "../../assets/YouthEmpowerment/Mega/YMega2.webp";
import YMega3 from "../../assets/YouthEmpowerment/Mega/YMega3.webp";
import YMega4 from "../../assets/YouthEmpowerment/Mega/YMega4.webp";
import YMega5 from "../../assets/YouthEmpowerment/Mega/YMega5.webp";
import YMega6 from "../../assets/YouthEmpowerment/Mega/YMega6.webp";

import YSkill1 from "../../assets/YouthEmpowerment/Skill/YSkill1.webp";
import YSkill2 from "../../assets/YouthEmpowerment/Skill/YSkill2.webp";
import YSkill3 from "../../assets/YouthEmpowerment/Skill/YSkill3.webp";
import YSkill4 from "../../assets/YouthEmpowerment/Skill/YSkill4.webp";

import YTrain1 from "../../assets/YouthEmpowerment/Training/YTrain1.jpg";
import YTrain2 from "../../assets/YouthEmpowerment/Training/YTrain2.jpg";
import YTrain3 from "../../assets/YouthEmpowerment/Training/YTrain3.jpg";
import YTrain4 from "../../assets/YouthEmpowerment/Training/YTrain4.jpg";
import YTrain5 from "../../assets/YouthEmpowerment/Training/YTrain5.jpg";

import C1 from "../../assets/YouthEmpowerment/Camp/YC1.webp";
import C2 from "../../assets/YouthEmpowerment/Camp/YC2.webp";
import C3 from "../../assets/YouthEmpowerment/Camp/YC3.webp";
import C4 from "../../assets/YouthEmpowerment/Camp/YC4.webp";

/* ========================================================================
   1. DATA & CONTENT
   ======================================================================== */
const HERO_IMAGES = [
  YMega1,
  YMega2,
  YMega3,
  YMega4
];

const PROGRAMS = [
  {
    id: 1,
    title: "Skill Development",
    subtitle: "Vocational Training & Livelihood",
    icon: Briefcase,
    description: "The foundation provides skill-building programs aimed at equipping youths with the necessary expertise to thrive in various industries beyond coal mining.",
    stats: ["500+ Trained", "80% Placement Rate"],
    gallery: [YSkill1, YSkill2, YSkill3, YSkill4],
    impactData: {
      fullDescription: "Skill development training provided by the Seva Patra Foundation in Dhanbad aims to equip underprivileged youths with practical skills that enhance their employability and socio-economic prospects. This training encompasses both technical skills relevant to specific industries and soft skills such as communication, teamwork, and problem-solving. By focusing on skill enhancement, the NGO seeks to break the cycle of poverty by providing marginalized youths with the tools they need to secure sustainable employment and build better futures for themselves and their communities.",
      story: "Rohan, a 19-year-old from a miner's family, joined our 'Code for Coal' initiative. Within 6 months, he transitioned from a daily wager to a Junior Web Developer in Ranchi.",
      achievements: [
        { label: "Batches Completed", val: "12" },
        { label: "Women Enrolled", val: "45%" },
        { label: "Avg Salary Hike", val: "3x" }
      ],
      locations: ["Jharia", "Dhanbad City", "Sindri"],
      nextGoal: "Launch of AI & Data Entry advanced courses."
    }
  },
  {
    id: 2,
    title: "De-addiction & Rehab",
    subtitle: "Healing & Social Reintegration",
    icon: ShieldCheck,
    description: "Through a multifaceted approach encompassing seminars, thought-provoking dramas, and comprehensive awareness initiatives, we ignite a profound journey of self-discovery.",
    stats: ["50+ Camps Held", "200+ Lives Reclaimed"],
    gallery: [YDeadd1, YDeadd2, YDeadd3, YDeadd1],
    impactData: {
      fullDescription: "Seva Patra Foundation's dedication for transforming the lives of Dhanbad's youth through their de-addiction programs is truly commendable. Through a multifaceted approach encompassing seminars, thought-provoking dramas, and comprehensive awareness initiatives, Seva Patra doesn't just tackle addiction; they ignite a profound journey of self-discovery and empowerment. By instilling positive habits and fostering a culture of resilience, Seva Patra empowers individuals to reclaim control over their lives and break free from the shackles of substance dependency. Each program is a testament to their unwavering commitment to foster healthier lifestyles.",
      story: "Ankit struggled with addiction for 4 years. Through our 3-step rehab program, he is now 1 year sober and leads our peer-counseling group.",
      achievements: [
        { label: "Relapse Rate", val: "<15%" },
        { label: "Counseling Hrs", val: "5000+" },
        { label: "Families Counseled", val: "150+" }
      ],
      locations: ["Dhanbad Central", "Katras"],
      nextGoal: "Establishment of a permanent residential rehab center."
    }
  },
  {
    id: 3,
    title: "Camps and Outings",
    icon: Tent,
    subtitle: "Leadership & Worldview Expansion",
    description: "These experiences are not merely recreational; they are transformative journeys that imbue participants with valuable knowledge, skills, and perspectives.",
    stats: ["20+ Annual Trips", "1000+ Participants"],
    gallery: [C1, C2, C3, C4],
    impactData: {
      fullDescription: "Seva Patra Foundation's camps and outings for the youths of Dhanbad stand as a testament to their commitment to holistic development and enlightenment. Through a carefully curated blend of educational sessions, interactive workshops, and adventurous outings, Seva Patra creates a nurturing environment where youths can explore their potential, broaden their horizons, and cultivate a deeper understanding of themselves and the world around them. These camps serve as platforms for personal growth, fostering camaraderie, leadership skills, and a sense of community spirit.",
      story: "For many participants, the annual 'Himalaya Trek' is their first time leaving the district. It builds confidence that lasts a lifetime.",
      achievements: [
        { label: "Cities Visited", val: "15" },
        { label: "Student Leaders", val: "50+" },
        { label: "Cultural Exchanges", val: "10" }
      ],
      locations: ["Pan-India Tours"],
      nextGoal: "International exchange program for top performing scholars."
    }
  },
  {
    id: 4,
    title: "Training Programs",
    subtitle: "Hands-on Capacity Building",
    icon: Layers,
    description: "Through a dynamic blend of debates, seminars, thought-provoking dramas, and comprehensive awareness initiatives, we provide a transformative platform.",
    stats: ["200+ Workshops", "Industry Certified"],
    gallery: [YTrain1, YTrain2, YTrain3, YTrain4, YTrain5],
    impactData: {
      fullDescription: "Seva Patra Foundation's training programs for the youth of Dhanbad are a testament to their unwavering commitment to nurturing future leaders and change-makers. These programs go beyond conventional training; they are immersive experiences designed to ignite critical thinking, foster effective communication skills, and cultivate a sense of social responsibility among participants. With a focus on instilling positive habits and promoting holistic well-being, Seva Patra empowers youths to navigate life's challenges with resilience and integrity.",
      story: "Priya attended our intensive 4-week networking bootcamp. She is now the lead IT technician for a major regional logistics firm.",
      achievements: [
        { label: "Corporate Partners", val: "15+" },
        { label: "Certifications Issued", val: "1,200+" },
        { label: "Workshop Hours", val: "8,000+" }
      ],
      locations: ["Dhanbad Tech Hub", "Bokaro"],
      nextGoal: "Establish a permanent center of excellence for IT training."
    }
  },
  {
    id: 5,
    title: "Mental Wellness Program",
    subtitle: "Inner Peace & Resilience",
    icon: Brain,
    description: "Rooted in the timeless practices of Yoga and Meditation, the foundation fosters a sanctuary for inner peace and self-discovery.",
    stats: ["100+ Sessions", "500+ Beneficiaries"],
    gallery: [YMega3, YMega2, C1, YTrain1],
    impactData: {
      fullDescription: "Seva Patra Foundation stands as a beacon of hope and support for the vibrant youths of Dhanbad, weaving a tapestry of mental wellness programs that resonate with empowerment and resilience. Through Lifestyle training, it equips the youth with invaluable tools to navigate life's challenges with grace and fortitude. Motivational seminars ignite the spark of inspiration, lighting the path towards personal growth and fulfillment. Engaging dramas serve as mirrors, reflecting the complexities of the human experience while nurturing empathy and understanding. Awareness initiatives dismantle stigma, fostering a culture of open dialogue and acceptance.",
      story: "After losing his job, Manish fell into severe depression. Our 8-week mindfulness and counseling workshop helped him regain focus and secure a new role.",
      achievements: [
        { label: "Therapists Engaged", val: "10+" },
        { label: "Workshops Held", val: "150+" },
        { label: "Positive Feedback", val: "95%" }
      ],
      locations: ["Dhanbad Youth Center", "Local Schools"],
      nextGoal: "Launch a 24/7 youth mental health hotline."
    }
  },
  {
    id: 6,
    title: "Education & Scholarships",
    icon: BookOpen,
    subtitle: "Academic Support & Mentorship",
    description: "With Educational Workshops that ignite curiosity and foster a love for learning, the foundation empowers young minds to reach for the stars.",
    stats: ["100+ Scholars", "100% Pass Rate"],
    gallery: [YMega6, YSkill3, YTrain2, YTrain3],
    impactData: {
      fullDescription: "Seva Patra Foundation emerges as a beacon of hope and opportunity for the underprivileged youths of Dhanbad, extending a hand of support through its transformative education and scholarship initiatives. Through personalized Career Counseling, it guides them towards paths that resonate with their passions and aspirations, unlocking doors to a brighter future. Seva Patra's commitment to education transcends mere academics; it instills confidence, resilience, and a sense of purpose in every student it touches. By providing scholarships, it not only alleviates financial burdens but also nurtures dreams, turning obstacles into stepping stones towards success.",
      story: "Sunita, daughter of a daily wage laborer, cleared NEET with our coaching support. She is now pursuing MBBS and plans to serve her village.",
      achievements: [
        { label: "JEE/NEET Qualifiers", val: "25" },
        { label: "Dropouts Returned", val: "200+" },
        { label: "Books Distributed", val: "5000+" }
      ],
      locations: ["Coaching Centers in 3 Districts"],
      nextGoal: "Digital library access for every village center."
    }
  },
  {
    id: 7,
    title: "Fooding and Lodging",
    icon: Home,
    subtitle: "Basic Needs & Security",
    description: "Offering more than just sustenance through its compassionate provision of food and lodging at its youth center.",
    stats: ["300+ Daily Meals", "Safe Housing"],
    gallery: [Yfood1, Yfood2, Yfood3, Yfood4, Yfood5],
    impactData: {
      fullDescription: "Seva Patra Foundation emerges as a guiding light for the underprivileged youths of Dhanbad, offering more than just sustenance through its compassionate provision of food and lodging at its youth center. Beyond the basic necessities, the center serves as a nurturing sanctuary where individuals find solace, support, and a sense of belonging. With warm meals and safe accommodations, Seva Patra provides not just nourishment for the body but also nourishment for the soul. Within its walls, friendships are forged, dreams are nurtured, and spirits are uplifted. Each meal becomes a symbol of hope, each bed a refuge from life's storms.",
      story: "Rahul found a home with us after losing his parents. Today, he is healthy, happy, and the captain of our football team.",
      achievements: [
        { label: "Meals Served/Year", val: "100k+" },
        { label: "Malnutrition Reduced", val: "60%" },
        { label: "Shelter Capacity", val: "50 Beds" }
      ],
      locations: ["Dhanbad Youth Center"],
      nextGoal: "Solar-powered kitchen to serve 1000 meals daily."
    }
  }
];

/* ========================================================================
   2. MAIN COMPONENT
   ======================================================================== */

export default function YouthEmpowermentDetailed() {
  return (
    <div className="relative bg-slate-950 font-sans text-slate-200 selection:bg-[#1591b3] selection:text-white">
      
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="absolute top-0 right-0 w-[60vw] h-[60vh] blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vh] bg-teal-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <HeroCarousel />
      <VisionSection />

      {/* PROGRAMS (Using Grid) */}
      <div className="relative py-16 md:py-24 space-y-24 md:space-y-40">
        {PROGRAMS.map((program, index) => (
          <StorybookSection key={program.id} program={program} index={index} />
        ))}
      </div>

      <ImpactStats />
      <JourneyTimeline />
      <CTASection />

    </div>
  );
}

/* ========================================================================
   SUB-COMPONENTS
   ======================================================================== */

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
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/10 via-slate-950/20 to-slate-900/90 z-10" />
      
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.5 }} 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 text-white font-bold tracking-widest text-xs mb-4 backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4 text-[#1591b3]" /> EMPOWERING THE FUTURE
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.6 }} 
          className="text-[#1591b3] font-bold tracking-widest uppercase text-sm md:text-base mb-2"
        >
          Youth Empowerment Services
        </motion.p>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.7 }} 
          className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-tight mb-8 drop-shadow-xl"
        >
          Rise Above <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-teal-400">The Dust.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 1 }} 
          className="text-lg md:text-2xl text-slate-200 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-md"
        >
          In the heart of the Coal City, we are mining something far more precious than coal: <span className="text-white font-bold underline decoration-[#1591b3]">Human Potential.</span>
        </motion.p>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 2, repeat: Infinity }} 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
        <ArrowRight className="w-5 h-5 rotate-90" />
      </motion.div>
    </section>
  );
}

function VisionSection() {
  return (
    <section className="container mx-auto px-6 py-24 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">Transforming <span className="text-[#1591b3]">Lives</span>, <br/> Building <span className="text-teal-400">Generations</span>.</h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">Seva Patra Foundation is more than an NGO; we are a family of IIT & NIT alumni dedicated to giving back. In Dhanbad, where the allure of coal mines often steals childhoods, we offer an alternative path paved with education, skills, and dignity.</p>
          <div className="flex flex-wrap gap-4">{["Holistic Growth", "Skill & Career", "Emotional Well-being"].map((item, i) => (<div key={i} className="flex items-center gap-2 px-4 py-2 bg-[#1591b3]/10 border border-[#1591b3]/30 rounded-full text-[#1591b3] font-bold text-sm"><CheckCircle2 className="w-4 h-4" /> {item}</div>))}</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
          <div className="absolute inset-0 bg-[#1591b3] rounded-[2rem] rotate-3 opacity-20 blur-lg" />
          <img src={YMega4} alt="Vision" className="relative rounded-[2rem] shadow-2xl border border-white/10 w-full" />
        </motion.div>
      </div>
    </section>
  );
}

function ImpactStats() {
  return (
    <section className="py-24 bg-gradient-to-r from-[#1591b3] to-teal-700 text-white my-20 relative overflow-hidden ">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/20">
          {[{ num: "500+", label: "Youths Trained", icon: Users }, { num: "50+", label: "De-addiction Camps", icon: ShieldCheck }, { num: "100%", label: "Placement Support", icon: Briefcase }, { num: "24/7", label: "Helpline Active", icon: Phone }].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="px-4">
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-white/80" />
              <h3 className="text-5xl md:text-6xl font-black mb-2">{stat.num}</h3>
              <p className="text-white/80 font-bold uppercase tracking-widest text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyTimeline() {
  const steps = [{ title: "Identification", desc: "Our field team identifies vulnerable youths in mining zones through surveys and community meets.", date: "Step 01" }, { title: "Counseling & Enrollment", desc: "We provide one-on-one counseling to understand their aspirations and enroll them in suitable programs.", date: "Step 02" }, { title: "Holistic Training", desc: "A rigorous 6-month regimen including skills training, yoga, therapy, and soft skills.", date: "Step 03" }, { title: "Empowerment", desc: "Placement in sustainable jobs, scholarships for higher ed, or support for micro-entrepreneurship.", date: "Step 04" }];
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="text-center mb-24"><h2 className="text-4xl md:text-5xl font-bold text-white mb-6">The Journey of Change</h2><p className="text-slate-400 text-lg">Transforming a life is a process, not an event.</p></div>
      <div className="max-w-5xl mx-auto relative">
        <div className="absolute left-[19px] top-0 bottom-0 w-1 bg-gradient-to-b from-[#1591b3] to-slate-800 rounded-full md:left-1/2 md:-ml-0.5" />
        <div className="space-y-20">
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className={`relative flex items-center md:justify-between ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-4 border-[#1591b3] z-10 flex items-center justify-center shadow-[0_0_20px_#1591b3]"><div className="w-3 h-3 bg-white rounded-full" /></div>
              <div className="ml-16 md:ml-0 md:w-[45%] p-8 bg-slate-900 border border-white/10 rounded-2xl hover:border-[#1591b3]/50 transition-colors shadow-lg relative group">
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

// FIX: Completely redesigned horizontal CTA with minimal height
function CTASection() {
  return (
    <section className="py-8 md:py-12 px-4 md:px-6 mb-16">
      <div className="max-w-6xl mx-auto bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl md:rounded-[2rem] p-6 md:p-8 lg:p-10 border border-white/10 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        
        {/* Left Side Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 text-center md:text-left">
          <div className="hidden md:flex w-14 h-14 bg-[#1591b3]/20 rounded-full items-center justify-center shrink-0">
            <HeartHandshake className="w-7 h-7 text-[#1591b3]" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Create a Future.</h2>
            <p className="text-slate-300 text-sm md:text-base max-w-md">Your support provides the tools and education needed to break the cycle of poverty.</p>
          </div>
        </div>
        
        {/* Right Side Buttons */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
          <Link to="/donate" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 bg-[#1591b3] hover:bg-[#12809e] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#1591b3]/30 text-sm md:text-base whitespace-nowrap">Donate Now</button>
          </Link>
          <Link to="/volunteer" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 bg-white/5 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-colors text-sm md:text-base whitespace-nowrap">Volunteer</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================
   3. IMPROVED STORYBOOK SECTION
   ======================================================================== */

function StorybookSection({ program, index }) {
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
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
              {/* FIX: Raised z-index to ensure clickability */}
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
            
            {/* Main Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="row-span-2 relative rounded-2xl lg:rounded-[2rem] overflow-hidden group border border-white/10"
            >
              <img src={program.gallery[0]} alt="Main" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 flex items-center gap-2">
                 <div className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white"><Camera className="w-4 h-4" /></div>
                 <span className="text-white text-[10px] lg:text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">Field Action</span>
              </div>
            </motion.div>

            {/* Top Right Image */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl lg:rounded-[2rem] overflow-hidden group border border-white/10"
            >
              <img src={program.gallery[1]} alt="Top" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-[#1591b3]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>

            {/* Bottom Right Split */}
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 animate={isInView ? { opacity: 1, y: 0 } : {}}
                 transition={{ duration: 0.8, delay: 0.4 }}
                 className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group"
               >
                 <img src={program.gallery[2]} alt="Small 1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 animate={isInView ? { opacity: 1, y: 0 } : {}}
                 transition={{ duration: 0.8, delay: 0.5 }}
                 className="relative rounded-xl lg:rounded-[1.5rem] overflow-hidden border border-white/10 group"
               >
                 <img src={program.gallery[3] || program.gallery[0]} alt="Small 2" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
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

  // FIX: Lock body scroll when modal is open to prevent awkward background scrolling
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
      // Ensures the modal sits on top of absolutely everything
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-white/10 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl no-scrollbar"
      >
        <div className="relative h-48 md:h-64 overflow-hidden shrink-0">
          <img src={program.gallery[0]} className="w-full h-full object-cover" alt="Detail Header" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-black/50 rounded-full text-white hover:bg-[#1591b3] transition-colors"
          >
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
          
          {/* Detailed Overview */}
          <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 relative overflow-hidden">
            <Quote className="absolute top-4 right-4 text-white/5 w-16 h-16 md:w-20 md:h-20" />
            <h3 className="text-lg md:text-xl font-bold text-white mb-4">Detailed Overview</h3>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed relative z-10 mb-6">
              {program.impactData.fullDescription}
            </p>

            <div className="border-t border-white/10 pt-6 mt-4">
              <h4 className="text-[#1591b3] text-xs font-bold uppercase tracking-widest mb-2">A Story of Change</h4>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed italic relative z-10 font-medium">
                "{program.impactData.story}"
              </p>
            </div>
          </div>

          {/* Metrics Section */}
          <div>
            <h3 className="flex items-center gap-2 text-lg md:text-xl font-bold text-white mb-6">
              <TrendingUp className="w-5 h-5 text-[#1591b3]" /> Impact Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {program.impactData.achievements.map((item, i) => (
                <div key={i} className="p-4 md:p-6 bg-slate-800/50 rounded-2xl border border-white/5 text-center hover:border-[#1591b3]/30 transition-colors">
                  <div className="text-2xl md:text-3xl font-black text-white mb-1 md:mb-2">{item.val}</div>
                  <div className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-wider">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Info */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 border-t border-white/10 pt-8">
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 text-sm md:text-base">
                <Map className="w-4 h-4 text-[#1591b3]" /> Active Locations
              </h4>
              <div className="flex flex-wrap gap-2">
                {program.impactData.locations.map((loc, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs md:text-sm">
                    {loc}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-3 text-sm md:text-base">
                <Target className="w-4 h-4 text-teal-400" /> Goal for this year
              </h4>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                {program.impactData.nextGoal}
              </p>
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
}