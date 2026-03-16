import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

// --- Types ---
interface CaseStudy {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
}

const WHATSAPP_URL = "https://wa.me/919415795878?text=Hi%20I%20would%20like%20to%20book%20an%20appointment%20or%20check-up%20at%20Saksham%20Dental%20Care.";

// --- Data ---
const cases: CaseStudy[] = [
  {
    id: 1,
    category: "Whitening",
    title: "Brighter Smile in 7 Days",
    description: "Professional whitening helped remove deep coffee stains, significantly improving the patient's confidence for their upcoming wedding.",
    image: "https://res.cloudinary.com/dgtwv3aym/image/upload/v1769592916/PAP_Whitening_Strips_bnbanv.jpg"
  },
  {
    id: 2,
    category: "Aligners",
    title: "Straight Teeth Without Braces",
    description: "Clear aligners corrected complex overcrowding and misalignment comfortably in just under six months, with no lifestyle disruption.",
    image: "https://res.cloudinary.com/dgtwv3aym/image/upload/v1769593146/Invisalign_-_Your_new_smile_is_more_affordable_than_you_think__gdffbn.jpg"
  },
  {
    id: 3,
    category: "Implants",
    title: "Natural Looking Replacement",
    description: "Dental implants restored full chewing comfort and natural aesthetics for a patient missing multiple lower molars.",
    image: "https://res.cloudinary.com/dgtwv3aym/image/upload/v1769593146/Dental_Implants_Near_You_dwvhre.jpg"
  },
  {
    id: 4,
    category: "Veneers",
    title: "A Flawless Smile Makeover",
    description: "Custom porcelain veneers were shaped to correct chipping and uneven gaps, creating a balanced and harmonious smile.",
    image: "https://res.cloudinary.com/dgtwv3aym/image/upload/v1769593146/Top_Smile_Makeover_in_South_Delhi_sk70qk.jpg"
  },
  {
    id: 5,
    category: "Restoration",
    title: "Ceramic Crowns",
    description: "High-strength ceramic crowns restored functionality to damaged teeth while perfectly matching the natural tooth shade.",
    image: "https://res.cloudinary.com/dgtwv3aym/image/upload/v1769593145/Affordable_Dental_Crowns__Smile_Brighter_tl4akk.jpg"
  },
  {
    id: 6,
    category: "Hygiene",
    title: "Preventative Care",
    description: "A comprehensive periodontal treatment plan restored gum health, halted early-stage recession, and eliminated sensitivity.",
    image: "https://res.cloudinary.com/dgtwv3aym/image/upload/v1769593144/Premier_Smile_Center__Dentist_In_Fort_Lauderdale_FL_xbvunj.jpg"
  }
];

// --- Main Gallery Section ---
export const Gallery: React.FC = () => {
  return (
    <section id="case-studies" className="py-32 bg-[#FAFAF8]">
      <div className="container mx-auto px-6">
        
        {/* Minimal Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 text-brand-secondary font-bold tracking-widest text-xs uppercase mb-4"
          >
             <Sparkles size={14} />
             <span>Case Studies</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-6"
          >
            Patient <span className="font-serif italic font-light text-brand-dark/70">Journeys</span>
          </motion.h2>
          
          <motion.p
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }} 
             className="text-brand-dark/50 text-sm md:text-base leading-relaxed"
          >
            Real stories of transformation, health, and renewed confidence.
          </motion.p>
        </div>

        {/* Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {cases.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              className="group bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Container - Fixed Aspect Ratio & Smart Cropping */}
              <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden mb-6 bg-gray-100 border border-gray-100">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Text Content - No Buttons */}
              <div className="flex flex-col flex-grow">
                <span className="text-brand-accent/80 text-[11px] font-bold uppercase tracking-widest mb-3">
                  {item.category}
                </span>
                
                <h3 className="font-heading text-xl font-bold text-brand-dark mb-3 leading-tight group-hover:text-brand-accent transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-brand-dark/60 text-[15px] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Link */}
        <div className="mt-20 flex justify-center">
          <motion.a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-b border-brand-dark/20 pb-1 text-sm font-medium text-brand-dark hover:border-brand-accent hover:text-brand-accent transition-all"
          >
            Start Your Journey on WhatsApp &rarr;
          </motion.a>
        </div>

      </div>
    </section>
  );
};