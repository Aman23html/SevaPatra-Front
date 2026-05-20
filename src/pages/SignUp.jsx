import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { 
  ShieldCheck, 
  User, 
  Mail, 
  Lock, 
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authDataContext } from '../Context/AuthContext';

const AdminSignUp = () => {
  let navigate = useNavigate();
  let { serverUrl } = useContext(authDataContext);
  
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  // UX States
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" }); // type: 'success' | 'error'

  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback({ type: "", message: "" });

    try {
      console.log("Admin Data Submitted");
      let result = await axios.post(serverUrl + "/api/auth/signup", {
        name,
        email,
        password
      });

      console.log(result);
      setFeedback({ type: "success", message: "Admin account created successfully!" });
      
      // Optional: Automatically redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      console.log(error);
      // Extract error message from backend if available, else show generic error
      const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";
      setFeedback({ type: "error", message: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#02040a] font-sans text-slate-200 selection:bg-cyan-500 selection:text-white flex items-center justify-center p-4 overflow-hidden">
      
      {/* Background FX */}
      <div className="absolute inset-0 pointer-events-none z-0 ">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vh] bg-cyan-900/20 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vh] bg-blue-900/20 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      {/* Main Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10 mt-10 sm:mt-16"
      >
        <div className="bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 sm:p-10 shadow-2xl">
          
          {/* Header */}
          <div className="flex flex-col items-center justify-center text-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_30px_rgba(6,182,212,0.3)] mb-6">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              ADMIN PAGE
            </h1>
            <p className="text-slate-400 text-sm mt-2 font-medium">
              Create a new administrator account
            </p>
          </div>

          {/* Dynamic Feedback Message */}
          <AnimatePresence>
            {feedback.message && (
              <motion.div 
                initial={{ opacity: 0, height: 0, mb: 0 }}
                animate={{ opacity: 1, height: "auto", mb: 20 }}
                exit={{ opacity: 0, height: 0, mb: 0 }}
                className={`overflow-hidden rounded-xl border ${
                  feedback.type === 'success' 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                }`}
              >
                <div className="p-4 flex items-center gap-3 text-sm font-bold">
                  {feedback.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                  <p>{feedback.message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSignUp} className="space-y-5">
            
            {/* Username Input */}
            <div className="space-y-2">
              <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">
                Username
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <User className="w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter admin username"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-slate-950 transition-all"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <Mail className="w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@organization.com"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-slate-950 transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <Lock className="w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="password" 
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-slate-950 transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full mt-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest text-white transition-all duration-300 relative overflow-hidden group shadow-xl disabled:opacity-80 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-transform duration-500 group-hover:scale-105" />
              <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-md">
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    Create Account <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>

            {/* Login Link */}
            <div className="pt-6 mt-6 border-t border-white/5 text-center">
              <p className="text-slate-400 text-sm">
                Already have an account?{' '}
                <button 
                  type="button" 
                  onClick={() => navigate("/login")}
                  className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors border-b border-transparent hover:border-cyan-300 pb-0.5 ml-1"
                >
                  Login Here
                </button>
              </p>
            </div>

          </form>
        </div>
        
        {/* Footer Text */}
        <p className="text-center text-slate-500 text-[10px] mt-6 flex items-center justify-center gap-1.5 uppercase tracking-widest">
          <ShieldCheck className="w-3 h-3" /> Secure Admin Portal
        </p>
      </motion.div>

    </div>
  );
};

export default AdminSignUp;