import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { 
  Menu, X, ChevronDown, Heart, 
  Briefcase, BookOpen, Utensils, 
  Waves, Leaf, Sparkles,
  Facebook, Instagram, Linkedin, Twitter, Mail, Phone
} from "lucide-react";
import Logo from "../Logo"; 

// --- NAVIGATION DATA ---
const PROJECT_SUBMENU = [
  { 
    name: "Youth Empowerment", 
    path: "/projects/youth-empowerment",
    icon: Briefcase,
    desc: "Vocational skills for a brighter future."
  },
  { 
    name: "Tribal Education", 
    path: "/projects/tribal-education",
    icon: BookOpen,
    desc: "Holistic schooling for remote villages."
  },
  { 
    name: "Food & Medicine", 
    path: "/projects/essentials",
    icon: Utensils,
    desc: "Fighting hunger and providing care."
  },
  { 
    name: "Disaster Relief", 
    path: "/projects/disaster-relief",
    icon: Waves,
    desc: "Rapid response for crisis zones."
  },
  { 
    name: "Eco Protection", 
    path: "/projects/environment",
    icon: Leaf,
    desc: "Planting trees for a greener tomorrow."
  },
  { 
    name: "Women Empowerment", 
    path: "/projects/women-empowerment",
    icon: Sparkles,
    desc: "Highlighting unique drives and monumental moments."
  }
];

const NAV_ITEMS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { 
    name: "Projects", 
    path: "/projects", 
    submenu: PROJECT_SUBMENU 
  },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Media", path: "/media" },
  { name: "Contact", path: "/contact" },
];

