import React, { useMemo } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Quote, Star, ShieldCheck, Sparkles } from "lucide-react";

// --- IMAGES ---
import Durgesh from "../../assets/Testinomial/Dergesh.webp";
import Mukund from "../../assets/Testinomial/Mukund.webp";
import Rajat from "../../assets/Testinomial/Rajat.webp";
import Sourav from "../../assets/Testinomial/Sourav.webp";

/* ---------------- DATA ---------------- */
const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajat Anand",
    role: "Manager • IOCL",
    image: Rajat,
    quote: `Inspired by Swami Vivekananda's timeless words, "So long as the millions live in hunger and ignorance, I hold every man a ,traitor, who having been educated at their expense, pay not the least heed to them", this organisation, Seva Patra Foundation, is doing remarkable social work. I am immensely impressed by the commitment of Seva Patra and its dedicated volunteers. Seva Patra is an organization comprised of individuals educated at premier institutes of the country, who are passionately engaged in genuine social work. Their efforts towards alleviating hunger and providing education are commendable, and I wholeheartedly support their cause. My best wishes go out to Seva Patra for their continued growth and impact in creating positive change in our society.`,
    rating: 5
  },
  {
    id: 2,
    name: "Mukund Madhav",
    role: "Lead Engineer • Tata",
    image: Mukund,
    quote: "I feel humbled and my heart gets filled with gratitude for Seva Patra Foundation for the valuable contribution they are doing to the society through their volunteers. We are living at time when everyone just looks their own personal motives and gains, these selfless volunteers of Seva Patra are lending their helping hands to our most marginalised brothers and sisters by providing them education and basic needs. I'm very delighted to be part of Seva Patra Foundation.",
    rating: 5
  },
  {
    id: 3,
    name: "Dr. Kumar Sourav",
    role: "Researcher • Postdoc",
    image: Sourav,
    quote: "I am continually inspired by the profound impact and dedicated efforts of the Seva Patra Foundation on the lives of tribal children and underprivileged communities in Dhanbad. Their unwavering commitment to provide education, nutrition, and empowerment addresses immediate needs and lays a strong foundation for sustainable growth and development. Being an insignificant supporter, I am reassured that every contribution is an investment in a brighter, more equitable future. I feel privileged to support the Seva Patra Foundation and wholeheartedly encourage others to join their noble mission.",
    rating: 5
  },
  {
    id: 4,
    name: "Durgesh Sonwal",
    role: "Faculty • JEE",
    image: Durgesh,
    quote: "From my childhood I have been wanting to help those people who don't even get full time meal. Seva patra foundation has given me this chance. As I don't get time to directly serve the people but I can help with money. Thank you seva patra.",
    rating: 5
  },
  {
    id: 5,
    name: "Rajesh Kumar",
    role: "Alumni • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "Seva Patra's work goes beyond simply providing food. They invest in a brighter future. By equipping children with the resources they need to succeed in school, they empower them to break the cycle of poverty. They plant the seeds of hope and pave the way for a more educated and prosperous generation.",
    rating: 5
  },
  {
    id: 6,
    name: "VAIBHAV GUPTA SIR",
    role: "Alumni • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "Seva Patra has picked up a noble cause. As a community member I can confidently say their dedication to ending child hunger is unparalleled. The smiles on the children's faces and the newfound hope in their hearts speak volumes about the difference being made. I am deeply grateful for their commitment and proud to support such a compassionate cause.",
    rating: 5
  },
  {
    id: 7,
    name: "SATYAJEET DASH",
    role: "Research scholar • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "I am happy to be a part of SEVA PATRA Foundation for their unwavering dedicatihon to improving the lives of countless individuals. Their commitment to provide essential resources such as food and education has made a profound impact on the community. Thanks to their generosity, many needy people, have received vital support and opportunities for a better future. SEVA PATRA Foundation's selfless efforts truly exemplify compassion and kindness, and I cannot thank them enough for their invaluable contribution to humanity and to the society. I hope to continue this bond with SEWA PATRA as long as I have the strength to do so. Let there be light.",
    rating: 5
  },
  {
    id: 8,
    name: "Chandan Prasad",
    role: "Alumni • BIT SINDRI",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "This service is really appreciable.Today people want to grow themselves but some young educated people are coming forward for the welfare of society. They are thinking that helping society is also the duty of my life. I am also one of them who benefited in making my carrier from this service..... thanks seva Patra .",
    rating: 5
  },
  {
    id: 9,
    name: "GOPAL KEDIA",
    role: "Alumni • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "I feel seva patra is a good organisation and i am also connected to seva patra for a long time. They distribute food to hungry poor children and also teach them. They are good people and i know them personally, so there is no chance of cheating on the name of donation.",
    rating: 5
  },
];

