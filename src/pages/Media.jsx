import React, { useState, useMemo, useEffect } from "react";
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform,
  useSpring
} from "framer-motion";
import { 
  Search, Download, Play, 
  FileText, Video, X, 
  Maximize2, DownloadCloud,
  Camera, Zap, Layers, ArrowUpRight
} from "lucide-react";

import c1 from "../assets/certificate/c1.webp";
import c2 from "../assets/certificate/C2.webp";
import c5 from "../assets/certificate/c5.webp";
import c4 from "../assets/certificate/c4.webp";


// External Fallbacks for missing categories
const WOMEN_IMG = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop";
const DISASTER_IMG = "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=800&auto=format&fit=crop";

const CLOUD_NAME = "dqmdiyio1";

// HYBRID IMAGE COMPONENT (Falls back to local import if Cloudinary ID is missing)
const OptimizedImage = ({ publicId, srcFallback, alt, width = 800, priority = false, className = "" }) => {
  const src = publicId 
    ? `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto:eco,c_fill,g_auto,w_${width},dpr_auto/${publicId}`
    : srcFallback;

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
};

// ========================================================================
// 2. DATA STRUCTURING
// ========================================================================

const GALLERY_IMAGES = [
  // YOUTH
  { id: 101, title: "De-addiction Campaign", category: "Youth", publicId: "spf-production/YouthEmpowerment/Deadd/YDeadd1"},
  { id: 102, title: "De-addiction Campaign", category: "Youth", publicId: "spf-production/YouthEmpowerment/Deadd/YDeadd2"},
  { id: 103, title: "De-addiction Campaign", category: "Youth", publicId: "spf-production/YouthEmpowerment/Deadd/YDeadd3"},
  { id: 104, title: "Youth Food Drive", category: "Youth", publicId: "spf-production/YouthEmpowerment/Food/Yfood1"},
  { id: 105, title: "Youth Food Drive", category: "Youth", publicId: "spf-production/YouthEmpowerment/Food/Yfood2"},
  { id: 106, title: "Youth Food Drive", category: "Youth", publicId: "spf-production/YouthEmpowerment/Food/Yfood3"},
  { id: 110, title: "Mega Event", category: "Youth", publicId: "spf-production/YouthEmpowerment/Mega/YMega1" },
  { id: 116, title: "Skill Development", category: "Youth", publicId: "spf-production/YouthEmpowerment/Skill/YSkill1"},
  { id: 120, title: "Training Session", category: "Youth", publicId: "spf-production/YouthEmpowerment/Training/YTrain1"},
  { id: 125, title: "Youth Camp", category: "Youth", publicId: "spf-production/YouthEmpowerment/Camp/YC1" },
  
  // RELIEF
  { id: 201, title: "Mass Food Distribution", category: "Relief", publicId: "spf-production/FoodCloth/Fooddist/Fd1" },
  { id: 202, title: "Mass Food Distribution", category: "Relief", publicId: "spf-production/FoodCloth/Fooddist/Fd2" },
  { id: 203, title: "Mass Food Distribution", category: "Relief", publicId: "spf-production/FoodCloth/Fooddist/Fd3" },
  { id: 206, title: "Mass Food Distribution", category: "Relief", publicId: "spf-production/FoodCloth/Fooddist/Fd6" },
  { id: 207, title: "Medical Camp", category: "Relief", publicId: "spf-production/FoodCloth/medi/FC2" },

  // TRIBAL
  { id: 301, title: "Beltand School", category: "Tribal", publicId: "spf-production/Trible/Beltand/Tbel3"},
  { id: 302, title: "Beltand School", category: "Tribal", publicId: "spf-production/Trible/Beltand/Tbel4"},
  { id: 303, title: "Barigaon Initiative", category: "Tribal", publicId: "spf-production/Trible/Barigaon/Ba1"},
  { id: 308, title: "Ledhodih Education", category: "Tribal", publicId: "spf-production/Trible/Ledhodih/Tled1"},
  { id: 309, title: "Ledhodih Education", category: "Tribal", publicId: "spf-production/Trible/Ledhodih/Tled3"},

  // ENVIRONMENT
  { id: 401, title: "Eco Protection", category: "Environment", publicId: "spf-production/Environment/env3" },
  { id: 402, title: "Tree Plantation", category: "Environment", publicId: "spf-production/Environment/env4" },
  { id: 403, title: "Zero Waste Drive", category: "Environment", publicId: "spf-production/Environment/env5"},

  // WOMEN & DISASTER (Fallbacks)
  { id: 501, title: "Women Leadership", category: "Women", publicId: null, fallback: WOMEN_IMG },
  { id: 601, title: "Flood Relief Camp", category: "Disaster", publicId: null, fallback: DISASTER_IMG },
];

