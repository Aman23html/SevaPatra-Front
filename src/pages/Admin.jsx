import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  PlusCircle, 
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../Context/UserContext';

function Admin() {
  
  const navigate = useNavigate();

  const { userData, loading } = useContext(userDataContext);

if (loading) {
  return <div className="text-white text-center">Loading...</div>;
}
  

  return (
    <div className="relative min-h-screen bg-[#02040a] font-sans text-slate-200 flex items-center justify-center p-4 overflow-hidden">
      
      {/* Background Neon Atmosphere */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[50vh] bg-cyan-900/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[50vh] bg-blue-900/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <div className="container mx-auto max-w-2xl relative z-10">
        <AnimatePresence mode="wait">

          
          {!userData ? (
            /* --- STATE 1: ACCESS DENIED / LOGIN PROMPT --- */
            <motion.div
              key="login-prompt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              className="bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 md:p-16 shadow-2xl text-center"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-rose-500/20 to-orange-500/20 border border-rose-500/30 flex items-center justify-center text-rose-500 mx-auto mb-8 shadow-[0_0_30px_rgba(244,63,94,0.2)]">
                <Lock className="w-10 h-10" />
              </div>
              
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4">
                ADMIN <span className="text-rose-500">SECTION.</span>
              </h1>
              <p className="text-slate-400 text-lg mb-10 font-medium leading-relaxed">
                Unauthorized access detected. Please login first to proceed further into the management portal.
              </p>

              <button 
                onClick={() => navigate('/admin/login')}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-cyan-400 hover:text-black transition-all group"
              >
                Go to Login <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ) : (
            /* --- STATE 2: AUTHORIZED / COMMAND CENTER --- */
            <motion.div
              key="admin-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 md:p-16 shadow-2xl text-center"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                <UserCheck className="w-10 h-10" />
              </div>

              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">
                Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase">{userData.name}!</span>
              </h1>
              <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-12">
                System Administrator Verified
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Action 1: See Activity */}
                <button 
                  onClick={() => navigate('/dailyactivity')}
                  className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-slate-950/50 border border-white/5 hover:border-cyan-500/50 hover:bg-slate-950 transition-all group"
                >
                  <Eye className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-black uppercase tracking-widest text-white">See Available Activity</span>
                </button>

                {/* Action 2: Add Activity */}
                <button 
                  onClick={() => navigate('/admin/listingpage')}
                  className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-slate-950/50 border border-white/5 hover:border-blue-500/50 hover:bg-slate-950 transition-all group"
                >
                  <PlusCircle className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-black uppercase tracking-widest text-white">Add New Activity</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Branding */}
      <p className="absolute bottom-10 text-center text-slate-600 text-[10px] mt-10 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
        <ShieldCheck className="w-3 h-3" /> Seva Patra Secure Core
      </p>
    </div>
  );
}

export default Admin;