/* ---------------- MAIN SECTION ---------------- */
export default function TestimonialsDark3D() {
  return (
    <section className="relative py-20 md:py-32 bg-[#02040a] overflow-hidden font-sans selection:bg-[#1591b3]/30 selection:text-white">
      
      {/* --- DARK ATMOSPHERE --- */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none z-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100vw] md:w-[1000px] h-[400px] md:h-[600px] bg-[#1591b3]/15 blur-[100px] md:blur-[150px] rounded-full pointer-events-none mix-blend-screen" />

      <div className="container mx-auto px-4 relative z-10 mb-10 md:mb-16 text-center">
        {/* Header Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/5 border border-white/10 shadow-sm text-[10px] md:text-xs font-bold text-sky-200 uppercase tracking-widest mb-4 md:mb-6 backdrop-blur-md"
        >
          
          Voices of Impact
        </motion.div>

        {/* Title */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[clamp(2rem,6vw,4rem)] font-black text-white tracking-tight leading-[1.1]"
        >
          Trusted by the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] via-teal-400 to-sky-300">
            Community & Leaders
          </span>
        </motion.h2>
      </div>

      {/* --- DESKTOP VIEW (Horizontal 3D Marquee) --- */}
      <div className="hidden md:flex flex-col gap-8 relative z-10 py-10" style={{ perspective: "1200px" }}>
        <MarqueeRow items={TESTIMONIALS} direction="left" speed={30} />
        <MarqueeRow items={TESTIMONIALS} direction="right" speed={35} />
        
        {/* Side Fade Masks */}
        <div className="absolute inset-y-0 left-0 w-32 lg:w-64 bg-gradient-to-r from-[#02040a] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 lg:w-64 bg-gradient-to-l from-[#02040a] to-transparent z-20 pointer-events-none" />
      </div>

      {/* --- MOBILE VIEW (Vertical Dual-Column Marquee) --- */}
      <div className="block md:hidden relative z-10 w-full px-2 h-[65vh] overflow-hidden mt-4">
        
        {/* Top/Bottom Fade Masks for Mobile */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#02040a] to-transparent z-20 pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#02040a] to-transparent z-20 pointer-events-none" />
        
        <div className="flex gap-3 h-full">
           {/* Column 1: Scrolls UP */}
           <MobileVerticalColumn items={TESTIMONIALS} direction="up" speed={20} />
           {/* Column 2: Scrolls DOWN */}
           <MobileVerticalColumn items={[...TESTIMONIALS].reverse()} direction="down" speed={25} />
        </div>
      </div>

    </section>
  );
}

/* ========================================================================
   DESKTOP COMPONENTS
   ======================================================================== */

const MarqueeRow = ({ items, direction = "left", speed = 25 }) => {
  const duplicatedItems = useMemo(() => [...items, ...items, ...items, ...items], [items]); 

  return (
    <div className="relative flex overflow-visible group">
      <motion.div
        initial={{ x: direction === "left" ? "0%" : "-50%" }}
        animate={{ x: direction === "left" ? "-50%" : "0%" }}
        transition={{ duration: speed * 2, ease: "linear", repeat: Infinity }}
        className="flex gap-6 lg:gap-10 px-4 flex-nowrap hover:[animation-play-state:paused]"
        style={{ width: "max-content", transformStyle: "preserve-3d" }} 
      >
        {duplicatedItems.map((item, idx) => (
          <SpotlightCardDark key={`${item.id}-${idx}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
};

function SpotlightCardDark({ item }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [0, 400], [12, -12]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 400], [-12, 12]), { stiffness: 150, damping: 20 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
    x.set(clientX - left);
    y.set(clientY - top);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(200); y.set(200); mouseX.set(0); mouseY.set(0); 
      }}
      className="group relative h-[320px] lg:h-[380px] w-[300px] lg:w-[400px] rounded-[2rem] bg-[#0f172a]/80 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:shadow-[0_20px_60px_rgba(21,145,179,0.3)] hover:border-[#1591b3]/30 backdrop-blur-xl overflow-hidden cursor-pointer"
    >
      {/* NEON SPOTLIGHT */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-500 group-hover:opacity-100 z-10 mix-blend-screen"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              500px circle at ${mouseX}px ${mouseY}px,
              rgba(21, 145, 179, 0.25),
              transparent 80%
            )
          `,
        }}
      />

      {/* Card Content (3D Lift) */}
      <div className="relative z-20 h-full p-6 lg:p-8 flex flex-col justify-between" style={{ transform: "translateZ(50px)" }}>
        <div>
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-white/5 border border-white/10 shadow-inner flex items-center justify-center mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#1591b3]/20 group-hover:border-[#1591b3]/50">
             <Quote className="w-5 h-5 lg:w-6 lg:h-6 text-slate-400 group-hover:text-[#1591b3] group-hover:fill-[#1591b3]/20 transition-colors" />
          </div>
          <p className="text-slate-300 text-sm lg:text-[15px] leading-relaxed font-light line-clamp-4 lg:line-clamp-5 group-hover:text-white transition-colors">
            "{item.quote}"
          </p>
        </div>

        <div className="flex items-center gap-3 lg:gap-4 pt-4 lg:pt-6 border-t border-white/10 group-hover:border-[#1591b3]/30 transition-colors">
          <div className="relative shrink-0">
             <div className="absolute inset-0 rounded-full border-2 border-[#1591b3] opacity-0 group-hover:opacity-100 group-hover:animate-ping blur-sm" />
             <img src={item.image} alt={item.name} className="relative w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover border-2 border-white/20 shadow-lg z-10" />
             <div className="absolute -bottom-1 -right-1 bg-[#1591b3] text-white p-0.5 rounded-full ring-2 ring-[#02040a] z-20">
               <ShieldCheck className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
             </div>
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-white group-hover:text-[#1591b3] transition-colors truncate">
              {item.name}
            </h4>
            <div className="flex items-center gap-1 mt-0.5">
               <Star className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-amber-400 fill-amber-400 shrink-0" />
               <p className="text-[9px] lg:text-[10px] font-bold text-slate-400 uppercase tracking-wide truncate group-hover:text-sky-200">
                 {item.role}
               </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


/* ========================================================================
   MOBILE COMPONENTS (Vertical Highly Dense Layout)
   ======================================================================== */

function MobileVerticalColumn({ items, direction, speed }) {
  // Triple the items so the continuous scroll never breaks
  const duplicatedItems = useMemo(() => [...items, ...items, ...items], [items]);

  return (
    <div className="w-1/2 h-full flex flex-col overflow-hidden relative">
      <motion.div
        initial={{ y: direction === "up" ? "0%" : "-50%" }}
        animate={{ y: direction === "up" ? "-50%" : "0%" }}
        transition={{ duration: speed * 2, ease: "linear", repeat: Infinity }}
        className="flex flex-col gap-3"
      >
        {duplicatedItems.map((item, idx) => (
          <MobileCompactCard key={`${item.id}-${idx}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

function MobileCompactCard({ item }) {
  return (
    <div className="w-full bg-[#0f172a]/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col gap-3 shadow-lg shrink-0">
      
      {/* Quote Text */}
      <div className="relative">
        <Quote className="absolute top-0 left-0 w-4 h-4 text-[#1591b3]/30 -z-10 -translate-x-1 -translate-y-1" />
        <p className="text-slate-300 text-[11px] leading-snug font-light line-clamp-4 relative z-10 pl-1">
          "{item.quote}"
        </p>
      </div>

      {/* User Info (Compact) */}
      <div className="flex items-center gap-2 pt-2 border-t border-white/5">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-7 h-7 rounded-full object-cover border border-white/20 shrink-0"
        />
        <div className="min-w-0">
          <h4 className="text-[11px] font-bold text-white truncate">{item.name}</h4>
          <p className="text-[8px] font-semibold text-slate-400 uppercase tracking-widest truncate">{item.role}</p>
        </div>
      </div>

    </div>
  );
}