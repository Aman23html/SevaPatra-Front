import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import { Quote, Star, BadgeCheck, Activity } from "lucide-react";

// --- IMPORT YOUR ASSETS HERE ---
import Durgesh from "../../assets/Testinomial/Dergesh.webp";
import Mukund from "../../assets/Testinomial/Mukund.webp";
import Rajat from "../../assets/Testinomial/Rajat.webp";
import Sourav from "../../assets/Testinomial/Sourav.webp";

// Import Swiper styles
import "swiper/css";

/* ---------------- DATA ---------------- */
const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajat Anand",
    role: "Manager • IOCL",
    image: Rajat,
    quote: `Inspired by Swami Vivekananda's timeless words, "So long as the millions live in hunger and ignorance, I hold every man a ,traitor, who having been educated at their expense, pay not the least heed to them", this organisation, Seva Patra Foundation, is doing remarkable social work. I am immensely impressed by the commitment of Seva Patra and its dedicated volunteers. Seva Patra is an organization comprised of individuals educated at premier institutes of the country, who are passionately engaged in genuine social work. Their efforts towards alleviating hunger and providing education are commendable, and I wholeheartedly support their cause. My best wishes go out to Seva Patra for their continued growth and impact in creating positive change in our society.`,
    rating: 5
  },
  {
    id: 2,
    name: "Mukund Madhav",
    role: "Lead Engineer • Tata",
    image: Mukund,
    quote: "I feel humbled and my heart gets filled with gratitude for Seva Patra Foundation for the valuable contribution they are doing to the society through their volunteers. We are living at time when everyone just looks their own personal motives and gains, these selfless volunteers of Seva Patra are lending their helping hands to our most marginalised brothers and sisters by providing them education and basic needs. I'm very delighted to be part of Seva Patra Foundation.",
    rating: 5
  },
  {
    id: 3,
    name: "Dr. Kumar Sourav",
    role: "Researcher • Postdoc",
    image: Sourav,
    quote: "I am continually inspired by the profound impact and dedicated efforts of the Seva Patra Foundation on the lives of tribal children and underprivileged communities in Dhanbad. Their unwavering commitment to provide education, nutrition, and empowerment addresses immediate needs and lays a strong foundation for sustainable growth and development. Being an insignificant supporter, I am reassured that every contribution is an investment in a brighter, more equitable future. I feel privileged to support the Seva Patra Foundation and wholeheartedly encourage others to join their noble mission.",
    rating: 5
  },
  {
    id: 4,
    name: "Durgesh Sonwal",
    role: "Faculty • JEE",
    image: Durgesh,
    quote: "From my childhood I have been wanting to help those people who don't even get full time meal. Seva patra foundation has given me this chance. As I don't get time to directly serve the people but I can help with money. Thank you seva patra.",
    rating: 5
  },
  {
    id: 5,
    name: "Rajesh Kumar",
    role: "Alumni • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "Seva Patra's work goes beyond simply providing food. They invest in a brighter future. By equipping children with the resources they need to succeed in school, they empower them to break the cycle of poverty. They plant the seeds of hope and pave the way for a more educated and prosperous generation.",
    rating: 5
  },
  {
    id: 6,
    name: "VAIBHAV GUPTA SIR",
    role: "Alumni • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "Seva Patra has picked up a noble cause. As a community member I can confidently say their dedication to ending child hunger is unparalleled. The smiles on the children's faces and the newfound hope in their hearts speak volumes about the difference being made. I am deeply grateful for their commitment and proud to support such a compassionate cause.",
    rating: 5
  },
  {
    id: 7,
    name: "SATYAJEET DASH",
    role: "Research scholar • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "I am happy to be a part of SEVA PATRA Foundation for their unwavering dedicatihon to improving the lives of countless individuals. Their commitment to provide essential resources such as food and education has made a profound impact on the community. Thanks to their generosity, many needy people, have received vital support and opportunities for a better future. SEVA PATRA Foundation's selfless efforts truly exemplify compassion and kindness, and I cannot thank them enough for their invaluable contribution to humanity and to the society. I hope to continue this bond with SEWA PATRA as long as I have the strength to do so. Let there be light.",
    rating: 5
  },
  {
    id: 8,
    name: "Chandan Prasad",
    role: "Alumni • BIT SINDRI",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "This service is really appreciable.Today people want to grow themselves but some young educated people are coming forward for the welfare of society. They are thinking that helping society is also the duty of my life. I am also one of them who benefited in making my carrier from this service..... thanks seva Patra .",
    rating: 5
  },
  {
    id: 9,
    name: "GOPAL KEDIA",
    role: "Alumni • IIT ISM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "I feel seva patra is a good organisation and i am also connected to seva patra for a long time. They distribute food to hungry poor children and also teach them. They are good people and i know them personally, so there is no chance of cheating on the name of donation.",
    rating: 5
  },
];

