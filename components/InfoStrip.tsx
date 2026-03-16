import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, CalendarCheck, ArrowRight, MessageCircle } from 'lucide-react';

export const InfoStrip: React.FC = () => {
  const WHATSAPP_URL = "https://wa.me/919415795878?text=Hi%20I%20would%20like%20to%20book%20an%20appointment%20or%20check-up%20at%20Saksham%20Dental%20Care.";

  const infoItems = [
    {
      icon: MapPin,
      title: "Location",
      text: "Shop 13-A, Sec-3, Jankipuram Ext.",
      subText: "Near PNB Bank, Lucknow 226021",
      variant: "white",
      link: null
    },
    {
      icon: Clock,
      title: "Hours",
      text: "M-F: 9am–1:30pm & 5pm–8:30pm",
      subText: "Sunday: Open • Saturday: Closed",
      variant: "blue",
      link: null
    },
    {
      icon: Phone,
      title: "Contact",
      text: "9415795878",
      subText: "Call for appointments & inquiries",
      link: "tel:9415795878",
      variant: "white"
    },
    {
      icon: MessageCircle,
      title: "Book Now",
      text: "WhatsApp Booking",
      subText: "Chat & Book Instantly",
      link: WHATSAPP_URL,
      variant: "blue"
    }
  ];

  return (
    <section className="relative z-30 -mt-16 md:-mt-24 pb-12 px-4 pointer-events-none">
      <div className="container mx-auto pointer-events-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {infoItems.map((item, idx) => {
            const isBlue = item.variant === 'blue';

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
                className={`
                  relative rounded-xl p-5 flex flex-col group transition-all duration-300
                  ${isBlue
                    ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/20 hover:shadow-xl hover:shadow-brand-accent/30 hover:-translate-y-1'
                    : 'bg-white border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_-4px_rgba(0,0,0,0.08)] hover:border-brand-accent/30 hover:-translate-y-1'
                  }
                  ${item.link ? 'cursor-pointer' : 'cursor-default'}
                `}
                onClick={() => item.link && window.open(item.link, '_blank')}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`
                        w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300
                        ${isBlue
                      ? 'bg-white/20 text-white backdrop-blur-sm'
                      : 'bg-brand-light text-brand-accent group-hover:bg-brand-accent group-hover:text-white'
                    }
                      `}>
                    <item.icon size={18} strokeWidth={2} />
                  </div>
                  {/* Hover Arrow */}
                  <div className={`opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ${isBlue ? 'text-white' : 'text-brand-accent'}`}>
                    <ArrowRight size={16} />
                  </div>
                </div>

                <div>
                  <h3 className={`text-[10px] uppercase tracking-wider font-bold mb-1.5 ${isBlue ? 'text-white/80' : 'text-brand-dark/40'}`}>
                    {item.title}
                  </h3>
                  <p className={`text-[15px] font-bold leading-tight mb-1 ${isBlue ? 'text-white' : 'text-brand-dark'}`}>
                    {item.text}
                  </p>
                  <p className={`text-xs ${isBlue ? 'text-white/70' : 'text-brand-dark/50'}`}>
                    {item.subText}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};