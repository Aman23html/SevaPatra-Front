import React from "react";
import { 
  Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, 
  ArrowUpRight, Heart, ShieldCheck
} from "lucide-react";

// --- IMAGE IMPORTS ---
import YDeadd1 from "../../assets/YouthEmpowerment/Deadd/YDeadd1.webp";
import YDeadd2 from "../../assets/YouthEmpowerment/Deadd/YDeadd2.webp";
import Tbel4 from "../../assets/Trible/Beltand/Tbel4.webp";
import Tbel5 from "../../assets/Trible/Beltand/Tbel5.webp";
import Tled3 from "../../assets/Trible/Ledhodih/Tled3.webp";
import Tled4 from "../../assets/Trible/Ledhodih/Tled4.webp";
import C2 from "../../assets/YouthEmpowerment/Camp/YC2.webp";
import Logo from "../../assets/sevalogo.svg"; 

// --- DATA ---
const LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Media", href: "/media" },
  { name: "Contact Us", href: "/contact" },
  { name: "Admin", href: "/admin" },
];

const LEGAL = [
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Refund Policy", href: "/refund" },
  { name: "Volunteer Rules", href: "/rules" },
];

const GALLERY_IMAGES = [
  YDeadd1,
  YDeadd2,
  Tled3,
  Tbel4,
  Tbel5,
  C2
];

// Updated with your specific social links
const SOCIALS = [
  { Icon: Facebook, href: "https://www.facebook.com/people/Seva-Patra-Foundation/100091249081382/" },
  { Icon: Instagram, href: "https://www.instagram.com/seva_patra/" },
  { Icon: Linkedin, href: "https://www.linkedin.com/company/seva-patra/" }
  
];

