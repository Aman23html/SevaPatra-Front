import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Home, 
  LogIn, 
  LogOut, 
  Menu, 
  X,
  User,
  Settings,
  ChevronDown,
  Bell
} from 'lucide-react';
import axios from 'axios';
import { authDataContext } from '../../Context/AuthContext';
import { userDataContext } from '../../Context/UserContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { serverUrl } = useContext(authDataContext);
  const { userData, setUserData } = useContext(userDataContext);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const closeDropdown = (e) => {
      if (!e.target.closest('.profile-container')) setProfileDropdownOpen(false);
    };
    window.addEventListener('click', closeDropdown);
    return () => window.removeEventListener('click', closeDropdown);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(serverUrl + "/api/auth/logout", {}, { withCredentials: true });
      setUserData(null);
      localStorage.removeItem("adminAuth"); // Keeping sync with your Admin logic
      navigate('/admin');
    } catch (error) {
      console.error("Logout failed", error);
      setUserData(null);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#02040a]/80 backdrop-blur-xl border-b border-white/10 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 max-w-7xl flex items-center justify-between">
          
          {/* 1. Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-white font-black text-lg leading-none group-hover:text-cyan-400 transition-colors">SEVA PATRA</h1>
              <span className="text-cyan-500 font-bold uppercase tracking-widest text-[9px]">Foundation</span>
            </div>
          </Link>

          {/* 2. Center Links */}
          <div className="hidden md:flex items-center bg-slate-900/50 backdrop-blur-md border border-white/5 rounded-full p-1.5">
            <Link to="/" className={`relative px-5 py-2 rounded-full flex items-center gap-2 text-sm font-bold transition-colors ${location.pathname === '/' ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              {location.pathname === '/' && (
                <motion.div layoutId="activeNav" className="absolute inset-0 bg-white/10 rounded-full" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
              )}
              <Home className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Home</span>
            </Link>
          </div>

          {/* 3. Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {!userData ? (
              <Link to="/admin/login">
                <button className="flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all">
                  <LogIn className="w-4 h-4 text-cyan-400" /> Login
                </button>
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                {/* Profile Dropdown */}
                <div className="relative profile-container">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setProfileDropdownOpen(!profileDropdownOpen); }}
                    className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-full bg-slate-900 border border-white/10 hover:border-white/20 transition-all"
                  >
                    <img 
                      src={userData.avatar || `https://ui-avatars.com/api/?name=${userData.name}&background=06b6d4&color=fff`} 
                      className="w-8 h-8 rounded-full border border-white/20 object-cover" 
                      alt="Profile" 
                    />
                    <span className="text-white text-xs font-bold">{userData.name?.split(' ')[0]}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {profileDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-56 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
                      >
                        <div className="p-4 border-b border-white/5 bg-white/5">
                          <p className="text-white font-bold text-sm truncate">{userData.name}</p>
                          <p className="text-slate-400 text-[10px] truncate">{userData.email}</p>
                        </div>
                        <div className="p-2">
                          <Link to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-sm">
                            <User className="w-4 h-4 text-cyan-400" /> My Profile
                          </Link>
                          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-colors text-sm font-bold">
                            <LogOut className="w-4 h-4" /> Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* 4. Mobile Toggle */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-xl bg-slate-900 border border-white/10 text-white">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-[#02040a] p-6 md:hidden flex flex-col"
          >
            <div className="flex justify-between items-center mb-10">
              <span className="text-cyan-500 font-black tracking-widest text-xs uppercase">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-full bg-white/5 text-white"><X /></button>
            </div>

            <div className="space-y-4">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 text-white font-bold text-lg border border-white/5">
                <Home className="text-cyan-400" /> Home
              </Link>
              
              {userData && (
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 text-white font-bold text-lg border border-white/5">
                  <User className="text-cyan-400" /> My Profile
                </Link>
              )}
            </div>

            <div className="mt-auto pb-10">
              {!userData ? (
                <Link to="/admin/login" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full py-4 rounded-2xl bg-cyan-500 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2">
                    <LogIn className="w-5 h-5" /> Login
                  </button>
                </Link>
              ) : (
                <button onClick={handleLogout} className="w-full py-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                  <LogOut className="w-5 h-5" /> Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;