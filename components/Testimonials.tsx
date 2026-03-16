import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight, MessageCircle, Quote } from 'lucide-react';

// Constellation Data: 10 curated cards positioned in a zig-zag orbit
// "Inward" cards are closer to the center text, "Outward" cards are closer to screen edges.
const testimonials = [
  // --- Left Constellation ---
  {
    id: 1,
    name: "Aarav Patel",
    role: "IT Professional",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop",
    quote: "Very gentle treatment.",
    // Top-Left (Outward)
    position: "top-[5%] left-[2%] xl:left-[5%]",
    duration: 7,
    delay: 0
  },
  {
    id: 3,
    name: "Rohan Gupta",
    role: "Student",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=300&auto=format&fit=crop",
    quote: "Best clinic in town.",
    // Upper-Mid-Left (Inward)
    position: "top-[25%] left-[10%] xl:left-[15%]",
    duration: 8,
    delay: 2
  },
  {
    id: 5,
    name: "Vikram Malhotra",
    role: "Architect",
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=300&auto=format&fit=crop",
    quote: "State of the art facility.",
    // Mid-Left (Outward)
    position: "top-[45%] left-[3%] xl:left-[6%]",
    duration: 6,
    delay: 0.5
  },
  {
    id: 7,
    name: "Arjun Mehta",
    role: "Banker",
    image: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=300&auto=format&fit=crop",
    quote: "No pain at all!",
    // Lower-Mid-Left (Inward)
    position: "top-[68%] left-[12%] xl:left-[16%]",
    duration: 9,
    delay: 1.2
  },
  {
    id: 9,
    name: "Ishaan Verma",
    role: "Engineer",
    image: "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?q=80&w=300&auto=format&fit=crop",
    quote: "Highly professional.",
    // Bottom-Left (Outward)
    position: "top-[88%] left-[4%] xl:left-[8%]",
    duration: 7.5,
    delay: 2.8
  },

  // --- Right Constellation ---
  {
    id: 2,
    name: "Priya Sharma",
    role: "Marketing Head",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
    quote: "My smile looks amazing.",
    // Top-Right (Inward)
    position: "top-[10%] right-[8%] xl:right-[12%]",
    duration: 7.2,
    delay: 1
  },
  {
    id: 4,
    name: "Ananya Singh",
    role: "Teacher",
    image: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?q=80&w=300&auto=format&fit=crop",
    quote: "Great with kids.",
    // Upper-Mid-Right (Outward)
    position: "top-[30%] right-[2%] xl:right-[5%]",
    duration: 6.5,
    delay: 1.5
  },
  {
    id: 6,
    name: "Meera Reddy",
    role: "Designer",
    image: "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?q=80&w=300&auto=format&fit=crop",
    quote: "Highly recommended!",
    // Mid-Right (Inward)
    position: "top-[52%] right-[10%] xl:right-[15%]",
    duration: 8.5,
    delay: 2.5
  },
  {
    id: 8,
    name: "Sneha Kapoor",
    role: "Doctor",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=300&auto=format&fit=crop",
    quote: "Clean and modern.",
    // Lower-Mid-Right (Outward)
    position: "top-[75%] right-[3%] xl:right-[6%]",
    duration: 6.8,
    delay: 0.8
  },
  {
    id: 10,
    name: "Diya Rangan",
    role: "Artist",
    image: "https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?q=80&w=300&auto=format&fit=crop",
    quote: "Explained everything.",
    // Bottom-Right (Inward)
    position: "top-[92%] right-[8%] xl:right-[12%]",
    duration: 7.8,
    delay: 2.2
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="relative py-32 bg-brand-light/30 overflow-hidden min-h-[1000px] flex items-center justify-center">
      {/* Background Decor - Subtle & Clean */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,rgba(244,246,248,0.5)_100%)] pointer-events-none" />

      {/* Constellation Container */}
      <div className="container mx-auto px-6 relative z-10 w-full h-full">

        {/* Central Content - Fixed & Focused */}
        <div className="relative z-20 max-w-xl mx-auto text-center pt-20">
          {/* Central Glow Effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full blur-3xl -z-10 opacity-80" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-accent/20 text-brand-accent text-xs font-bold tracking-wider uppercase mb-8 shadow-sm"
          >
            <MessageCircle size={14} />
            <span>Testimonials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-brand-dark mb-6 tracking-tight"
          >
            Trusted by <br />
            <span className="text-brand-accent">Smiling Patients</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-dark/60 mb-10 leading-relaxed mx-auto"
          >
            See why families across India trust Saksham Dental for modern, transparent care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a
              href="https://share.google/DweVoPRIwZ11rkeyQ"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-accent text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-brand-accent/20 hover:shadow-xl hover:shadow-brand-accent/40 hover:-translate-y-1 transition-all inline-flex items-center gap-3 mx-auto group text-base cursor-pointer"
            >
              Read Patient Stories
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="mt-6 text-sm font-medium text-brand-dark/40 flex items-center justify-center gap-2">
              <Star size={14} className="fill-brand-accent text-brand-accent" />
              Rated 4.9/5 on Google & Practo
            </p>
          </motion.div>
        </div>

        {/* Floating Constellation - Desktop (LG+) */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              className={`absolute ${t.position} w-auto max-w-[260px]`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: t.delay * 0.15, duration: 0.8, ease: "easeOut" }}
            >
              {/* Organic Float Animation */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  x: [0, 5, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: t.duration,
                  ease: "easeInOut"
                }}
                className="bg-white p-3.5 pr-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80 hover:border-brand-accent/20 flex items-center gap-3 pointer-events-auto hover:scale-105 hover:shadow-lg transition-all cursor-default backdrop-blur-sm"
              >
                <div className="relative shrink-0">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-brand-accent text-white rounded-full p-[3px]">
                    <Quote size={8} fill="currentColor" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5 gap-2">
                    <h4 className="font-bold text-sm text-brand-dark truncate">{t.name}</h4>
                  </div>
                  <div className="flex text-brand-accent mb-1 opacity-80">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={8} fill="currentColor" />)}
                  </div>
                  <p className="text-xs text-brand-dark/70 font-medium truncate italic">"{t.quote}"</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Swipeable Carousel (Visible < LG) */}
        <div className="lg:hidden mt-16 flex overflow-x-auto gap-4 pb-8 -mx-6 px-6 snap-x hide-scrollbar">
          {testimonials.map((t) => (
            <div key={t.id} className="snap-center shrink-0 w-[280px]">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full">
                <div className="flex items-center gap-3 mb-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-gray-100" />
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark">{t.name}</h4>
                    <p className="text-xs text-brand-dark/50">{t.role}</p>
                  </div>
                </div>
                <div className="flex text-brand-accent mb-3 gap-0.5">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-brand-dark/80 text-sm italic leading-relaxed">"{t.quote}"</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};