const SOCIAL_LINKS = [
  { icon: Facebook, href: "https://www.facebook.com/people/Seva-Patra-Foundation/100091249081382/" },
  { icon: Instagram, href: "https://www.instagram.com/seva_patra/" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/seva-patra/" }
 
];

export default function GuardianNavbar() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  // Scroll Handling
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    setScrolled(latest > 50); 
    if (latest > previous && latest > 150) setHidden(true);
    else setHidden(false);
  });

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // SMART TOGGLES
  const isDarkNav = scrolled || mobileMenuOpen;
  const hideTopBar = scrolled || mobileMenuOpen;

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={(hidden && !mobileMenuOpen) ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 inset-x-0 z-[100] flex flex-col"
      >
        {/* =========================================
            1. TOP UTILITY BAR (Socials & Contact)
            ========================================= */}
        <motion.div
          initial={{ height: "auto", opacity: 1 }}
          animate={{ 
            height: hideTopBar ? 0 : "auto", 
            opacity: hideTopBar ? 0 : 1 
          }}
          className="bg-slate-950 text-slate-300 overflow-hidden border-b border-white/5"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-1.5 flex justify-between items-center text-[10px] sm:text-xs font-medium">
            
            {/* Left: Contact Info */}
            <div className="flex items-center gap-3 sm:gap-5">
              <a href="mailto:account@sevapatra.org" className="flex items-center gap-1.5 hover:text-[#1591b3] transition-colors">
                <Mail className="w-3 h-3 md:w-3.5 md:h-3.5" /> 
                <span className="hidden sm:inline">account@sevapatra.org</span>
              </a>
              <div className="hidden sm:block w-px h-3 bg-slate-700" />
              <a href="tel:+919102971230" className="flex items-center gap-1.5 hover:text-[#1591b3] transition-colors">
                <Phone className="w-3 h-3 md:w-3.5 md:h-3.5" /> 
                <span className="hidden sm:inline">+91 91029 71230</span>
              </a>
            </div>

            {/* Right: Socials */}
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="hidden md:inline text-slate-500 mr-2 font-semibold">Connect with us:</span>
              {SOCIAL_LINKS.map((social, idx) => (
                <a key={idx} href={social.href} target="_blank" rel="noreferrer" className="hover:text-[#1591b3] hover:scale-110 transition-all duration-200">
                  <social.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              ))}
            </div>

          </div>
        </motion.div>

        {/* =========================================
            2. MAIN NAVIGATION BAR
            ========================================= */}
        <div className={`w-full transition-all duration-300 ${
          isDarkNav
            ? "bg-white/85 backdrop-blur-xl border-b border-slate-200 py-1.5 md:py-2 shadow-sm" 
            : "bg-transparent py-2 md:py-4"
        }`}>
          <nav className="max-w-7xl mx-auto px-3 md:px-6 flex items-center justify-between h-12 md:h-16 relative z-[70]">
            
            {/* --- LOGO --- */}
            <Link to="/" className="relative z-50 shrink-0 group">
               <div className={`transition-all duration-300 flex items-center justify-center rounded-full px-2.5 py-2 md:px-4 md:py-4 ${
                 !isDarkNav ? "bg-white/80 backdrop-blur-xl shadow-lg border border-white/50" : ""
               }`}>
                 <div className="h-7 md:h-10 flex items-center origin-left scale-[0.75] md:scale-100">
                   <Logo className="h-full w-auto" />
                 </div>
               </div>
            </Link>

            {/* --- DESKTOP MENU (Magnetic Pill) --- */}
            <div className={`hidden lg:flex items-center p-1 rounded-full transition-all duration-300 ${
                scrolled 
                  ? "bg-slate-100 border border-slate-200" 
                  : "bg-white/10 border border-white/20 backdrop-blur-md shadow-lg"
              }`}>
              
              {NAV_ITEMS.map((item, index) => (
                 <div 
                   key={item.name} 
                   className="relative"
                   onMouseEnter={() => {
                     setHoveredIndex(index);
                     if (item.submenu) setActiveDropdown(item.name);
                   }}
                   onMouseLeave={() => {
                     setHoveredIndex(null);
                     setActiveDropdown(null);
                   }}
                 >
                   <Link
                     to={item.path}
                     className={`relative px-5 py-2 text-sm font-medium transition-colors duration-300 z-10 flex items-center gap-1 ${
                       hoveredIndex === index 
                         ? "text-slate-900" 
                         : scrolled 
                            ? "text-slate-600 hover:text-slate-900" 
                            : "text-white/90 hover:text-white"
                     }`}
                   >
                     {hoveredIndex === index && (
                       <motion.span
                         layoutId="nav-pill"
                         className="absolute inset-0 rounded-full bg-white shadow-sm -z-10"
                         transition={{ type: "spring", stiffness: 300, damping: 30 }}
                       />
                     )}
                     {item.name}
                     {item.submenu && (
                       <ChevronDown className={`w-3 h-3 mt-0.5 transition-transform duration-300 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                     )}
                   </Link>

                   {/* MEGA DROPDOWN */}
                   <AnimatePresence>
                     {item.submenu && activeDropdown === item.name && (
                       <motion.div
                         initial={{ opacity: 0, y: 15, scale: 0.95 }}
                         animate={{ opacity: 1, y: 0, scale: 1 }}
                         exit={{ opacity: 0, y: 10, scale: 0.95 }}
                         transition={{ duration: 0.2 }}
                         className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] p-2 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden z-50 grid grid-cols-2 gap-2"
                       >
                         <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-slate-100" />
                         
                         {item.submenu.map((subItem) => (
                           <Link
                             key={subItem.name}
                             to={subItem.path}
                             className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
                           >
                             <div className="w-10 h-10 rounded-xl bg-[#1591b3]/10 flex items-center justify-center text-[#1591b3] group-hover:bg-[#1591b3] group-hover:text-white transition-colors">
                               <subItem.icon className="w-5 h-5" />
                             </div>
                             <div>
                               <h4 className="text-slate-800 font-bold text-sm group-hover:text-[#1591b3] transition-colors">{subItem.name}</h4>
                               <p className="text-slate-500 text-xs mt-1 leading-relaxed">{subItem.desc}</p>
                             </div>
                           </Link>
                         ))}
                       </motion.div>
                     )}
                   </AnimatePresence>
                 </div>
              ))}
            </div>

            {/* --- ACTIONS --- */}
            <div className="hidden lg:flex items-center gap-6">
               <Link to="/dailyactivity" className={`text-sm font-semibold transition-colors relative group ${
                 scrolled ? "text-slate-600 hover:text-[#1591b3]" : "text-white/90 hover:text-white"
               }`}>
                  Daily Activity
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1591b3] transition-all group-hover:w-full" />
               </Link>
              
               <Link to="/donate">
                 <motion.button
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className={`relative flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold shadow-lg transition-all overflow-hidden group ${
                     scrolled 
                       ? "bg-[#1591b3] text-white hover:bg-[#127a96]" 
                       : "bg-white text-[#1591b3] hover:bg-slate-100"
                   }`}
                 >
                   <Heart className={`w-4 h-4 animate-pulse ${scrolled ? "fill-white/20 text-white" : "fill-[#1591b3]/20 text-[#1591b3]"}`} />
                   Donate Now
                 </motion.button>
               </Link>
            </div>

            {/* --- MOBILE TOGGLE --- */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden relative z-[70] p-1.5 md:p-2.5 rounded-full transition-all duration-300 ${
                isDarkNav 
                  ? "text-slate-800 hover:bg-slate-100" 
                  : "bg-white/80 text-slate-900 backdrop-blur-xl shadow-lg border border-white/50 hover:bg-white"
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 md:w-6 h-6" /> : <Menu className="w-5 h-5 md:w-6 h-6" />}
            </button>

          </nav>
        </div>
      </motion.header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu 
            items={NAV_ITEMS} 
            close={() => setMobileMenuOpen(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ----------------- RE-DESIGNED COMPACT MOBILE MENU ----------------- */
function MobileMenu({ items, close }) {
  const [expandedItem, setExpandedItem] = useState(null);

  const toggleExpand = (name) => {
    setExpandedItem(expandedItem === name ? null : name);
  };

  // Sliding Drawer Animation
  const drawerVariants = {
    initial: { x: "100%" },
    animate: { x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
    exit: { x: "100%", transition: { duration: 0.3 } },
  };

  // Blurred Backdrop Animation
  const backdropVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <>
      {/* 1. INTERACTIVE BACKDROP (Click to close) */}
      <motion.div
        variants={backdropVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        onClick={close}
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[80]"
      />

      {/* 2. SLIDING SIDE DRAWER */}
      <motion.div
        variants={drawerVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="fixed top-0 right-0 w-[85vw] max-w-[320px] h-[100dvh] bg-white z-[90] flex flex-col pt-20 px-6 pb-8 overflow-y-auto shadow-2xl" 
      >
        <div className="flex flex-col flex-1 space-y-1">
            {items.map((item) => (
              <div key={item.name} className="overflow-hidden border-b border-slate-100 py-3">
                 {item.submenu ? (
                   <>
                     <button 
                       onClick={() => toggleExpand(item.name)}
                       className="flex items-center justify-between w-full text-lg font-bold text-slate-800"
                     >
                        <span className={expandedItem === item.name ? "text-[#1591b3]" : ""}>{item.name}</span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${expandedItem === item.name ? "rotate-180 text-[#1591b3]" : "text-slate-400"}`} />
                     </button>
                     
                     <AnimatePresence>
                       {expandedItem === item.name && (
                         <motion.div 
                           initial={{ height: 0, opacity: 0 }}
                           animate={{ height: "auto", opacity: 1 }}
                           exit={{ height: 0, opacity: 0 }}
                           className="overflow-hidden"
                         >
                           <div className="flex flex-col gap-3 mt-3 pl-3 border-l-2 border-[#1591b3]/20">
                              {item.submenu.map(sub => (
                                <Link 
                                  key={sub.name} 
                                  to={sub.path} 
                                  onClick={close}
                                  className="flex items-center gap-3 text-sm font-semibold text-slate-500 hover:text-[#1591b3]"
                                >
                                  <sub.icon className="w-4 h-4 text-[#1591b3]" />
                                  {sub.name}
                                </Link>
                              ))}
                           </div>
                         </motion.div>
                       )}
                     </AnimatePresence>
                   </>
                 ) : (
                   <Link to={item.path} onClick={close} className="block text-lg font-bold text-slate-800 hover:text-[#1591b3] transition-colors">
                     {item.name}
                   </Link>
                 )}
              </div>
            ))}

            {/* Socials & Donate Button at Bottom */}
            <div className="pt-8 mt-auto flex flex-col gap-6">
               
               {/* Mobile Social Links */}
               <div className="flex items-center justify-center gap-4">
                 {SOCIAL_LINKS.map((social, idx) => (
                   <a key={idx} href={social.href} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#1591b3] hover:text-white transition-colors">
                     <social.icon className="w-4 h-4" />
                   </a>
                 ))}
               </div>

               <Link to="/donate" onClick={close}>
                  <button className="w-full bg-[#1591b3] text-white py-3.5 rounded-xl text-base font-bold shadow-lg shadow-cyan-900/20 flex items-center justify-center gap-2 hover:bg-[#0f7694] transition-colors">
                     <Heart className="w-5 h-5 fill-white/20 text-white" />
                     Donate Now
                  </button>
               </Link>
            </div>
        </div>
      </motion.div>
    </>
  );
}