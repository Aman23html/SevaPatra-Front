import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Type, 
  FileText, 
  Upload,
  ShieldCheck
} from 'lucide-react';

import {useNavigate }from 'react-router-dom'
import { listingDataContext } from '../Context/ListingContext';
import { userDataContext } from '../Context/UserContext';
import Login from './Login';
import Admin from './Admin';

function ListingPage() {
  let navigate = useNavigate()
  let {title,setTitle,
        description, setDescription,
        date,setDate,
        frontEndImage1, setFrontEndImage1,
         frontEndImage2, setFrontEndImage2,
          frontEndImage3, setFrontEndImage3,
          frontEndImage4, setFrontEndImage4,
          frontEndImage5, setFrontEndImage5,
           backEndImage1, setBackEndImage1,
           backEndImage2, setBackEndImage2,
           backEndImage3, setBackEndImage3,
           backEndImage4, setBackEndImage4,
           backEndImage5, setBackEndImage5, handleAddListing} = useContext(listingDataContext)

           const { userData, loading, getCurrentUser  } = useContext(userDataContext);


           const handleImage1 = (e)=>{
            let file = e.target.files[0]
            setBackEndImage1(file)
            setFrontEndImage1(URL.createObjectURL(file))
           }
           const handleImage2 = (e)=>{
            let file = e.target.files[0]
            setBackEndImage2(file)
            setFrontEndImage2(URL.createObjectURL(file))
           }
           const handleImage3 = (e)=>{
            let file = e.target.files[0]
            setBackEndImage3(file)
            setFrontEndImage3(URL.createObjectURL(file))
           }
           const handleImage4 = (e)=>{
            let file = e.target.files[0]
            setBackEndImage4(file)
            setFrontEndImage4(URL.createObjectURL(file))
           }
           const handleImage5 = (e)=>{
            let file = e.target.files[0]
            setBackEndImage5(file)
            setFrontEndImage5(URL.createObjectURL(file))
           }

//            useEffect(() => {
//   getCurrentUser();   // 🔥 FORCE CHECK USER
// }, []);

           


if (loading) {
  return (
    <div className="text-white text-center mt-20 text-xl">
      Loading...
    </div>
  );
}

return (
  <div>
    
  
    <div className="relative min-h-screen bg-[#02040a] font-sans text-slate-200 py-24 px-4 overflow-hidden">
      
      {/* Background FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[50vh] bg-cyan-900/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[50vh] bg-blue-900/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      {!userData ? <Login /> : 
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto max-w-4xl relative z-10"
      >
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            <Plus className="w-3.5 h-3.5" /> Project Management
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-3">
            Admin <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Listing.</span>
          </h1>
        </div>

        <form className="space-y-10" onSubmit={async (e)=>{
          e.preventDefault()
          await handleAddListing()
          navigate("/dailyact")
          console.log(title)
        }}>
          
          {/* TEXTUAL CONTENT SECTION */}
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <label className="text-[14px] font-bold uppercase tracking-widest text-slate-400 pl-1">Title</label>
                <input type="text" required placeholder="Project Name" className="w-full bg-slate-950/50 border-2 border-[#555656] rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 transition-all" onChange={(e)=>setTitle(e.target.value)} value={title} />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[14px] font-bold uppercase tracking-widest text-slate-400 pl-1">Date</label>
                <input type="date" required className="w-full bg-slate-950/50 border-2 border-[#555656] rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all color-scheme-dark" onChange={(e)=>setDate(e.target.value)} value={date} />
              </div>
              <div className="col-span-1 md:col-span-2 flex flex-col gap-3">
                <label className="text-[14px] font-bold uppercase tracking-widest text-slate-400 pl-1">Description</label>
                <textarea required rows="4" placeholder="Story details..." className="w-full bg-slate-950/50 border-2 border-[#555656] rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-purple-500 transition-all h-[120px] resize-none" onChange={(e)=>setDescription(e.target.value)} value={description}/>
              </div>
            </div>
          </div>

          {/* IMAGE UPLOAD SECTION (Individual Manual Inputs) */}
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
               <Upload className="w-5 h-5 text-emerald-400" /> Media Attachments
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              
              {/* Image 1 Block */}
              <div className="w-[100%] flex flex-col items-start justify-center gap-[10px]">
                <label htmlFor="img1" className="text-[20px] text-slate-400 font-medium">Image 1</label>
                <div className="flex items-center justify-start w-[100%] h-[45px] border-[#555656] border-2 rounded-[10px] bg-slate-950/50 relative">
                  <input type="file" id="img1"   className="w-[100%] text-[15px] px-[10px] text-slate-400 file:hidden cursor-pointer" onChange={handleImage1} />
                  {frontEndImage1 && <div className="absolute right-2 w-8 h-8 rounded-md overflow-hidden border border-white/20"><img src={frontEndImage1} className="w-full h-full object-cover" /></div>}
                </div>
              </div>

              {/* Image 2 Block */}
              <div className="w-[100%] flex flex-col items-start justify-center gap-[10px]">
                <label htmlFor="img2" className="text-[20px] text-slate-400 font-medium">Image 2</label>
                <div className="flex items-center justify-start w-[100%] h-[45px] border-[#555656] border-2 rounded-[10px] bg-slate-950/50 relative">
                  <input type="file" id="img2"  className="w-[100%] text-[15px] px-[10px] text-slate-400 file:hidden cursor-pointer" onChange={handleImage2}/>
                  {frontEndImage2 && <div className="absolute right-2 w-8 h-8 rounded-md overflow-hidden border border-white/20"><img src={frontEndImage2} className="w-full h-full object-cover" /></div>}
                </div>
              </div>

              {/* Image 3 Block */}
              <div className="w-[100%] flex flex-col items-start justify-center gap-[10px]">
                <label htmlFor="img3" className="text-[20px] text-slate-400 font-medium">Image 3</label>
                <div className="flex items-center justify-start w-[100%] h-[45px] border-[#555656] border-2 rounded-[10px] bg-slate-950/50 relative">
                  <input type="file" id="img3" className="w-[100%] text-[15px] px-[10px] text-slate-400 file:hidden cursor-pointer" onChange={handleImage3}/>
                  {frontEndImage3 && <div className="absolute right-2 w-8 h-8 rounded-md overflow-hidden border border-white/20"><img src={frontEndImage3} className="w-full h-full object-cover" /></div>}
                </div>
              </div>

              {/* Image 4 Block */}
              <div className="w-[100%] flex flex-col items-start justify-center gap-[10px]">
                <label htmlFor="img4" className="text-[20px] text-slate-400 font-medium">Image 4</label>
                <div className="flex items-center justify-start w-[100%] h-[45px] border-[#555656] border-2 rounded-[10px] bg-slate-950/50 relative">
                  <input type="file" id="img4" className="w-[100%] text-[15px] px-[10px] text-slate-400 file:hidden cursor-pointer" onChange={handleImage4}/>
                  {frontEndImage4 && <div className="absolute right-2 w-8 h-8 rounded-md overflow-hidden border border-white/20"><img src={frontEndImage4} className="w-full h-full object-cover" /></div>}
                </div>
              </div>

              {/* Image 5 Block */}
              <div className="w-[100%] flex flex-col items-start justify-center gap-[10px]">
                <label htmlFor="img5" className="text-[20px] text-slate-400 font-medium">Image 5</label>
                <div className="flex items-center justify-start w-[100%] h-[45px] border-[#555656] border-2 rounded-[10px] bg-slate-950/50 relative">
                  <input type="file" id="img5" className="w-[100%] text-[15px] px-[10px] text-slate-400 file:hidden cursor-pointer" onChange={handleImage5} />
                  {frontEndImage5 && <div className="absolute right-2 w-8 h-8 rounded-md overflow-hidden border border-white/20"><img src={frontEndImage5} className="w-full h-full object-cover" /></div>}
                </div>
              </div>

            </div>
          </div>

          <button type="submit" className="w-full py-5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-black uppercase tracking-[0.3em] text-sm shadow-2xl hover:scale-[1.01] transition-all">
            Submit New Project
          </button>
        </form>
      </motion.div>
      
      }
    </div>
  
    
    
  </div>
);

  

  
};

export default ListingPage;