import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-light relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative order-2 md:order-1"
          >
            {/* Image Container with Fixed Aspect Ratio & Smart Cropping */}
            <div className="relative aspect-[4/5] w-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-dark/5 border border-white group bg-gray-100">
               <img 
                src="https://res.cloudinary.com/dgtwv3aym/image/upload/v1769594287/Gemini_Generated_Image_ylpbh2ylpbh2ylpb_fez3wy.png" 
                alt="Saksham Dental Clinic Team" 
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
              
              {/* Minimal Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-white/50">
                 <div className="flex justify-between items-center">
                   <div>
                     <p className="font-heading font-bold text-brand-dark text-lg leading-tight">World-Class Care</p>
                     <p className="text-xs text-brand-dark/60 mt-1 uppercase tracking-wide font-medium">Janakipuram Vistar, Lucknow – 226021</p>
                   </div>
                   <div className="h-10 w-10 rounded-full bg-brand-light flex items-center justify-center text-brand-accent">
                     <ArrowRight size={20} className="-rotate-45" />
                   </div>
                 </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -z-10 pointer-events-none" />
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[radial-gradient(circle,#3B82F6_1px,transparent_1px)] bg-[length:24px_24px] opacity-20 z-[-1]" />
          </motion.div>

          {/* Text Column */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="order-1 md:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-white border border-gray-100 shadow-sm mb-6">
               <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
               <span className="text-brand-dark/70 font-bold tracking-widest text-[11px] uppercase">About Us</span>
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-brand-dark leading-[1.1] tracking-tight">
              Technology meets <br />
              <span className="text-brand-accent font-serif italic font-light">Compassion.</span>
            </h2>
            
            <p className="text-brand-dark/70 text-lg leading-relaxed mb-8 font-light">
              Saksham Dentist Clinic was founded on a simple principle: dental care should be transparent, painless, and empowering. 
              We combine hospital-grade sterilization with a comforting, modern atmosphere designed to put you at ease from the moment you walk in.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-10">
              {[
                "100% Digital Workflow",
                "Hospital-Grade Sterilization",
                "Transparent Pricing",
                "Emergency Slots Available",
                "Painless Anesthesia",
                "Family Friendly"
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (index * 0.1) }}
                  className="flex items-center gap-3 group"
                >
                  <div className="bg-brand-accent/10 p-1 rounded-full text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-colors">
                    <CheckCircle2 size={16} strokeWidth={2.5} />
                  </div>
                  <span className="font-medium text-brand-dark text-[15px]">{item}</span>
                </motion.div>
              ))}
            </div>

            <button className="group text-brand-dark font-bold text-sm border-b-2 border-brand-accent/20 pb-1 hover:border-brand-accent hover:text-brand-accent transition-all inline-flex items-center gap-2">
              Learn more about our team 
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};