import React, { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Heart, BookOpen, Utensils, Waves, 
  Leaf, Flower2, Zap, ShieldCheck, 
  ArrowLeft, Lock, Info, CheckCircle2,
  Loader2
} from "lucide-react";
import toast from "react-hot-toast";
import config from '../config.json';

// ========================================================================
// 1. CAUSE DICTIONARY
// ========================================================================
const CAUSE_DICTIONARY = {
  food: { title: "Free Food Program", icon: Utensils, gradient: "from-orange-500 to-red-600", color: "text-orange-500", focusRing: "focus:ring-orange-500/50", unitCost: 25, unitName: "Meals Served" },
  tribal: { title: "Tribal Education", icon: BookOpen, gradient: "from-emerald-500 to-teal-600", color: "text-emerald-500", focusRing: "focus:ring-emerald-500/50", unitCost: 1200, unitName: "Months of Education" },
  youth: { title: "Youth Skill Training", icon: Zap, gradient: "from-cyan-500 to-blue-600", color: "text-cyan-500", focusRing: "focus:ring-cyan-500/50", unitCost: 5000, unitName: "Youths Trained" },
  women: { title: "Women Empowerment", icon: Flower2, gradient: "from-fuchsia-500 to-purple-600", color: "text-fuchsia-500", focusRing: "focus:ring-fuchsia-500/50", unitCost: 8000, unitName: "Micro-Businesses" },
  disaster: { title: "Disaster Relief", icon: Waves, gradient: "from-rose-500 to-red-600", color: "text-rose-500", focusRing: "focus:ring-rose-500/50", unitCost: 1500, unitName: "Emergency Kits" },
  eco: { title: "Plant Trees", icon: Leaf, gradient: "from-lime-500 to-green-600", color: "text-lime-500", focusRing: "focus:ring-lime-500/50", unitCost: 150, unitName: "Trees Planted" }
};

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function CheckoutAdvanced() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [causeData, setCauseData] = useState(CAUSE_DICTIONARY.food); 
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", pan: ""
  });

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const causeParam = searchParams.get("cause");
    const amountParam = searchParams.get("amount");

    if (causeParam && CAUSE_DICTIONARY[causeParam]) {
      setCauseData(CAUSE_DICTIONARY[causeParam]);
    }
    if (amountParam) {
      setAmount(amountParam);
    }
  }, [location]);

  const numAmount = Number(amount) || 0;
  const impactValue = Math.floor(numAmount / causeData.unitCost);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      // --- INITIALIZE RAZORPAY ---
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        toast.error("Razorpay SDK failed to load. Check your connection.");
        setLoading(false);
        return;
      }

      // Create Order
      const res = await fetch(`${config.VITE_BACKEND_HOST_URL}/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: numAmount }),
      });
      
      if (!res.ok) throw new Error("Failed to create order");
      const order = await res.json();

      const options = {
        key: config.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "SEVA PATRA FOUNDATION",
        description: `Donation for ${causeData.title}`,
        order_id: order.id,
        handler: async function (response) {
          try {
            const verifyRes = await fetch(
              `${config.VITE_BACKEND_HOST_URL}/payment-status?paymentId=${response.razorpay_payment_id}`,
              { method: "GET" }
            );
            const verifyData = await verifyRes.json();

            if (verifyData.status === "captured") {
              toast.success("Payment Successful! Generating Receipt...");

              // 1. --- LOG TO GOOGLE SHEETS ONLY ON SUCCESSFUL PAYMENT ---
              const scriptUrl = "https://script.google.com/macros/s/AKfycbxp2cx51yPpqH6NnEpT39RS9uzbKsReViX5holmbGW8olIG9lHYi7kiZm8q9Qba0Uod/exec";
              const sheetData = new URLSearchParams({
                FullName: formData.name,
                Email: formData.email,
                Phone: formData.phone,
                PanNumber: formData.pan || "N/A",
                Amount: amount,
                Cause: causeData.title
              });

              // Fire and forget to Google Sheets
              fetch(scriptUrl, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: sheetData
              }).catch(err => console.error("Sheet Logging Failed:", err));
              
              // 2. --- NAVIGATE TO SUCCESS PAGE ---
              navigate("/success", { 
                state: { 
                  paymentId: response.razorpay_payment_id,
                  amount: numAmount,
                  name: formData.name,
                  causeTitle: causeData.title,
                  impact: impactValue,
                  unit: causeData.unitName,
                  email: formData.email
                } 
              });
            } else {
              toast.error(`Payment status: ${verifyData.status}`);
            }
          } catch (error) {
            console.error("❌ Verification error:", error);
            toast.error("Error verifying payment status");
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: { color: "#02040a" },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on("payment.failed", function (response) {
        toast.error(`Payment Failed: ${response.error.description}`);
      });
      rzp1.open();

    } catch (error) {
      console.error("❌ Payment error:", error);
      toast.error("Failed to initiate payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[100dvh] bg-[#02040a] font-sans text-slate-200 selection:bg-white/20 overflow-x-hidden flex flex-col justify-center py-12 md:py-24 lg:py-32">
      
      {/* Background FX based on Cause Color */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <div className={`absolute top-0 right-0 w-[100vw] md:w-[50vw] h-[60vh] bg-gradient-to-bl ${causeData.gradient} opacity-[0.07] blur-[150px] rounded-full`} />
        <div className={`absolute bottom-0 left-0 w-[100vw] md:w-[50vw] h-[60vh] bg-gradient-to-tr ${causeData.gradient} opacity-[0.07] blur-[150px] rounded-full`} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
        
        {/* Back Button */}
        <Link to="/donate" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 md:mb-10 font-medium text-sm w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Causes
        </Link>

        {/* SPLIT SCREEN CARD */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col lg:flex-row w-full bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden"
        >
          {/* LEFT PANEL: IMPACT SUMMARY */}
          <div className="w-full lg:w-2/5 relative overflow-hidden bg-slate-950 p-6 sm:p-8 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div className={`absolute inset-0 bg-gradient-to-br ${causeData.gradient} opacity-10 mix-blend-screen pointer-events-none`} />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6 sm:mb-10">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br ${causeData.gradient} flex items-center justify-center text-white shadow-lg shrink-0`}>
                  <causeData.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-white font-bold tracking-widest uppercase text-[10px] sm:text-xs md:text-sm">Donation Summary</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 md:mb-3 leading-tight">
                {causeData.title}
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 sm:mb-8">
                You are making a direct difference. Modify your amount below to see how your impact scales.
              </p>

              {/* Amount Editor */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 mb-6 group focus-within:border-white/30 transition-all">
                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-2 block">Contribution Amount</span>
                <div className="flex items-center text-3xl sm:text-4xl md:text-5xl font-black text-white">
                  <span className={`bg-gradient-to-r ${causeData.gradient} bg-clip-text text-transparent mr-1 md:mr-2`}>₹</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="bg-transparent w-full focus:outline-none text-white placeholder-slate-700 min-w-0"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Impact Output */}
              <div className={`bg-gradient-to-br ${causeData.gradient} p-[1px] rounded-2xl`}>
                <div className="bg-slate-950 rounded-[15px] p-4 sm:p-5">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-1 block">Guaranteed Impact</span>
                  <div className="flex items-center gap-3">
                    <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${causeData.color} fill-current shrink-0`} />
                    <span className="text-lg sm:text-xl font-bold text-white">
                      {impactValue > 0 ? impactValue : 0} <span className="font-medium text-slate-300 text-sm sm:text-base ml-1">{causeData.unitName}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="relative z-10 mt-8 sm:mt-12 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 text-slate-400 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 shrink-0" />
                <span>Verified Non-Profit Organization</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-xs sm:text-sm">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 shrink-0" />
                <span>100% Secure Encrypted Payment</span>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: PAYMENT FORM */}
          <div className="w-full lg:w-3/5 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 md:mb-8">Donor Details</h3>
            
            <form onSubmit={handlePayment} className="space-y-5 sm:space-y-6">
              
              {/* Personal Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 pl-1">Full Name *</label>
                  <input 
                    required type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g. Rahul Sharma"
                    className={`w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-sm sm:text-base text-white placeholder-slate-600 focus:outline-none focus:ring-2 ${causeData.focusRing} transition-all`}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 pl-1">Email Address *</label>
                  <input 
                    required type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="e.g. rahul@example.com"
                    className={`w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-sm sm:text-base text-white placeholder-slate-600 focus:outline-none focus:ring-2 ${causeData.focusRing} transition-all`}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 pl-1">Phone Number *</label>
                  <input 
                    required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91"
                    className={`w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-sm sm:text-base text-white placeholder-slate-600 focus:outline-none focus:ring-2 ${causeData.focusRing} transition-all`}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center justify-between text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 pl-1">
                    <span>PAN Number</span>
                    <span className="text-cyan-500 flex items-center gap-1 text-[8px] sm:text-[9px]"><Info className="w-3 h-3"/> For 80G Tax</span>
                  </label>
                  <input 
                    type="text" name="pan" value={formData.pan} onChange={handleInputChange} placeholder="ABCDE1234F"
                    className={`w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-sm sm:text-base text-white placeholder-slate-600 focus:outline-none focus:ring-2 ${causeData.focusRing} transition-all uppercase`}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={loading || !amount || numAmount <= 0}
                className="w-full mt-4 sm:mt-6 py-4 md:py-5 rounded-xl font-bold text-sm md:text-base uppercase tracking-widest text-white transition-all duration-300 relative overflow-hidden group shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${causeData.gradient} transition-transform duration-500 ${!loading && 'group-hover:scale-105'}`} />
                <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-md">
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Processing Securely...</>
                  ) : (
                    <><ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" /> Pay ₹{numAmount.toLocaleString("en-IN")} Securely</>
                  )}
                </span>
              </button>
              
              <p className="text-center text-slate-500 text-[9px] sm:text-[10px] mt-3 sm:mt-4 flex items-center justify-center gap-1">
                <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Payments are processed securely via Gateway.
              </p>

            </form>
          </div>

        </motion.div>
      </div>
    </div>
  );
}