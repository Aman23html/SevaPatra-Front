import React, { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { listingDataContext } from '../Context/ListingContext';
import Card from '../components/Card';
import { Activity, Sparkles, Filter, LayoutGrid, Calendar as CalendarIcon, History } from 'lucide-react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // Standard CSS (we override it below)

const DailyActivity = () => {
  const { listingData } = useContext(listingDataContext);

  // --- STATES ---
  const [latestData, setLatestData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // --- ANIMATION VARIANTS ---
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const itemVars = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  // --- LOGIC: Setup Latest 10 ---
  useEffect(() => {
    if (listingData?.length > 0) {
      const sorted = [...listingData].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      setLatestData(sorted.slice(0, 10)); // Top 10 latest
      
      // Auto-populate the calendar with today's data (or whatever day is selected)
      filterByDate(selectedDate, sorted);
    }
  }, [listingData]);

  // --- LOGIC: Filter by Specific Date ---
  const filterByDate = (date, dataSource = listingData) => {
    if (!dataSource) return;
    const filtered = dataSource.filter((item) => {
      const itemDate = new Date(item.date).toDateString();
      return itemDate === date.toDateString();
    });
    setFilteredData(filtered);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    filterByDate(date);
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] font-sans selection:bg-cyan-500 selection:text-white pb-32">
      
      {/* Refined Background Design (Dark Hero Header) */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-[#02040a] clip-path-hero" />
      <div className="absolute top-[500px] left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10 pt-40">
        
        {/* --- 1. PROFESSIONAL HEADER --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-500 text-[11px] font-black uppercase tracking-[0.3em] mb-6 backdrop-blur-sm"
            >
              <Activity className="w-4 h-4" /> Live Impact Feed
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9]"
            >
              Daily <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Milestones.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-slate-400 mt-8 text-xl font-medium leading-relaxed max-w-xl"
            >
              Real-time documentation of our journey. Explore our latest field operations or dive into the archives to see our history of impact.
            </motion.p>
          </div>
        </div>

        {/* --- 2. LATEST 10 UPDATES --- */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Recent Operations</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
          </div>

          {latestData?.length > 0 ? (
            <motion.div 
              variants={containerVars}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10"
            >
              {latestData.map((list) => (
                <motion.div variants={itemVars} key={list._id}>
                  <Card data={list} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
               <Loader />
            </div>
          )}
        </div>

        {/* --- 3. HISTORY EXPLORER (CALENDAR + RESULTS) --- */}
        <div className="mt-32 border-t border-slate-200 pt-20">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-600">
              <History className="w-6 h-6" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Activity Archive</h2>
          </div>

          <div className="grid lg:grid-cols-[380px_1fr] gap-12 items-start">
            
            {/* Left: Premium Calendar UI */}
            <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 sticky top-24">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4" /> Select a Date
              </h3>
              
              <div className="calendar-container">
                <Calendar 
                  onChange={handleDateChange} 
                  value={selectedDate}
                  className="w-full border-none font-sans"
                  prev2Label={null}
                  next2Label={null}
                />
              </div>
            </div>

            {/* Right: Historical Results Grid */}
            <div className="min-h-[500px]">
              <div className="mb-8">
                <p className="text-slate-500 font-medium">
                  Showing logs for: <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg ml-2">{selectedDate.toDateString()}</span>
                </p>
              </div>

              <AnimatePresence mode="wait">
                {filteredData.length > 0 ? (
                  <motion.div 
                    key={selectedDate.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                  >
                    {filteredData.map((item) => (
                      <Card key={item._id} data={item} />
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-[400px] flex flex-col items-center justify-center text-center bg-white/50 border-2 border-dashed border-slate-200 rounded-[2.5rem]"
                  >
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 grayscale opacity-50">
                      <Sparkles className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No operations logged</h3>
                    <p className="text-slate-500 text-sm max-w-xs">There are no field updates recorded for this specific date. Try selecting another day.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </div>
        </div>

      </div>

      {/* --- ELITE CALENDAR CSS OVERRIDES & STYLING --- */}
      <style jsx global>{`
        .clip-path-hero {
          clip-path: polygon(0 0, 100% 0, 100% 85%, 0% 100%);
        }
        
        /* Premium React Calendar Overrides */
        .calendar-container .react-calendar {
          width: 100% !important;
          background: transparent !important;
          border: none !important;
          font-family: inherit !important;
        }
        .react-calendar__navigation {
          margin-bottom: 1.5rem;
        }
        .react-calendar__navigation button {
          font-weight: 900;
          font-size: 1.1rem;
          color: #0f172a;
          min-width: 44px;
          background: transparent;
          border-radius: 12px;
          transition: all 0.2s;
        }
        .react-calendar__navigation button:disabled {
          background-color: transparent;
        }
        .react-calendar__navigation button:hover:not(:disabled) {
          background-color: #f1f5f9;
        }
        .react-calendar__month-view__weekdays {
          font-weight: 700;
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #64748b;
          text-decoration: none;
        }
        .react-calendar__month-view__weekdays__weekday abbr {
          text-decoration: none;
        }
        .react-calendar__tile {
          padding: 1rem 0.5rem;
          background: none;
          text-align: center;
          line-height: 16px;
          font-size: 0.9rem;
          font-weight: 600;
          color: #334155;
          border-radius: 12px;
          transition: all 0.2s;
        }
        .react-calendar__tile:enabled:hover,
        .react-calendar__tile:enabled:focus {
          background-color: #f1f5f9;
          color: #0f172a;
        }
        .react-calendar__tile--now {
          background: #e0f2fe;
          color: #0284c7;
        }
        .react-calendar__tile--now:enabled:hover,
        .react-calendar__tile--now:enabled:focus {
          background: #bae6fd;
        }
        .react-calendar__tile--active,
        .react-calendar__tile--active:enabled:hover,
        .react-calendar__tile--active:enabled:focus {
          background: #06b6d4 !important;
          color: white !important;
          box-shadow: 0 10px 25px -5px rgba(6, 182, 212, 0.4);
        }
      `}</style>
    </div>
  );
};

// Helper Loader Component
const Loader = () => (
  <div className="flex flex-col items-center justify-center">
     <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 rotate-12 animate-pulse">
        <Sparkles className="w-8 h-8 text-cyan-400" />
     </div>
     <h2 className="text-2xl font-black text-slate-900 mb-2">Syncing Archives...</h2>
     <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Loading secure field data</p>
  </div>
);

export default DailyActivity;