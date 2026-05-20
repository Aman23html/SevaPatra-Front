import React, { useState } from "react";
import { 
  motion, 
  AnimatePresence 
} from "framer-motion";
import { 
  Mail, Phone, Send, CheckCircle, Loader2, 
  Linkedin, Twitter, Instagram, 
  MessageSquare, Copy, Facebook
} from "lucide-react";

export default function ContactUsPremium() {
  return (
    <section className="relative w-full py-12 md:py-32 bg-slate-50 overflow-hidden font-sans selection:bg-[#1591b3]/20 selection:text-[#1591b3]">
      
      {/* --- BACKGROUND ARCHITECTURE --- */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none" />

      {/* Ambient Light Blobs */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[300px] md:h-[600px] bg-blue-100/60 blur-[80px] md:blur-[120px] rounded-full pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-teal-100/60 blur-[80px] md:blur-[120px] rounded-full pointer-events-none mix-blend-multiply" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="max-w-3xl mb-8 md:mb-20 mx-auto lg:mx-0 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-[#1591b3] text-[9px] md:text-xs font-bold tracking-widest uppercase mb-4 md:mb-6"
          >
            <MessageSquare className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current" />
            Get in Touch
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(2rem,8vw,4.5rem)] font-extrabold text-slate-900 leading-[1.1] tracking-tight"
          >
            Let’s Start a <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-teal-500">
              Conversation.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-start">
          
          {/* --- LEFT: COMPACT INFO BENTO GRID (Col Span 5) --- */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 md:gap-6">
            
            {/* 1. Email Card (Full Width) */}
            <BentoCard delay={0.1} className="col-span-2 p-4 md:p-8 flex flex-col justify-between min-h-[110px] md:h-48 bg-white">
              <div className="flex justify-between items-start mb-3 md:mb-6">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#1591b3]">
                  <Mail className="w-4 h-4 md:w-6 md:h-6" />
                </div>
                <CopyButton text="account@sevapatra.org" />
              </div>
              <div>
                <p className="text-[9px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5 md:mb-1">Email Us</p>
                <a href="mailto:account@sevapatra.org" className="text-[15px] sm:text-lg md:text-xl font-bold text-slate-900 hover:text-[#1591b3] transition-colors break-all">
                  account@sevapatra.org
                </a>
              </div>
            </BentoCard>

            {/* 2. Phone Card (Half Width on Mobile) */}
            <BentoCard delay={0.2} className="col-span-1 p-4 md:p-8 flex flex-col justify-between min-h-[110px] md:h-48 bg-[#1591b3] text-white">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/20 flex items-center justify-center mb-3 md:mb-6">
                <Phone className="w-4 h-4 md:w-6 md:h-6 text-white" />
              </div>
              <div>
                <p className="text-[9px] md:text-xs font-bold text-blue-100 uppercase tracking-wider mb-0.5 md:mb-1">Call Us</p>
                <a href="tel:+919102971230" className="text-[13px] sm:text-base md:text-xl font-bold leading-tight hover:text-blue-200 transition-colors break-words">
                  +91 91029<br className="md:hidden"/> 71230
                </a>
              </div>
            </BentoCard>

            {/* 3. Socials Card (Half Width on Mobile) */}
            <BentoCard delay={0.3} className="col-span-1 p-4 md:p-8 flex flex-col justify-between min-h-[110px] md:h-48 bg-white">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 mb-3 md:mb-6">
                <MessageSquare className="w-4 h-4 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-[9px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 md:mb-3">Connect</p>
                <div className="flex flex-wrap gap-1.5 md:gap-3">
                  {/* Updated Links Here */}
                  <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/company/seva-patra/" />
                  <SocialIcon Icon={Instagram} href="https://www.instagram.com/seva_patra/" />
                  <SocialIcon Icon={Facebook} href="https://www.facebook.com/people/Seva-Patra-Foundation/100091249081382/" />
                </div>
              </div>
            </BentoCard>

            {/* 4. Map Card (Full Width) */}
            <BentoCard delay={0.4} className="col-span-2 p-1.5 md:p-2 bg-white relative overflow-hidden group h-[180px] md:h-[300px]">
               {/* Updated Map Query Location */}
               <iframe 
                 src="https://maps.google.com/maps?q=Dhruv+Singh+Colony,+Dhaiya,+Dhanbad,+826004&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                 className="w-full h-full rounded-[14px] md:rounded-2xl grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                 style={{ border: 0 }} 
                 allowFullScreen="" 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 title="Seva Patra Headquarters"
               />
               
               {/* Updated Floating Address Badge for Multi-line Text */}
               <div className="absolute top-3 left-3 md:top-6 md:left-6 bg-white/95 backdrop-blur-md px-3 py-2.5 md:px-5 md:py-4 rounded-xl md:rounded-2xl border border-slate-200 shadow-lg pointer-events-none max-w-[200px] md:max-w-[280px]">
                 <p className="text-[9px] md:text-xs font-bold text-slate-900 uppercase tracking-widest mb-1 md:mb-1.5">Headquarters</p>
                 <p className="text-[8px] md:text-[10px] leading-[1.4] md:leading-relaxed font-medium text-slate-500">
                   Shammi Anand, Behind Mangaldeep Apartment, Dhruv Singh Colony, Rahargora, Dhiaya, Dhanbad, Pin Code - 826004
                 </p>
               </div>
            </BentoCard>

          </div>

          {/* --- RIGHT: PREMIUM FORM (Col Span 7) --- */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 h-full mt-2 lg:mt-0"
          >
            <div className="h-full bg-white/80 backdrop-blur-xl border border-white rounded-[1.5rem] md:rounded-[2rem] shadow-xl shadow-slate-200/50 p-5 sm:p-8 md:p-12 relative overflow-hidden">
               <ContactFormPremium />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ---------------- COMPONENT: BENTO CARD ---------------- */
function BentoCard({ children, className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ y: -4, shadow: "0 20px 40px -10px rgba(0,0,0,0.1)" }}
      className={`rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- COMPONENT: COMPACT SOCIAL ICON ---------------- */
function SocialIcon({ Icon, href }) {
  return (
    <a 
      href={href} 
      target="_blank"
      rel="noopener noreferrer"
      className="w-7 h-7 md:w-12 md:h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-[#1591b3] hover:border-[#1591b3] hover:text-white transition-all duration-200 hover:scale-110 active:scale-95"
    >
      <Icon className="w-3 h-3 md:w-5 md:h-5" />
    </a>
  );
}

/* ---------------- COMPONENT: COPY BUTTON ---------------- */
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy} 
      className="p-1.5 md:p-2.5 rounded-full hover:bg-slate-50 text-slate-400 hover:text-[#1591b3] transition-colors border border-transparent hover:border-slate-100 focus:outline-none"
      title="Copy to clipboard"
    >
      {copied ? <CheckCircle className="w-3.5 h-3.5 md:w-5 md:h-5 text-green-500" /> : <Copy className="w-3.5 h-3.5 md:w-5 md:h-5" />}
    </button>
  );
}

// https://script.google.com/macros/s/AKfycbwCjA63mbCavYtw2_q1kYHDi092WuQFdVJxT4Rlx_BzCOw-YKuZHA9AOZV3cj39DVgeuA/exec

/* ---------------- COMPONENT: COMPACT PREMIUM FORM ---------------- */
function ContactFormPremium() {
  const [formState, setFormState] = useState("idle");

 const handleSubmit = (e) => {
  e.preventDefault();
  setFormState("loading");

  const url = "https://script.google.com/macros/s/AKfycbxce8g0SLTOKlrfTslQhbnHOUB81gZpZUlUPMY-ykACQcqwZH4CL2dwpMBzhugs8BL4xQ/exec";

  const formData = new URLSearchParams({
    FirstName: e.target.firstname.value,
    LastName: e.target.lastname.value,
    Email: e.target.email.value,
    Phone: e.target.phone.value,
    Message: e.target.message.value
  });

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    alert(data);
    setFormState("success");
    e.target.reset();   // ✅ clear form
  })
  .catch(error => {
    console.error(error);
    alert("Failed to send message");
    setFormState("idle");
  });
};

  return (
    <form onSubmit={handleSubmit} className="relative z-10 flex flex-col h-full">
      <div className="mb-6 md:mb-10">
        <h3 className="text-xl md:text-3xl font-bold text-slate-900 mb-1.5 md:mb-2">Send us a message</h3>
        <p className="text-xs md:text-base text-slate-500">We'll get back to you within 24 hours.</p>
      </div>

      <div className="space-y-4 md:space-y-6 flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <InputGroup label="First Name" name='firstname' placeholder="John" />
          <InputGroup label="Last Name" name='lastname' placeholder="Doe" />
        </div>
        <InputGroup label="Email Address" type="email"  name='email' placeholder="john@example.com" />
        <InputGroup label="Phone Number" type="tel" name='phone'  placeholder="+91 90000 00000" />
        <InputGroup label="Message" type="textarea" name='message'  placeholder="Tell us about your inquiry..." />
      </div>

      <div className="mt-6 md:mt-10">
        <button 
          disabled={formState !== "idle"}
          className="w-full group relative flex items-center justify-center gap-2 md:gap-3 bg-slate-900 text-white rounded-xl h-12 md:h-14 font-bold overflow-hidden transition-all hover:shadow-lg hover:shadow-slate-900/20 active:scale-[0.99] disabled:opacity-80 disabled:cursor-not-allowed text-sm md:text-base"
        >
           <div className="absolute inset-0 bg-gradient-to-r from-[#1591b3] to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
           
           <div className="relative z-10 flex items-center gap-2">
              <AnimatePresence mode="wait">
                {formState === "idle" && (
                  <motion.div 
                    key="idle"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5 md:w-5 md:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.div>
                )}
                
                {formState === "loading" && (
                  <motion.div 
                    key="loading"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                  >
                    <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                  </motion.div>
                )}

                {formState === "success" && (
                  <motion.div 
                    key="success"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Message Sent!</span>
                  </motion.div>
                )}
              </AnimatePresence>
           </div>
        </button>
      </div>
    </form>
  );
}

function InputGroup({ label, type = "text", placeholder , name}) {
  return (
    <div className="group relative">
      <label className="block text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 md:mb-2 group-focus-within:text-[#1591b3] transition-colors pl-1">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea 
          placeholder={placeholder}
          name={name} 
          rows="3"
          required
          className="w-full bg-slate-50 border-b-2 border-slate-200 rounded-t-lg md:rounded-t-xl px-3 py-2.5 md:px-4 md:py-4 text-xs md:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1591b3] focus:bg-slate-100 transition-all resize-none shadow-sm"
        />
      ) : (
        <input 
          type={type} 
          placeholder={placeholder}
          name={name} 
          required
          className="w-full bg-slate-50 border-b-2 border-slate-200 rounded-t-lg md:rounded-t-xl px-3 py-2.5 md:px-4 md:py-4 text-xs md:text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1591b3] focus:bg-slate-100 transition-all shadow-sm"
        />
      )}
    </div>
  );
}