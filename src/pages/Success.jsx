import React, { useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf"; // Import jsPDF
import { 
  CheckCircle2, 
  Home, 
  Heart, 
  Download, 
  Share2, 
  Receipt,
  Sparkles
} from "lucide-react";

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const paymentData = location.state;

  // Protect route
  useEffect(() => {
    if (!paymentData) {
      navigate("/");
    }
  }, [paymentData, navigate]);

  if (!paymentData) return null;

  // --- FUNCTION: Generate & Download Professional PDF Receipt ---
  const handleDownloadReceipt = () => {
    // Create a new PDF document (A4 size)
    const doc = new jsPDF("p", "mm", "a4");
    
    // Formatting constants
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const accentColor = "#06b6d4"; // Cyan
    const darkColor = "#02040a";
    const emeraldColor = "#10b981";

    // 1. Outer Border
    doc.setDrawColor(6, 182, 212); // Cyan border
    doc.setLineWidth(0.5);
    doc.rect(10, 10, pageWidth - 20, doc.internal.pageSize.getHeight() - 20);

    // 2. Header Section
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(darkColor);
    doc.text("SEVA PATRA FOUNDATION", pageWidth / 2, 30, { align: "center" });
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Shammi Anand, Behind Mangaldeep Apartment, Dhruv Singh Colony, Rahargora, Dhiaya, Dhanbad", pageWidth / 2, 38, { align: "center" });
    doc.text("Email: account@sevapatra.org | Phone: +91 91029 71230", pageWidth / 2, 44, { align: "center" });

    // 3. Official 80G Badge
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(16, 185, 129); // Emerald
    doc.text("OFFICIAL DONATION RECEIPT ", pageWidth / 2, 58, { align: "center" });
    
    // Divider Line
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, 65, pageWidth - margin, 65);

    // 4. Receipt Meta Information
    doc.setFontSize(10);
    doc.setTextColor(darkColor);
    const currentDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    const receiptNo = `RCPT-${Math.floor(100000 + Math.random() * 900000)}`;
    
    doc.text(`Receipt No: ${receiptNo}`, margin, 75);
    doc.text(`Date: ${currentDate}`, pageWidth - margin, 75, { align: "right" });

    // 5. Donor Details Box
    doc.setFillColor(245, 248, 250);
    doc.rect(margin, 85, pageWidth - (margin * 2), 40, "F");
    
    doc.setFontSize(11);
    doc.setTextColor(accentColor);
    doc.text("DONOR DETAILS", margin + 5, 93);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(darkColor);
    doc.text(`Name:`, margin + 5, 103);
    doc.setFont("helvetica", "bold");
    doc.text(paymentData.name.toUpperCase(), margin + 30, 103);

    doc.setFont("helvetica", "normal");
    doc.text(`Email:`, margin + 5, 113);
    doc.setFont("helvetica", "bold");
    // Placeholder email if you aren't passing it in state yet, ideally pass it from Checkout.jsx
    doc.text(paymentData.email || "Donor Email on Record", margin + 30, 113); 

    // 6. Transaction Details Box
    doc.setFillColor(245, 248, 250);
    doc.rect(margin, 135, pageWidth - (margin * 2), 50, "F");

    doc.setFontSize(11);
    doc.setTextColor(accentColor);
    doc.text("TRANSACTION DETAILS", margin + 5, 143);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(darkColor);
    
    doc.text(`Transaction ID:`, margin + 5, 153);
    doc.setFont("helvetica", "bold");
    doc.text(paymentData.paymentId, margin + 40, 153);

    doc.setFont("helvetica", "normal");
    doc.text(`Supported Cause:`, margin + 5, 163);
    doc.setFont("helvetica", "bold");
    doc.text(paymentData.causeTitle, margin + 40, 163);

    doc.setFont("helvetica", "normal");
    doc.text(`Donation Amount:`, margin + 5, 175);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`INR ${Number(paymentData.amount).toLocaleString('en-IN')}.00`, margin + 40, 175);

    // 7. Impact Section (Conditional)
    if (paymentData.impact > 0) {
      doc.setFontSize(11);
      doc.setTextColor(16, 185, 129); // Emerald
      doc.text(`Impact Generated: You funded ${paymentData.impact} ${paymentData.unit}!`, margin, 195);
    }

    // 8. Thank you note & Pan Info
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.setFont("helvetica", "italic");
    doc.text("All donations are eligible for 50% tax deduction under Section 80G of the Income Tax Act, 1961.", margin, 210, { maxWidth: pageWidth - (margin * 2) });
    doc.text("We sincerely thank you for your generous contribution toward building a better future.", margin, 220);

    // 9. Signatures
    doc.setFont("helvetica", "normal");
    doc.setTextColor(darkColor);
    doc.text("_______________________", pageWidth - margin - 40, 250);
    doc.setFont("helvetica", "bold");
    doc.text("Authorized Signatory", pageWidth - margin - 40, 258);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Seva Patra Foundation", pageWidth - margin - 40, 264);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("This is a computer-generated receipt and does not require a physical signature.", pageWidth / 2, 280, { align: "center" });

    // Save PDF
    doc.save(`SevaPatra_80G_Receipt_${paymentData.paymentId}.pdf`);
  };

  // --- FUNCTION: Handle Web Share ---
  const handleShare = async () => {
    const shareData = {
      title: 'I just donated to Seva Patra Foundation!',
      text: `I just donated ₹${paymentData.amount} to support the ${paymentData.causeTitle}. Join me in making a real impact today!`,
      url: window.location.origin + '/donate'
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Sharing was cancelled or failed.", err);
      }
    } else {
      navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      alert("Link copied to clipboard! You can now paste it to share on WhatsApp or Social Media.");
    }
  };

  return (
    <div className="relative min-h-[100dvh] bg-[#02040a] font-sans text-slate-200 flex flex-col items-center justify-center px-4 pt-32 pb-16 overflow-y-auto">
      
      {/* Background Celebration FX */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.15 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute w-[600px] h-[600px] bg-emerald-500 blur-[150px] rounded-full" 
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-lg bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative z-10 my-auto"
      >
        {/* Animated Checkmark */}
        <div className="flex justify-center mb-6 relative">
          <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full" />
          <motion.div 
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-20 h-20 bg-emerald-500/10 rounded-[1.5rem] flex items-center justify-center border border-emerald-500/30 relative z-10"
          >
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </motion.div>
        </div>

        {/* Header Text */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-white mb-2 tracking-tight">
            Thank You, {paymentData.name.split(' ')[0]}!
          </h1>
          <p className="text-slate-400 text-sm">
            Your generous contribution is making a real difference.
          </p>
        </div>

        {/* Digital Receipt Card */}
        <div className="bg-slate-950/50 border border-white/10 rounded-2xl p-6 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Receipt className="w-24 h-24" />
          </div>
          
          <div className="space-y-4 relative z-10">
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Amount Donated</span>
                <span className="text-2xl font-black text-white">₹{Number(paymentData.amount).toLocaleString('en-IN')}</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-emerald-500 mb-1">Status</span>
                <span className="text-sm font-bold text-white">Successful</span>
              </div>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-medium">Cause</span>
              <span className="text-white font-bold text-right">{paymentData.causeTitle}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-medium">Transaction ID</span>
              <span className="text-white font-mono text-xs">{paymentData.paymentId}</span>
            </div>

            {paymentData.impact > 0 && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-400">Impact Generated: {paymentData.impact} {paymentData.unit}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button 
            onClick={handleDownloadReceipt}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-white text-slate-950 font-black uppercase tracking-widest text-xs hover:bg-slate-200 transition-colors"
          >
            <Download className="w-4 h-4" /> Download 80G Receipt
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <Link to="/" className="flex items-center justify-center gap-2 py-4 rounded-xl bg-slate-800 text-white font-bold text-xs uppercase tracking-widest hover:bg-slate-700 transition-colors border border-white/5">
              <Home className="w-4 h-4" /> Home
            </Link>

            <button 
              onClick={handleShare}
              className="flex items-center justify-center gap-2 py-4 rounded-xl bg-slate-800 text-white font-bold text-xs uppercase tracking-widest hover:bg-slate-700 transition-colors border border-white/5"
            >
              <Share2 className="w-4 h-4" /> Share Impact
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center mt-8 text-[10px] uppercase tracking-widest font-bold text-slate-500 flex items-center justify-center gap-2">
          <Heart className="w-3 h-3 text-rose-500 fill-current" /> Seva Patra Foundation
        </p>

      </motion.div>
    </div>
  );
}