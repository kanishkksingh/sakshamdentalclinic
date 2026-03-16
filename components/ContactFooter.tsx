import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/919415795878?text=Hi%20I%20would%20like%20to%20book%20an%20appointment%20or%20check-up%20at%20Saksham%20Dental%20Care.";

export const ContactFooter: React.FC = () => {
  return (
    <footer id="contact" className="relative bg-brand-accent overflow-hidden pt-16 md:pt-24 pb-0 text-white min-h-[90vh] flex flex-col justify-between">
      
      {/* --- BACKGROUND LAYER: DENTAL (Anchored Bottom, Z-0) --- */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[35%] w-full z-0 pointer-events-none flex justify-center items-end select-none">
        <motion.h1 
          initial={{ y: "45%" }} 
          whileInView={{ y: "35%" }} 
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-[28vw] font-black text-black opacity-100 leading-none tracking-tighter mix-blend-overlay whitespace-nowrap"
        >
          DENTAL
        </motion.h1>
      </div>

      {/* --- FOREGROUND CONTENT (Z-10) --- */}
      <div className="relative z-10 flex flex-col flex-grow justify-between h-full w-full">
        
        {/* ROW 1: TOP CONTENT */}
        <div className="container mx-auto px-6 w-full">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 w-full">
            
            {/* Left: Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl"
            >
               <h3 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.05] tracking-tight text-white">
                 Your healthy smile <br/> starts here.
               </h3>
            </motion.div>

            {/* Right: CTA Button */}
            <motion.div 
               className="mt-2 md:mt-0"
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
            >
               <a 
                 href={WHATSAPP_URL}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="bg-brand-dark text-white px-8 py-4 md:px-10 md:py-6 rounded-full font-bold text-lg md:text-xl shadow-2xl hover:bg-black transition-all flex items-center gap-3 group whitespace-nowrap"
               >
                 <MessageCircle size={24} />
                 Chat & Book Instantly
               </a>
            </motion.div>
          </div>
        </div>

        {/* ROW 2: MIDDLE CONTENT (Centered Location) */}
        <motion.div 
          className="flex-grow flex flex-col justify-center items-center px-6 py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
           <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-5 text-center max-w-6xl">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0 shadow-lg">
                  <MapPin size={18} className="text-white" />
              </div>
              
              <p className="text-white text-base md:text-lg font-medium leading-relaxed drop-shadow-md">
                  <span className="font-bold">Saksham Dental Care Clinic</span>
                  <span className="hidden md:inline mx-3 opacity-60">—</span>
                  <span className="opacity-90 block md:inline mt-1 md:mt-0">
                    Shop No. 13, Chandrika Tower, Sector 3, Jankipuram Extension, Lucknow
                  </span>
              </p>
           </div>
        </motion.div>

        {/* ROW 3: BOTTOM CONTENT (Copyright) */}
        <div className="container mx-auto px-6 pb-6 w-full text-center">
           <div className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mix-blend-plus-lighter">
              &copy; {new Date().getFullYear()} Saksham Dental Clinic
           </div>
        </div>

      </div>
    </footer>
  );
};