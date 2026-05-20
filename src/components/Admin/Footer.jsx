import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, LifeBuoy, Server } from 'lucide-react';

const AdminFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#02040a] font-sans text-slate-400 border-t border-white/5 overflow-hidden z-20 mt-auto">
      
      {/* Subtle Background FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.02] mix-blend-overlay" />
        <div className="absolute bottom-[-50%] left-1/2 -translate-x-1/2 w-[50vw] h-[50vh] bg-cyan-900/10 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-6 md:py-8 relative z-10 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Copyright & Security Status */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-xs md:text-sm text-center sm:text-left">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">
              <ShieldCheck className="w-3 h-3" /> Secure Portal
            </div>
            <span>© {currentYear} Seva Patra Foundation. All rights reserved.</span>
          </div>

          {/* Essential Admin Utility Links */}
          <div className="flex items-center gap-5 sm:gap-8 text-xs font-medium">
            <Link to="/" className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
              HOME
            </Link>
            <Link to="/admin/support" className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
              <LifeBuoy className="w-3.5 h-3.5" /> Support
            </Link>
            <Link to="/admin/system-status" className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
              <Server className="w-3.5 h-3.5" /> System Status
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default AdminFooter;