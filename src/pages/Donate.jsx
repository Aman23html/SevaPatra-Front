import React, { useState } from "react";
import { 
  motion, 
  useMotionTemplate, 
  useMotionValue 
} from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Heart, BookOpen, Utensils, Waves, 
  Leaf, Flower2, ArrowRight, Zap, 
  CheckCircle2, Gift, Users, 
  Calculator, Coins, ShieldCheck, CreditCard
} from "lucide-react";

// ========================================================================
// 1. LOCAL IMAGE IMPORTS
// ========================================================================
import Fd1 from "../assets/FoodCloth/Fooddist/Fd1.webp";          // Free Food
import Tled2 from "../assets/Trible/Ledhodih/Tled2.webp";         // Tribal Education
import YSkill1 from "../assets/YouthEmpowerment/Skill/YSkill1.webp"; // Youth Skills
import ctd2 from "../assets/Crafting/ctd2.webp";                  // Women Empowerment (Sewing/Crafting)
import nd3 from "../assets/Natdisast/nd3.webp";                   // Disaster Relief
import env1 from "../assets/Environment/env1.webp";               // Plant Trees

/* ========================================================================
   2. CAUSE DATA & LOGIC
   ======================================================================== */

const CAUSES = [
  {
    id: "food",
    title: "Free Food Program",
    subtitle: "End Hunger",
    icon: Utensils,
    color: "orange",
    gradient: "from-orange-500 to-red-600",
    shadow: "shadow-orange-500/20",
    unitCost: 25, 
    unitName: "Meals Served",
    image: Fd1,
    link: "/projects/essentials",
    desc: "Your contribution provides hot, nutritious meals to the homeless and hungry in tribal belts."
  },
  {
    id: "tribal",
    title: "Tribal Education",
    subtitle: "Sponsor a Child",
    icon: BookOpen,
    color: "emerald",
    gradient: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-500/20",
    unitCost: 1200, 
    unitName: "Month(s) of Education",
    image: Tled2,
    link: "/projects/tribal-education",
    desc: "Cover tuition, books, and stationery for a tribal child. Bridge the gap between potential and opportunity."
  },
  {
    id: "youth",
    title: "Youth Skill Training",
    subtitle: "Create Livelihood",
    icon: Zap,
    color: "cyan",
    gradient: "from-cyan-500 to-blue-600",
    shadow: "shadow-cyan-500/20",
    unitCost: 5000, 
    unitName: "Youths Trained",
    image: YSkill1,
    link: "/projects/youth-empowerment",
    desc: "Sponsor vocational training in computers or technical trades to ensure sustainable employment."
  },
  {
    id: "women",
    title: "Women Empowerment",
    subtitle: "Self Reliance",
    icon: Flower2,
    color: "fuchsia",
    gradient: "from-fuchsia-500 to-purple-600",
    shadow: "shadow-fuchsia-500/20",
    unitCost: 8000, 
    unitName: "Micro-Businesses",
    image: ctd2,
    link: "/projects/women-empowerment",
    desc: "Provide tools like sewing machines or capital to help women start their own small businesses."
  },
  {
    id: "disaster",
    title: "Disaster Relief",
    subtitle: "Emergency Fund",
    icon: Waves,
    color: "rose",
    gradient: "from-rose-500 to-red-600",
    shadow: "shadow-rose-500/20",
    unitCost: 1500, 
    unitName: "Emergency Kits",
    image: nd3,
    link: "/projects/disaster-relief",
    desc: "Stockpile emergency supplies like blankets, dry food, and medicines for rapid deployment."
  },
  {
    id: "eco",
    title: "Plant Trees",
    subtitle: "Go Green",
    icon: Leaf,
    color: "lime",
    gradient: "from-lime-500 to-green-600",
    shadow: "shadow-lime-500/20",
    unitCost: 150, 
    unitName: "Trees Planted",
    image: env1,
    link: "/projects/environment",
    desc: "Combat deforestation. We plant, protect, and water saplings until they become self-sustaining trees."
  }
];

/* ========================================================================
   3. MAIN COMPONENT
   ======================================================================== */