/* ---------------- MAIN SECTION ---------------- */
export default function ImpactTestimonialsCompact() {
  return (
    <section className="relative py-20 md:py-24 min-h-[80vh] bg-[#02040a] overflow-hidden font-sans selection:bg-[#1591b3] selection:text-white flex flex-col justify-center">
      
      {/* --- AMBIENT ATMOSPHERE --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vh] bg-[#1591b3]/10 blur-[100px] md:blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vh] bg-indigo-900/10 blur-[100px] md:blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16 px-4">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white tracking-tight mt-20"
          >
            Voices of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1591b3] to-cyan-300">Change.</span>
          </motion.h2>
        </div>

        {/* --- CONTINUOUS MARQUEE SWIPER --- */}
        <div className="relative w-full">
          
          {/* Edge Fade Masks */}
          <div className="absolute top-0 bottom-0 left-0 w-12 md:w-32 bg-gradient-to-r from-[#02040a] z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-12 md:w-32 bg-gradient-to-l from-[#02040a] z-20 pointer-events-none" />

          <Swiper
            spaceBetween={16}
            loop={true}
            speed={25} // MUCH SLOWER transition speed
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            modules={[Autoplay]}
            className="swiper-linear py-4"
            breakpoints={{
              // Squeezing more cards per view naturally decreases their width
              0: { slidesPerView: 1.5 },    // Mobile: Shows 1.5 cards
              640: { slidesPerView: 2.5 },  // Tablet: Shows 2.5 cards
              1024: { slidesPerView: 3.5 }, // Desktop: Shows 3.5 cards
              1280: { slidesPerView: 4.5 }, // Large Desktop: Shows 4.5 cards
            }}
          >
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, index) => (
              <SwiperSlide key={`${item.id}-${index}`} className="!h-auto">
                <CompactKeycard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </div>

      {/* Global Style to force Linear Animation on Swiper */}
      <style jsx global>{`
        .swiper-linear .swiper-wrapper {
          -webkit-transition-timing-function: linear !important;
          -o-transition-timing-function: linear !important;
          transition-timing-function: linear !important;
        }
      `}</style>

    </section>
  );
}

/* ---------------- SMALL CONTINUOUS CARD COMPONENT ---------------- */
function CompactKeycard({ item }) {
  return (
    <div className="w-full h-full relative group">
      
      {/* CARD BODY */}
      {/* FIX: Added min-h-[380px] md:min-h-[450px] to drastically increase the height */}
      <div className="relative h-full min-h-[380px] md:min-h-[450px] overflow-hidden bg-[#0a0f16]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col shadow-lg hover:shadow-[0_0_30px_rgba(21,145,179,0.15)] hover:border-[#1591b3]/30 transition-all duration-300">
        
        {/* --- HEADER: AVATAR & IDENTITY --- */}
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/5">
          <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl overflow-hidden border border-white/10 shrink-0">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
          </div>
          
          <div className="min-w-0">
            <h3 className="text-white font-bold text-sm md:text-base leading-tight truncate">{item.name}</h3>
            <p className="text-[#1591b3] text-[10px] md:text-xs font-mono mt-0.5 truncate">{item.role}</p>
            <div className="flex gap-0.5 mt-1.5">
               {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
               ))}
            </div>
          </div>
        </div>

        {/* --- BODY: QUOTE CONTENT --- */}
        <div className="flex-1 relative pl-2">
          <Quote className="absolute -top-1 -left-2 w-6 h-6 text-white/5 -z-10 transform -scale-x-100" />
          
          {/* FIX: Increased line-clamp from 5 to 10 to utilize the new taller card height */}
          <p className="text-xs md:text-sm leading-relaxed font-light text-slate-300 line-clamp-[8] md:line-clamp-[10] group-hover:text-slate-100 transition-colors duration-300">
            "{item.quote}"
          </p>
        </div>

        {/* --- FOOTER: TECH BADGE --- */}
        <div className="mt-4 flex items-center justify-between pt-3 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
           <div className="flex items-center gap-1.5">
              <BadgeCheck className="w-3.5 h-3.5 text-[#1591b3]" />
              <span className="text-[9px] md:text-[10px] text-slate-500 uppercase tracking-widest font-bold">Verified</span>
           </div>
           <div className="text-[8px] md:text-[9px] font-mono text-slate-600">
              ID: #{item.id}X92
           </div>
        </div>

        {/* Decorative Corner */}
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white/5 rounded-tr-2xl group-hover:border-[#1591b3]/50 transition-colors duration-300" />

      </div>
    </div>
  );
}