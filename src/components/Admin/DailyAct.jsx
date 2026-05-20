import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { listingDataContext } from '../../Context/ListingContext';
import { 
  ShieldCheck, 
  Rocket, 
  ArrowLeft, 
  Calendar, 
  FileText, 
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';

function DailyAct() {
  const navigate = useNavigate();
  const {
    title,
    description,
    date,
    frontEndImage1,
    frontEndImage2,
    frontEndImage3,
    frontEndImage4,
    frontEndImage5,
    handleAddListing
  } = useContext(listingDataContext);

  // Group images for clean rendering
  const previews = [frontEndImage1, frontEndImage2, frontEndImage3, frontEndImage4, frontEndImage5].filter(img => img);

  const onPublish = async () => {
    try {
      await handleAddListing();
      // You can add a success notification here
      navigate('/dailyactivity'); 
    } catch (error) {
      console.error("Publication failed", error);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#02040a] font-sans text-slate-200 py-24 px-4 overflow-hidden">
      
      {/* Background Neon Atmosphere */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vh] bg-blue-600/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vh] bg-cyan-600/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="container mx-auto max-w-5xl relative z-10"
      >
        {/* Top Navigation / Status */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors font-bold text-xs uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Edit
          </button>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
            <CheckCircle2 className="w-3.5 h-3.5" /> Draft Ready
          </div>
        </div>

        {/* --- MAIN PREVIEW CARD --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Data Review */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
              <h2 className="text-slate-500 font-black text-[10px] uppercase tracking-[0.4em] mb-8 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Final Review
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="text-cyan-500 font-bold text-[10px] uppercase tracking-widest mb-2 block">Campaign Title</label>
                  <h1 className="text-3xl md:text-5xl font-black text-white leading-tight uppercase">
                    {title || "Untitled Milestone"}
                  </h1>
                </div>

                <div className="flex items-center gap-6 py-4 border-y border-white/5">
                  <div>
                    <label className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mb-1 block">Log Date</label>
                    <div className="flex items-center gap-2 text-white font-mono">
                      <Calendar className="w-4 h-4 text-blue-500" /> {date || "YYYY-MM-DD"}
                    </div>
                  </div>
                  <div className="h-10 w-px bg-white/10" />
                  <div>
                    <label className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mb-1 block">Status</label>
                    <span className="text-emerald-400 font-bold text-xs uppercase">Verified Entry</span>
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mb-2 block">Description Narrative</label>
                  <p className="text-slate-300 text-lg leading-relaxed font-light italic">
                    "{description || "No description provided for this activity..."}"
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onPublish}
              className="w-full py-6 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black uppercase tracking-[0.4em] text-sm shadow-2xl shadow-cyan-500/20 flex items-center justify-center gap-4 group"
            >
              <Rocket className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              Publish Milestone
            </motion.button>
          </div>

          {/* Right Column: Image Mosaic */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 h-full shadow-2xl">
              <h3 className="text-slate-500 font-black text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Media Assets ({previews.length})
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {previews.map((img, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className={`relative rounded-2xl overflow-hidden border border-white/10 ${index === 0 ? 'col-span-2 h-64' : 'h-32'}`}
                  >
                    <img src={img} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-[8px] font-bold text-white">
                      CAM_0{index + 1}
                    </div>
                  </motion.div>
                ))}
                
                {/* Empty State placeholders for images */}
                {previews.length === 0 && (
                  <div className="col-span-2 h-64 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-3xl text-slate-700">
                    <ImageIcon className="w-12 h-12 mb-2" />
                    <span className="text-[10px] font-bold uppercase">No Media Selected</span>
                  </div>
                )}
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
                  <ShieldCheck className="w-3 h-3 inline mr-1 text-cyan-500" /> 
                  Images will be processed and optimized for 8K UHD displays on the public portal.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Branding Footer */}
        <p className="text-center text-slate-700 text-[10px] mt-16 uppercase tracking-[0.5em]">
          Seva Patra Foundation • Admin Publication Node
        </p>

      </motion.div>
    </div>
  );
}

export default DailyAct;