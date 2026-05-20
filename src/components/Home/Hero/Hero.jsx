import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Images
import Hero1 from "../../../assets/Home/Hero1.webp";
import Hero2 from "../../../assets/Home/Hero2.webp";
import Hero3 from "../../../assets/Home/Hero3.webp";
import Hero4 from "../../../assets/Home/Hero4.webp";
import Hero5 from "../../../assets/Home/Hero5.webp";
import Hero7 from "../../../assets/Home/Hero7.webp";

import {
  Heart,
  Users,
  CheckCircle,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";

const HERO_IMAGES = [Hero1, Hero2, Hero3, Hero4, Hero5, Hero7];

export default function Hero() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % HERO_IMAGES.length),
      5000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    // Replaced invalid pt-15 with pt-24 (for mobile navbar clearance) and lg:pt-0 for desktop centering
    <section className="relative min-h-screen bg-slate-900 overflow-hidden flex items-center pt-24 pb-12 lg:pt-30 lg:pb-30">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        {HERO_IMAGES.map((img, i) => (
          <motion.img
            key={i}
            src={img}
            className="absolute inset-0 w-full h-full object-cover"
            animate={{
              opacity: i === index ? 1 : 0,
              scale: i === index ? 1.05 : 1.15,
            }}
            transition={{ duration: 1.5 }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 lg:from-slate-950/50 via-slate-900/60 lg:via-slate-900/40 to-slate-800/40 lg:to-slate-800/30" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        
        {/* LEFT */}
        <div className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#1591b3]/10 border border-[#1591b3]/30 backdrop-blur mb-6">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1591b3]" />
            <span className="text-sky-200 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
              Reg. Section 8 Non-Profit
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-4 sm:mb-6">
            Helping each other,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-sky-300 to-cyan-200">
              Making the world better.
            </span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-300/90 max-w-lg mx-auto lg:mx-0 mb-8">
            Founded by alumni of IITs and NITs, Seva Patra empowers children,
            women, and youth through education, healthcare, and rural
            development.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
            <button onClick={()=>navigate("/projects")} className="flex items-center gap-2 border-b border-[#1591b3]/50 text-white hover:text-[#1591b3] transition pb-1">
              View Our Projects <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 text-[10px] sm:text-xs uppercase text-white/60">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-[#1591b3]" />
                100% Transparent
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3 text-[#1591b3]" />
                Volunteer Driven
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative max-w-md mx-auto w-full mt-6 lg:mt-0">
          <div className="absolute inset-0 bg-[#1591b3]/20 blur-3xl rounded-full pointer-events-none" />
          <DonationCard />
        </div>
      </div>
    </section>
  );
}

/* DONATION CARD */
function DonationCard() {
  const amounts = [500, 1000, 2000, 5000, 7000, 10000];
  const [amount, setAmount] = useState(2000);
  const [custom, setCustom] = useState("");
  const navigate = useNavigate(); 

  return (
    <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] overflow-hidden shadow-2xl">
      
      <div className="p-5 sm:p-6 text-center border-b border-white/10">
        
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
          Winter Clothes Distribution
        </h3>
        <p className="text-slate-300/70 text-xs sm:text-sm">
          Help provide warmth to those in need.
        </p>
      </div>

      <div className="p-5 sm:p-6 space-y-4 sm:space-y-5">
        
        {/* Adjusted to 2 columns on very small screens, 3 on slightly larger ones */}
        <div className="grid grid-cols-2 min-[350px]:grid-cols-3 gap-2 sm:gap-3">
          {amounts.map((v) => (
            <button
              key={v}
              onClick={() => {
                setAmount(v);
                setCustom("");
              }}
              className={`py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-bold border transition-colors ${
                amount === v
                  ? "bg-gradient-to-br from-teal-500 to-[#1591b3] border-[#1591b3] text-white"
                  : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              ₹{v}
            </button>
          ))}
        </div>

        <div className="flex items-center bg-black/20 border border-white/10 rounded-xl px-4 focus-within:border-[#1591b3]/50 transition-colors">
          <span className="text-white/40 font-semibold mr-2 text-sm sm:text-base">₹</span>
          <input
            type="number"
            placeholder="Other Amount"
            value={custom}
            onChange={(e) => {
              setCustom(e.target.value);
              setAmount(null);
            }}
            className="w-full bg-transparent py-3 sm:py-4 text-sm sm:text-base text-white focus:outline-none placeholder-white/30"
          />
        </div>

        <button className="w-full bg-white text-slate-900 py-3.5 sm:py-4 rounded-xl font-extrabold hover:scale-[1.02] active:scale-[0.98] transition-transform" onClick={()=>navigate("/donate")}>
          <span className="flex items-center justify-center gap-2 text-sm sm:text-base">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-[#1591b3] fill-[#1591b3]/20" />
            Donate ₹{amount || custom || "0"}
          </span>
        </button>

        <p className="text-center text-[9px] sm:text-[10px] uppercase text-white/40 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3 h-3" /> Secure Payment Gateway
        </p>
      </div>
    </div>
  );
}