const VIDEOS = [
  { id: 701, title: "Empowering Rural Women", category: "Videos", duration: "4:30" },
  { id: 702, title: "A Day in the Life", category: "Videos", duration: "2:15" },
];

const DOCUMENTS = [
  {
    id: 801,
    title: "Certificates Collection",
    category: "Documents",
    pages: [c1, c2, c4, c5]
  }
];

// Expanded tabs to cover all sections
const TABS = ["All", "Youth", "Tribal", "Relief", "Environment", "Women", "Disaster",  "Documents"];

// ========================================================================
// 3. MAIN COMPONENT
// ========================================================================

export default function MediaPageAdvanced() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxItem, setLightboxItem] = useState(null); 

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  // Filter Logic
  const filterBySearch = (items) => items.filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()));
  
  const filteredImages = useMemo(() => {
    let images = GALLERY_IMAGES;
    if (activeTab !== "All" && activeTab !== "Videos" && activeTab !== "Documents") {
      images = images.filter(img => img.category === activeTab);
    }
    return filterBySearch(images);
  }, [activeTab, searchQuery]);

  const filteredVideos = useMemo(() => filterBySearch(VIDEOS), [searchQuery]);
  const filteredDocs = useMemo(() => filterBySearch(DOCUMENTS), [searchQuery]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxItem) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; }
  }, [lightboxItem]);

  return (
    <div className="relative min-h-screen bg-[#030712] font-sans selection:bg-[#1591b3] selection:text-white pb-32">
      
      {/* --- ADVANCED BACKGROUND FX --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 mix-blend-overlay" />
        <motion.div 
          style={{ y: useTransform(smoothProgress, [0, 1], [0, 300]) }}
          className="absolute top-[-10%] left-[10%] md:left-[20%] w-[80vw] md:w-[60vw] h-[40vh] md:h-[60vh] bg-[#1591b3]/15 blur-[100px] md:blur-[150px] rounded-full mix-blend-screen" 
        />
      </div>

      <HeroSection scrollYProgress={scrollYProgress} />

      {/* --- STICKY FILTER BAR (Glassmorphic & Responsive) --- */}
      <div className="sticky top-16 md:top-20 z-40 px-3 sm:px-4 md:px-6 mb-10 md:mb-16 transform-gpu">
        <div className="max-w-7xl mx-auto bg-[#0f172a]/80 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] p-2.5 md:p-3 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row items-center justify-between gap-3 md:gap-4">
          
          <div className="flex items-center gap-1 overflow-x-auto w-full lg:w-auto no-scrollbar pb-1 lg:pb-0 scroll-smooth mask-horizontal-fade">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex-shrink-0 ${
                  activeTab === tab ? "text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {activeTab === tab && (
                  <motion.div layoutId="activeTabGlow" className="absolute inset-0 bg-gradient-to-r from-[#1591b3] to-cyan-600 rounded-xl shadow-[0_0_20px_rgba(21,145,179,0.4)]" />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 shrink-0 group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search media..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#020617]/50 border border-white/5 rounded-xl py-2.5 md:py-3 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all shadow-inner"
            />
          </div>
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 space-y-20 md:space-y-32 max-w-7xl">
        
        {/* IMAGES GALLERY (Dynamic Bionic Masonry Grid) */}
        {(activeTab !== "Videos" && activeTab !== "Documents") && filteredImages.length > 0 && (
          <section>
            <SectionHeader title={activeTab === "All" ? "Photo Archives" : `${activeTab} Gallery`} icon={Camera} count={filteredImages.length} />
            
            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6 auto-rows-[140px] sm:auto-rows-[180px] md:auto-rows-[250px]">
              <AnimatePresence>
                {filteredImages.map((img, index) => {
                  // Asymmetric Masonry Logic
                  const isLarge = index % 9 === 0; // Large feature box
                  const isTall = index % 5 === 2 && !isLarge; // Vertical box
                  const isWide = index % 7 === 4 && !isLarge && !isTall; // Horizontal box
                  
                  return (
                    <ParallaxMediaCard 
                      key={img.id} 
                      item={img} 
                      index={index}
                      type="image" 
                      onClick={() => setLightboxItem(img)} 
                      className={`
                        ${isLarge ? 'col-span-2 row-span-2' : ''} 
                        ${isTall ? 'row-span-2' : ''}
                        ${isWide ? 'col-span-2 md:col-span-2' : ''}
                      `}
                    />
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </section>
        )}

        {/* VIDEOS SECTION */}
        {(activeTab === "All" || activeTab === "Videos") && filteredVideos.length > 0 && (
          <section>
            <SectionHeader title="Video Highlights" icon={Video} count={filteredVideos.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredVideos.map((vid, index) => (
                <ParallaxMediaCard key={vid.id} item={vid} index={index} type="video" onClick={() => setLightboxItem(vid)} />
              ))}
            </div>
          </section>
        )}

        {/* DOCUMENTS SECTION */}
        {(activeTab === "All" || activeTab === "Documents") && filteredDocs.length > 0 && (
          <section>
            <SectionHeader title="Official Documents" icon={FileText} count={filteredDocs.length} />
            <div className="space-y-10 md:space-y-16">
              {filteredDocs.map((doc) => (
                <DocumentViewer key={doc.id} doc={doc} />
              ))}
            </div>
          </section>
        )}

      </div>

      {/* --- LIGHTBOX --- */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
        )}
      </AnimatePresence>

      {/* CSS Utility for Mobile Tabs Fade */}
      <style jsx global>{`
        .mask-horizontal-fade {
          mask-image: linear-gradient(to right, black 90%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, black 90%, transparent 100%);
        }
      `}</style>
    </div>
  );
}

// ========================================================================
// 4. UI COMPONENTS
// ========================================================================

function HeroSection({ scrollYProgress }) {
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section className="relative pt-32 md:pt-48 pb-16 md:pb-24 px-4 sm:px-6 text-center z-10 flex flex-col items-center justify-center min-h-[40vh] md:min-h-[50vh] overflow-hidden">
      <motion.div style={{ y, opacity }} className="max-w-4xl mx-auto transform-gpu">
        
        

        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[clamp(3rem,8vw,6rem)] font-black text-white leading-[1.05] mb-4 md:mb-6 tracking-tight drop-shadow-2xl"
        >
          Impact <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Captured.</span>
        </motion.h1>
      </motion.div>
    </section>
  );
}

function SectionHeader({ title, icon: Icon, count }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8 border-b border-white/5 pb-4 md:pb-6">
      <div className="flex items-center gap-3 md:gap-4">
        <div className="p-2.5 md:p-3 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-xl md:rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.3)] shrink-0">
          <Icon className="w-5 h-5 md:w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">{title}</h2>
      </div>
      {count !== undefined && (
        <span className="self-start sm:self-auto text-slate-400 font-mono text-[10px] md:text-xs bg-white/5 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-white/5 uppercase tracking-widest shrink-0">
          {count} Assets
        </span>
      )}
    </div>
  );
}

// Advanced Parallax Card with High-Performance Rendering
function ParallaxMediaCard({ item, type, onClick, className = "", index }) {
  const isPriority = index < 4;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "50px" }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      className={`group relative rounded-xl md:rounded-3xl overflow-hidden bg-[#0f172a] border border-white/5 cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10 transform-gpu ${className}`}
    >
      {type === "image" ? (
        <OptimizedImage
          publicId={item.publicId}
          srcFallback={item.fallback}
          alt={item.title}
          width={isPriority ? 800 : 400}
          priority={isPriority}
          className="w-full h-full object-cover transform-gpu transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover transform-gpu transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
      )}
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
      <div className="absolute inset-0 bg-cyan-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
      
      {/* Center Icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform-gpu">
         <div className="w-12 h-12 md:w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.4)] scale-75 group-hover:scale-100 transition-transform duration-500 ease-out">
            {type === 'video' ? <Play className="w-5 h-5 md:w-6 h-6 text-cyan-400 ml-1 fill-cyan-400" /> : <Maximize2 className="w-5 h-5 md:w-6 h-6 text-cyan-400" />}
         </div>
      </div>

      {/* Info Bar */}
      <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 md:p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300 ease-out">
         <div className="inline-flex items-center gap-1.5 px-2 py-0.5 md:px-2.5 md:py-1 bg-black/50 backdrop-blur-md rounded border border-white/10 text-cyan-400 text-[8px] md:text-[10px] font-bold uppercase tracking-widest mb-2 md:mb-3">
           <span className="w-1 h-1 md:w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
           {item.category}
         </div>
         <h3 className="text-white font-bold text-sm md:text-lg lg:text-xl truncate tracking-wide">{item.title}</h3>
      </div>
    </motion.div>
  );
}

