import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Star, MessageCircle } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/919415795878?text=Hi%20I%20would%20like%20to%20book%20an%20appointment%20or%20check-up%20at%20Saksham%20Dental%20Care.";

export const Hero: React.FC = () => {

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-brand-light pt-32 pb-20 md:pt-40 md:pb-32 min-h-screen flex items-center">
      {/* Premium Touch: Subtle Curved Background Shape */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-brand-secondary/5 to-transparent rounded-bl-[150px] -z-10 hidden lg:block pointer-events-none" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content Column */}
          <div className="max-w-2xl flex flex-col items-start text-left">
            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.2] mb-10 text-brand-dark tracking-tight"
            >
              Don't wait until you <br />
              <span className="text-brand-accent">lose it all.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-brand-dark/70 mb-12 leading-relaxed font-normal max-w-lg"
            >
              Advanced dentistry in a clean, comfortable environment. We focus on hygiene, precision, and gentle care.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-5 mb-16 w-full sm:w-auto"
            >
              <a 
                href={WHATSAPP_URL} 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-accent text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-brand-accent/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group min-w-[200px]"
              >
                <MessageCircle size={20} className="fill-white/20" />
                Book via WhatsApp
              </a>
              <a 
                href="#expertise"
                onClick={(e) => handleSmoothScroll(e, '#expertise')} 
                className="px-8 py-4 rounded-full font-semibold text-lg border border-brand-dark/10 bg-white hover:bg-gray-50 text-brand-dark flex items-center justify-center transition-all duration-300 hover:border-brand-dark/30 min-w-[180px]"
              >
                View Services
              </a>
            </motion.div>

            {/* Trust Element: Social Proof */}
             <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex items-center gap-5"
            >
              <div className="flex -space-x-3">
                 {[1,2,3].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-[3px] border-brand-light overflow-hidden bg-gray-200 shadow-sm">
                      <img src={`https://picsum.photos/seed/avatar_patient_${i}/100/100`} alt="Patient" className="w-full h-full object-cover" />
                    </div>
                 ))}
                 <div className="w-12 h-12 rounded-full border-[3px] border-brand-light bg-white flex items-center justify-center text-xs font-bold text-brand-dark shadow-sm">
                    +2k
                 </div>
              </div>
              <div className="flex flex-col justify-center">
                 <div className="flex gap-1 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
                 </div>
                 <span className="text-sm font-medium text-brand-dark/80 leading-none">Excellent 4.9/5 Rating</span>
              </div>
            </motion.div>
          </div>

          {/* Right Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative h-[500px] lg:h-[700px] w-full"
          >
             {/* Decorative Background Outline */}
             <div className="absolute top-8 -right-8 w-full h-full border-2 border-brand-accent/10 rounded-[2.5rem] -z-10 hidden md:block" />
             
             {/* Main Image Container */}
             <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-dark/10 bg-white">
                <img 
                  src="https://res.cloudinary.com/dgtwv3aym/image/upload/v1769542823/Perfecting_Smiles__Your_Guide_to_Orthodontic_Choices_in_NYC_uhlvwq.jpg" 
                  alt="Modern Dental Treatment" 
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-[2000ms]"
                />
                
                {/* Floating "Certified" Card */}
                <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                   className="absolute bottom-8 left-6 right-6 md:right-auto md:w-auto bg-white/90 backdrop-blur-md p-4 pr-8 rounded-2xl shadow-lg border border-white/50 flex items-center gap-4"
                >
                   <div className="bg-brand-secondary/10 p-3 rounded-full text-brand-secondary">
                      <ShieldCheck size={24} />
                   </div>
                   <div>
                      <p className="font-heading font-bold text-brand-dark text-sm">Certified Clinic</p>
                      <p className="text-xs text-brand-dark/60">Top-rated hygiene standards</p>
                   </div>
                </motion.div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};