export default function FooterAdvanced() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 text-slate-300 font-sans overflow-hidden border-t border-[#1591b3]/20">
      
      {/* --- BACKGROUND LAYERS --- */}
      {/* 1. Moving Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20"
           style={{
             backgroundImage: `linear-gradient(to right, #1e293b 1px, transparent 1px),
                               linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
             backgroundSize: '40px 40px',
             maskImage: 'linear-gradient(to bottom, transparent, black 80%)'
           }}
      />
      
      {/* 2. Cyber Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 z-0 mix-blend-overlay pointer-events-none" />

      {/* 3. Glowing Orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#1591b3]/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-900/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-16 md:pt-20 pb-8 md:pb-10">
        
        {/* --- TOP: BRAND & NEWSLETTER --- */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 md:gap-10 mb-12 md:mb-20 pb-10 border-b border-white/5">
          
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white rounded-xl shadow-[0_0_30px_rgba(21,145,179,0.4)]">
                <img src={Logo} alt="logo" className="w-6 h-6 md:w-8 md:h-8 object-contain" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-none">Seva Patra</h2>
                <p className="text-[#1591b3] text-[10px] md:text-xs font-bold uppercase tracking-widest mt-0.5">Foundation</p>
              </div>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Empowering communities through technology, education, and compassion. Building a sustainable future, one life at a time.
            </p>
          </div>

          {/* Glass Newsletter Card */}
          <div className="w-full lg:w-auto bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-1.5 md:p-2 pl-4 md:pl-6 flex items-center gap-3 md:gap-4 group hover:border-[#1591b3]/50 transition-colors duration-500">
            <div className="flex-1 min-w-0">
              <span className="block text-[9px] md:text-xs font-bold text-[#1591b3] uppercase tracking-wide mb-0.5 md:mb-1">Stay Connected</span>
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                className="bg-transparent border-none outline-none text-white placeholder-slate-500 w-full lg:w-64 text-xs md:text-sm truncate"
              />
            </div>
            <button className="bg-[#1591b3] hover:bg-[#0e7a96] text-white p-2.5 md:p-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 group-hover:shadow-[0_0_20px_rgba(21,145,179,0.4)] shrink-0">
              <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

        </div>

        {/* --- MAIN GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 mb-16 md:mb-20">
          
          {/* COL 1: CONTACT INFO (Span 4) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5 md:space-y-6">
            <h3 className="text-white font-bold text-base md:text-lg mb-4 md:mb-6 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-[#1591b3]" /> Contact Center
            </h3>
            
            <div className="space-y-3 md:space-y-4">
              {/* Updated Exact Address */}
              <ContactCard 
                icon={MapPin} 
                title="Headquarters" 
                text="Shammi Anand, Behind Mangaldeep Apartment, Dhruv Singh Colony, Rahargora, Dhiaya, Dhanbad, Pin Code - 826004" 
              />
              <ContactCard 
                icon={Phone} 
                title="Support Line" 
                text="+91 91029 71230" 
                href="tel:9102971230" 
              />
              <ContactCard 
                icon={Mail} 
                title="Email Us" 
                text="account@sevapatra.org" 
                href="mailto:account@sevapatra.org" 
              />
            </div>
          </div>

          {/* COL 2: LINKS (Span 2) */}
          <div className="col-span-1 lg:col-span-2 lg:pl-4">
            <h3 className="text-white font-bold text-base md:text-lg mb-4 md:mb-6">Explore</h3>
            <ul className="space-y-2">
              {LINKS.map((link) => ( <FooterLink key={link.name} {...link} /> ))}
            </ul>
          </div>

          {/* COL 3: LEGAL (Span 2) */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-white font-bold text-base md:text-lg mb-4 md:mb-6">Legal</h3>
            <ul className="space-y-2">
              {LEGAL.map((link) => ( <FooterLink key={link.name} {...link} /> ))}
            </ul>
          </div>

          {/* COL 4: GALLERY & SOCIALS (Span 4) */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="text-white font-bold text-base md:text-lg mb-4 md:mb-6 flex items-center gap-2">
              <Heart className="w-4 h-4 md:w-5 md:h-5 text-rose-500 fill-rose-500" /> Impact Gallery
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {GALLERY_IMAGES.map((src, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-lg border border-white/10 group cursor-pointer">
                  <div className="absolute inset-0 bg-[#1591b3] opacity-0 group-hover:opacity-20 transition-opacity duration-300 z-10" />
                  <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Gallery" loading="lazy" />
                </div>
              ))}
            </div>
            
            {/* Socials (Updated with explicit links) */}
            <div className="mt-6 md:mt-8 flex gap-3">
              {SOCIALS.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#1591b3] hover:text-white hover:border-[#1591b3] hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(21,145,179,0.4)]"
                >
                  <social.Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] md:text-xs font-medium text-slate-500 text-center md:text-left">
          <p>© {currentYear} Seva Patra Foundation. Registered NGO.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">Sitemap</span>
            <span className="hover:text-white transition-colors cursor-pointer">Cookies</span>
            <span className="hover:text-white transition-colors cursor-pointer">Designed with Purpose</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

// --- SUB COMPONENTS ---

function ContactCard({ icon: Icon, title, text, href }) {
  const Wrapper = href ? 'a' : 'div';
  return (
    // FIX: Switched items-center to items-start and added shrink-0 so long addresses wrap beautifully
    <Wrapper href={href} className="flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-[#1591b3]/30 transition-all duration-300 group cursor-pointer">
      <div className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-lg bg-slate-900 flex items-center justify-center text-[#1591b3] group-hover:text-white group-hover:bg-[#1591b3] transition-colors shadow-inner mt-0.5">
        <Icon className="w-4 h-4 md:w-5 md:h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5 md:mb-1">{title}</h4>
        {/* FIX: Break-words ensures long strings don't force the layout wider than the screen */}
        <p className="text-xs md:text-sm text-slate-200 font-medium group-hover:text-white transition-colors break-words leading-snug md:leading-normal">
          {text}
        </p>
      </div>
    </Wrapper>
  );
}

function FooterLink({ href, name }) {
  return (
    <li>
      <a href={href} className="group flex items-center gap-2 py-1 md:py-1.5 text-slate-400 hover:text-[#1591b3] transition-colors duration-300">
        <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-slate-700 group-hover:bg-[#1591b3] transition-colors shrink-0" />
        <span className="text-xs md:text-sm group-hover:translate-x-1 transition-transform">{name}</span>
      </a>
    </li>
  );
}