function DocumentViewer({ doc }) {
  return (
    <div className="w-full bg-[#0f172a]/60 backdrop-blur-xl border border-white/5 rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-2xl transform-gpu">
      {/* Cyber Header */}
      <div className=" md:top-[80px] z-30 bg-[#0f172a]/95 backdrop-blur-2xl border-b border-white/5 p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div className="flex items-center gap-3 md:gap-4">
            
            <div className="min-w-0">
               <h3 className="text-lg md:text-2xl font-bold text-white truncate">{doc.title}</h3>
               <div className="flex items-center gap-2 mt-0.5 md:mt-1">
                 <span className="text-cyan-500 text-[10px] md:text-xs font-mono uppercase bg-cyan-500/10 px-1.5 py-0.5 rounded">{doc.category}</span>
                 <span className="text-slate-500 text-[10px] md:text-xs font-mono">• {doc.pages.length} Pages</span>
               </div>
            </div>
         </div>
      </div>

      {/* Document Pages */}
      <div className="p-2 sm:p-22 md:p-25 bg-[#020617]/50 flex flex-row items-center w-auto overflow-x-auto no-scrollbar scroll-smooth gap-2 " >
         {doc.pages.map((pageSrc, idx) => (
            <div key={idx} className=" min-w-[200px] w-[300px] whitespace-nowrap  relative group shrink-0">
               <div className="absolute -inset-2 md:-inset-4 bg-cyan-500/10 blur-xl md:blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[1.5rem] md:rounded-3xl" />
               <img 
                 src={pageSrc} 
                 alt={`Page ${idx + 1}`} 
                 className="relative w-full h-auto rounded-lg md:rounded-xl border border-white/10 shadow-xl transform-gpu transition-transform duration-500 group-hover:scale-[1.01]" 
                 loading="lazy"
               />
               <div className="flex justify-center mt-4 md:mt-6">
                 <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 font-mono text-[10px] md:text-xs uppercase tracking-widest">
                   Page {idx + 1}
                 </span>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}

// Highly Responsive Lightbox
function Lightbox({ item, onClose }) {
  const isVideo = item.duration;

  return (
    <motion.div 
      initial={{ opacity: 0, backdropFilter: "blur(0px)" }} 
      animate={{ opacity: 1, backdropFilter: "blur(15px)" }} 
      exit={{ opacity: 0, backdropFilter: "blur(0px)" }} 
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] bg-[#020617]/95 flex items-center justify-center p-2 sm:p-4 md:p-8 transform-gpu"
      onClick={onClose}
    >
      {/* Mobile safe close button */}
      <button className="absolute top-4 right-4 md:top-6 md:right-6 p-3 md:p-4 bg-white/10 backdrop-blur-md hover:bg-cyan-500 rounded-full text-white transition-all z-50 group border border-white/20 shadow-lg" onClick={onClose}>
        <X className="w-5 h-5 md:w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
      </button>

      <motion.div 
        initial={{ scale: 0.95, y: 20, opacity: 0 }} 
        animate={{ scale: 1, y: 0, opacity: 1 }} 
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-w-7xl w-full max-h-full rounded-2xl md:rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10 bg-black flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex-1 flex items-center justify-center min-h-[40vh] md:min-h-[60vh] max-h-[85vh] bg-[#050a15]">
          {isVideo ? (
             <div className="w-full h-full flex items-center justify-center relative group cursor-pointer">
                <img src={item.thumbnail} className="absolute inset-0 w-full h-full object-contain opacity-40 blur-sm" alt="Bg"/>
                <img src={item.thumbnail} className="absolute inset-0 w-full h-full object-contain z-10" alt="Thumb"/>
                <div className="absolute inset-0 bg-black/30 z-20 transition-opacity group-hover:opacity-10" />
                <div className="w-16 h-16 md:w-24 h-24 bg-cyan-500 rounded-full flex items-center justify-center z-30 shadow-[0_0_30px_rgba(6,182,212,0.8)] group-hover:scale-110 transition-transform duration-300">
                   <Play className="w-6 h-6 md:w-10 h-10 text-white ml-1 md:ml-2 fill-white" />
                </div>
             </div>
          ) : (
             <OptimizedImage
               publicId={item.publicId}
               srcFallback={item.fallback}
               alt={item.title}
               width={1600}
               priority={true}
               className="w-full h-full object-contain max-h-[85vh]"
             />
          )}
        </div>
        
        <div className="bg-[#0f172a] p-4 md:p-6 lg:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-white/5 shrink-0">
           <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-cyan-400 mb-2">
                 <Zap className="w-3 h-3" /> {item.category}
              </div>
              <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white tracking-tight truncate">{item.title}</h2>
           </div>
           <button className="w-full sm:w-auto flex items-center justify-center gap-2 md:gap-3 px-5 py-2.5 md:px-6 md:py-3 bg-white hover:bg-slate-200 text-black font-bold rounded-xl transition-colors text-sm md:text-base shrink-0">
              <Download className="w-4 h-4 md:w-5 h-5" /> Download Asset
           </button>
        </div>
      </motion.div>
    </motion.div>
  );
}