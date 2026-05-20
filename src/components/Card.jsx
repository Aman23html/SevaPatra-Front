import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  ArrowRight, 
  MapPin, 
  Layers, 
  X, 
  ShieldCheck, 
  Clock 
} from 'lucide-react';

const Card = ({ data }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const images = [
    data.image1, data.image2, data.image3, data.image4, data.image5
  ].filter(Boolean);

  useEffect(() => {
    if (images.length <= 1 || isModalOpen) return; // Pause slider if modal is open
    const interval = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length, isModalOpen]);

  if (!data) return null;

  return (
    <>
      <motion.div 
        whileHover={{ y: -12 }}
        className="group relative h-[520px] flex flex-col bg-white rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 transition-all duration-700 cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Visual Header: Image Slider */}
        <div className="relative h-[65%] overflow-hidden bg-slate-200">
          <AnimatePresence mode="popLayout">
            <motion.img 
              key={currentImgIndex}
              src={images[currentImgIndex]} 
              initial={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
              alt=""
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          
          <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-[0.2em] z-20">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Field Report
          </div>
        </div>

        {/* Content Area */}
        <div className="relative p-8 flex flex-col flex-1 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-cyan-600 font-bold text-[10px] uppercase tracking-widest">
              <MapPin className="w-3 h-3" /> Jharkhand Sector
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
              <Calendar className="w-3 h-3" />
              {new Date(data.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </div>
          </div>
          
          <h3 className="text-2xl font-black text-slate-900 leading-tight mb-3 group-hover:text-cyan-600 transition-colors duration-300 line-clamp-1">
            {data.title}
          </h3>
          
          <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 font-medium mb-6">
            {data.description}
          </p>

          <div className="mt-auto flex items-center justify-between">
             <div className="flex -space-x-2">
                {images.slice(0,3).map((_, i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-slate-400">
                    <Layers className="w-3 h-3" />
                  </div>
                ))}
             </div>
             
             <button className="flex items-center gap-2 text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] group/btn">
               Full Story <ArrowRight className="w-4 h-4 text-cyan-500 group-hover/btn:translate-x-1 transition-transform" />
             </button>
          </div>
        </div>
      </motion.div>

      {/* --- FULL STORY MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#02040a]/90 backdrop-blur-xl"
            />

            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 z-50 p-3 bg-black/10 hover:bg-black/20 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-slate-900" />
              </button>

              {/* Left: Image Gallery */}
              <div className="w-full md:w-1/2 h-64 md:h-full relative bg-slate-100">
                <img 
                  src={images[currentImgIndex]} 
                  className="w-full h-full object-cover"
                  alt="Full view"
                />
                <div className="absolute bottom-8 left-8 flex gap-2">
                  {images.map((img, i) => (
                    <button 
                      key={i} 
                      onClick={() => setCurrentImgIndex(i)}
                      className={`w-12 h-12 rounded-xl border-2 overflow-hidden transition-all ${currentImgIndex === i ? 'border-cyan-500 scale-110 shadow-lg' : 'border-transparent opacity-50'}`}
                    >
                      <img src={img} className="w-full h-full object-cover" alt="" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Full Description Area */}
              <div className="w-full md:w-1/2 p-8 md:p-16 overflow-y-auto custom-scrollbar">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-cyan-600 font-bold text-xs uppercase tracking-widest">
                    <MapPin className="w-4 h-4" /> Jharkhand Sector
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                    <Clock className="w-4 h-4" /> 5 min read
                  </div>
                </div>

                <h2 className="text-4xl font-black text-slate-900 leading-tight mb-8">
                  {data.title}
                </h2>

                <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                  <p className="font-bold text-slate-400 uppercase tracking-[0.3em] text-[10px]">Detailed Report</p>
                  <p>{data.description}</p>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-600 font-black text-xs">SP</div>
                    <div>
                      <p className="text-xs font-black text-slate-900 uppercase">Seva Patra Verified</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(data.date).toDateString()}</p>
                    </div>
                  </div>
                  <ShieldCheck className="w-8 h-8 text-emerald-500 opacity-20" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>
    </>
  );
};

export default Card;