import React, { useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle2,
  KeyRound
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { authDataContext } from '../Context/AuthContext'; // Ensure this path matches your project
import { userDataContext } from '../Context/UserContext';

const Login = () => {
  let navigate = useNavigate();
  // Using context (make sure to wrap your app in this context provider)
  let { serverUrl } = useContext(authDataContext) || { serverUrl: "http://localhost:5000" }; 
  
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let {userData, setUserData} = useContext(userDataContext)

  // UX States
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" }); // type: 'success' | 'error'

  useEffect(() => {
  if (userData) {
    navigate("/admin");
  }
}, [userData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback({ type: "", message: "" });

    try {
      console.log("Login Data Submitted");
      
      // Replace with your actual endpoint
      let result = await axios.post(serverUrl + "/api/auth/login", { email, password }, {withCredentials: true});

      // Simulating a network request for the UI
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setFeedback({ type: "success", message: "Login successful! Redirecting..." });
      setUserData(result.data)
      
      // Redirect to admin dashboard after brief delay
      setTimeout(() => {
        navigate("/admin"); // Adjust destination route as needed
      }, 1000);

    } catch (error) {
      console.log(error);
      const errorMessage = error.response?.data?.message || "Invalid credentials. Please try again.";
      setFeedback({ type: "error", message: errorMessage });
      setIsLoading(false);
    }
  };

  return (
    // Replaced min-h-screen with min-h-[100dvh] for perfect mobile browser height
    <div className="relative min-h-[100dvh] bg-[#02040a] font-sans text-slate-200 selection:bg-cyan-500 selection:text-white flex items-center justify-center p-4 overflow-hidden">
      
      {/* Background FX - Scaled for mobile and desktop */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute top-[-10%] left-[-10%] w-[80vw] md:w-[50vw] h-[50vh] bg-blue-900/20 blur-[100px] md:blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[80vw] md:w-[50vw] h-[50vh] bg-cyan-900/20 blur-[100px] md:blur-[150px] rounded-full mix-blend-screen" />
      </div>

      {/* Main Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10 mt-8 sm:mt-12 md:mt-16"
      >
        {/* Adjusted padding and border radius for smaller screens */}
        <div className="bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 shadow-2xl">
          
          {/* Header */}
          <div className="flex flex-col items-center justify-center text-center mb-8 sm:mb-10">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-[0_0_30px_rgba(6,182,212,0.3)] mb-5 sm:mb-6">
              <KeyRound className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              WELCOME BACK
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-2 font-medium">
              Secure access to the Admin Portal
            </p>
          </div>

          {/* Dynamic Feedback Message */}
          <AnimatePresence>
            {feedback.message && (
              <motion.div 
                initial={{ opacity: 0, height: 0, mb: 0 }}
                animate={{ opacity: 1, height: "auto", mb: 20 }}
                exit={{ opacity: 0, height: 0, mb: 0 }}
                className="overflow-hidden"
              >
                <div className={`rounded-xl border p-3 sm:p-4 flex items-center gap-3 text-xs sm:text-sm font-bold ${
                  feedback.type === 'success' 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                }`}>
                  {feedback.type === 'success' ? <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> : <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />}
                  <p>{feedback.message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
            
            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@organization.com"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl pl-11 sm:pl-12 pr-4 py-3 sm:py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-slate-950 transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between pl-1 pr-2">
                <label htmlFor="password" className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Password
                </label>
                <Link to="/forgot-password" className="text-[9px] sm:text-[10px] font-bold text-cyan-500 hover:text-cyan-400 transition-colors">
                  Forgot?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input 
                  type="password" 
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl pl-11 sm:pl-12 pr-4 py-3 sm:py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-slate-950 transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading || feedback.type === 'success'}
              className="w-full mt-6 sm:mt-8 py-3.5 sm:py-4 rounded-xl font-bold text-sm uppercase tracking-widest text-white transition-all duration-300 relative overflow-hidden group shadow-xl disabled:opacity-80 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 transition-transform duration-500 group-hover:scale-105" />
              <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-md">
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" /> Authenticating...
                  </>
                ) : feedback.type === 'success' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> Success
                  </>
                ) : (
                  <>
                    Login <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>

            {/* Sign Up Link */}
            <div className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-white/5 text-center">
              <p className="text-slate-400 text-xs sm:text-sm">
                Don't have an admin account?{' '}
                <button 
                  type="button" 
                  onClick={() => navigate("/signup")} 
                  className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors border-b border-transparent hover:border-cyan-300 pb-0.5 ml-1"
                >
                  Apply Here
                </button>
              </p>
            </div>

          </form>
        </div>
        
        {/* Footer Text */}
        <p className="text-center text-slate-500 text-[9px] sm:text-[10px] mt-5 sm:mt-6 flex items-center justify-center gap-1.5 uppercase tracking-widest">
          <ShieldCheck className="w-3 h-3" /> Protected Area • Authorized Personnel Only
        </p>
      </motion.div>

    </div>
  );
};

export default Login;