export default function DonateAdvanced() {
  return (
    <div className="relative min-h-screen bg-slate-950 font-sans text-slate-200 selection:bg-amber-500 selection:text-white overflow-x-hidden">
      
      {/* Background FX */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="absolute top-0 right-0 w-[80vw] md:w-[60vw] h-[60vh] bg-amber-900/10 blur-[150px] rounded-full mix-blend-screen animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[80vw] md:w-[60vw] h-[60vh] bg-indigo-900/10 blur-[150px] rounded-full mix-blend-screen animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-20 md:py-28 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 md:py-2 rounded-full border border-amber-500/30 bg-amber-900/10 text-amber-400 font-bold tracking-widest text-[10px] md:text-xs mb-6 backdrop-blur-md"
          >
            <Gift className="w-3.5 h-3.5 md:w-4 md:h-4" /> THE IMPACT MARKETPLACE
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tight mb-4 md:mb-6 leading-tight"
          >
            Invest in <br className="hidden sm:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">
              Change.
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-slate-400 font-light leading-relaxed px-4"
          >
            Select a cause below. Use the slider to see exactly what your contribution will achieve. 
            100% transparency, direct impact.
          </motion.p>
        </div>

        {/* LIVE TICKER */}
        <LiveTicker />

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-16">
          {CAUSES.map((cause, index) => (
            <CalculatorCard key={cause.id} data={cause} index={index} />
          ))}
        </div>

        {/* BOTTOM TRUST BAR */}
        <TrustFooter />

      </div>
    </div>
  );
}

/* ========================================================================
   4. CALCULATOR CARD (Advanced Fintech Design)
   ======================================================================== */

function CalculatorCard({ data, index }) {
  const [amount, setAmount] = useState(data.unitCost * 5); // Default to 5x impact
  const impactValue = Math.floor(amount / data.unitCost);
  
  // 3D Spotlight Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - left - width / 2);
    y.set(e.clientY - top - height / 2);
  };

  const handlePresetClick = (multiplier) => {
    setAmount(data.unitCost * multiplier);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className={`group relative rounded-[2.5rem] bg-slate-900 border border-white/10 overflow-hidden flex flex-col transition-all duration-500 hover:shadow-2xl ${data.shadow} hover:-translate-y-1 transform-gpu`}
    >
      {/* Dynamic Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-10 hidden md:block"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(255,255,255,0.06), transparent 80%)`,
        }}
      />

      {/* --- CLICKABLE HEADER & INFO (Leads to Respective Page) --- */}
      <Link to={data.link} className="block relative z-20 flex-shrink-0 cursor-pointer">
        {/* Taller, Better Visible Image */}
        <div className="relative h-56 md:h-64 overflow-hidden">
          {/* Softer gradient to allow image to pop */}
          <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent z-10`} />
          <img 
            src={data.image} 
            alt={data.title} 
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 filter md:grayscale-[30%] md:group-hover:grayscale-0 transform-gpu"
          />
          
          <div className={`absolute -bottom-6 left-6 md:left-8 z-20 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center shadow-xl group-hover:bg-gradient-to-br ${data.gradient} transition-all duration-500`}>
            <data.icon className={`w-6 h-6 md:w-7 md:h-7 text-slate-400 group-hover:text-white transition-colors duration-500`} />
          </div>
        </div>

        {/* Text Info */}
        <div className="px-6 md:px-8 pt-10 md:pt-12 pb-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
              {data.title}
            </h3>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors duration-300" />
          </div>
          <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
            {data.subtitle}
          </p>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed h-10 md:h-12 line-clamp-2">
            {data.desc}
          </p>
        </div>
      </Link>

      {/* --- INTERACTIVE DONATION MODULE --- */}
      <div className="px-6 md:px-8 pb-6 md:pb-8 flex-1 flex flex-col justify-end z-20">
        <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-5 border border-white/5 group-hover:border-white/20 transition-colors shadow-inner">
          
          {/* Smart Presets */}
          <div className="flex gap-2 mb-5">
            {[1, 5, 10].map((multiplier) => (
              <button 
                key={multiplier}
                onClick={() => handlePresetClick(multiplier)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  amount === data.unitCost * multiplier 
                    ? `bg-gradient-to-r ${data.gradient} text-white shadow-lg` 
                    : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {multiplier}x Impact
              </button>
            ))}
          </div>

          {/* Amount Input */}
          <div className="flex justify-between items-center mb-4 bg-slate-900 rounded-xl p-3 border border-slate-800">
             <span className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wide">Enter Amount</span>
             <div className="flex items-center text-white font-mono font-bold text-lg md:text-xl">
               ₹ 
               <input 
                 type="number" 
                 value={amount}
                 onChange={(e) => setAmount(Number(e.target.value) || 0)}
                 className="bg-transparent w-24 text-right focus:outline-none text-white ml-1 placeholder-slate-700"
                 placeholder="0"
               />
             </div>
          </div>
          
          {/* Advanced Glowing Slider */}
          <div className="relative w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2 shadow-inner">
            <div 
              className={`absolute top-0 left-0 h-full bg-gradient-to-r ${data.gradient} transition-all duration-200 ease-out`}
              style={{ width: `${Math.min(100, (amount / (data.unitCost * 50)) * 100)}%` }}
            />
            <input 
              type="range" 
              min={data.unitCost} 
              max={data.unitCost * 50} 
              step={data.unitCost}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          {/* Impact Output */}
          <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
             <div className="flex flex-col">
                <span className="text-[9px] md:text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Guaranteed Impact</span>
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-slate-600" />
                  <span className={`text-base md:text-lg font-black bg-gradient-to-r ${data.gradient} bg-clip-text text-transparent drop-shadow-sm leading-none`}>
                     {impactValue} <span className="text-sm font-bold">{data.unitName}</span>
                  </span>
                </div>
             </div>
          </div>
        </div>

        {/* "Pay Now" Action Button -> Routes to checkout */}
        <Link to={`/checkout?cause=${data.id}&amount=${amount}`} className="block w-full mt-4">
          <button className="w-full py-4 rounded-xl font-bold text-sm uppercase tracking-widest border border-white/10 hover:border-transparent text-white transition-all duration-300 relative overflow-hidden group/btn shadow-lg bg-white/5">
            <div className={`absolute inset-0 bg-gradient-to-r ${data.gradient} opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300`} />
            <span className="relative z-10 flex items-center justify-center gap-2">
              <CreditCard className="w-4 h-4" /> Pay Now
            </span>
          </button>
        </Link>

      </div>
    </motion.div>
  );
}

/* ========================================================================
   5. LIVE TICKER COMPONENT (Optimized)
   ======================================================================== */
function LiveTicker() {
  const feedItems = [
    "Rahul donated ₹2,500 for Food", 
    "Priya sponsored a Child's Education", 
    "Amit gifted 10 Blankets", 
    "Anonymous donated ₹50,000",
    "Sara sponsored a Sewing Machine"
  ];

  return (
    <div className="w-full max-w-4xl mx-auto overflow-hidden bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full py-2.5 relative flex items-center shadow-2xl">
      <div className="absolute left-0 w-16 md:w-24 h-full bg-gradient-to-r from-slate-950 to-transparent z-10" />
      <div className="absolute right-0 w-16 md:w-24 h-full bg-gradient-to-l from-slate-950 to-transparent z-10" />
      
      <div className="flex gap-2 items-center px-4 md:px-6 border-r border-white/10 shrink-0 z-20 bg-slate-900/80">
         <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
         <span className="text-[10px] md:text-xs font-bold text-green-500 uppercase tracking-widest">Live Feed</span>
      </div>

      <div className="flex whitespace-nowrap px-4 animate-marquee">
        {[...feedItems, ...feedItems].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-slate-400 text-xs md:text-sm mx-6">
             <Coins className="w-3.5 h-3.5 text-amber-500" />
             <span>{item}</span>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
}

/* ========================================================================
   6. TRUST FOOTER
   ======================================================================== */
function TrustFooter() {
  return (
    <div className="mt-20 md:mt-28 border-t border-white/10 pt-10 md:pt-12 flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-center md:text-left opacity-80 hover:opacity-100 transition-opacity">
      <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 justify-center md:justify-start">
        <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
          <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-emerald-500" />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm md:text-base">100% Secure</h4>
          <p className="text-slate-500 text-[10px] md:text-xs mt-0.5">256-bit SSL Encrypted Payments</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 justify-center md:justify-start">
        <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
          <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm md:text-base">Tax Benefits</h4>
          <p className="text-slate-500 text-[10px] md:text-xs mt-0.5">80G Certificate for all donors</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 justify-center md:justify-start">
        <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20">
          <Users className="w-6 h-6 md:w-8 md:h-8 text-purple-500" />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm md:text-base">Transparency</h4>
          <p className="text-slate-500 text-[10px] md:text-xs mt-0.5">Monthly impact reports sent to you</p>
        </div>
      </div>
    </div>
  );
}