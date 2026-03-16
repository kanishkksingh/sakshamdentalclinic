import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Sparkles, Zap, Smile, Microscope,
  Anchor, Activity, Siren, ArrowRight, MessageCircle
} from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/919415795878?text=Hi%20I%20would%20like%20to%20book%20an%20appointment%20or%20check-up%20at%20Saksham%20Dental%20Care.";

const services = [
  {
    id: "01",
    tag: "Prevention",
    title: "General Dental Checkups",
    desc: "Routine exams to detect cavities early and maintain oral hygiene. We provide a full comprehensive assessment to keep your smile healthy for life.",
    icon: ShieldCheck,
    color: "text-blue-500",
    bg: "bg-blue-50",
    shadow: "shadow-blue-100"
  },
  {
    id: "02",
    tag: "Hygiene",
    title: "Deep Cleaning & Polishing",
    desc: "Remove stubborn plaque and tartar that regular brushing misses. Our ultrasonic cleaning prevents gum disease and leaves your teeth feeling smooth and fresh.",
    icon: Sparkles,
    color: "text-teal-500",
    bg: "bg-teal-50",
    shadow: "shadow-teal-100"
  },
  {
    id: "03",
    tag: "Cosmetic",
    title: "Teeth Whitening",
    desc: "Professional laser treatment to lift deep stains and discoloration. Achieve a dazzling, brighter smile in just one session with long-lasting results.",
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-50",
    shadow: "shadow-amber-100"
  },
  {
    id: "04",
    tag: "Orthodontics",
    title: "Clear Aligners & Braces",
    desc: "Straighten your teeth discreetly with invisible aligners or modern braces. Correct bite issues and improve alignment without disrupting your daily lifestyle.",
    icon: Smile,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
    shadow: "shadow-indigo-100"
  },
  {
    id: "05",
    tag: "Endodontics",
    title: "Root Canal Treatment",
    desc: "Save infected teeth and eliminate pain with advanced microscopic therapy. We focus on preserving your natural tooth structure in a comfortable setting.",
    icon: Microscope,
    color: "text-rose-500",
    bg: "bg-rose-50",
    shadow: "shadow-rose-100"
  },
  {
    id: "06",
    tag: "Restoration",
    title: "Dental Implants",
    desc: "Permanent, natural-looking replacements for missing teeth. Restore full chewing function and confidence with durable titanium roots and porcelain crowns.",
    icon: Anchor,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
    shadow: "shadow-emerald-100"
  },
  {
    id: "07",
    tag: "Surgery",
    title: "Wisdom Tooth Removal",
    desc: "Safe, pain-free extraction of impacted or troublesome wisdom teeth. We use advanced sedation techniques to ensure a smooth recovery and prevent crowding.",
    icon: Activity,
    color: "text-cyan-500",
    bg: "bg-cyan-50",
    shadow: "shadow-cyan-100"
  },
  {
    id: "08",
    tag: "Urgent",
    title: "Emergency Dental Care",
    desc: "Immediate priority appointments for severe toothaches, trauma, or accidents. Get same-day relief and expert care when you need it most.",
    icon: Siren,
    color: "text-red-500",
    bg: "bg-red-50",
    shadow: "shadow-red-100"
  }
];

export const Services: React.FC = () => {
  return (
    <section id="expertise" className="py-32 bg-[#FAFAFA] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/5 text-brand-accent font-bold text-xs tracking-widest uppercase mb-6"
          >
            Our Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-brand-dark mb-6 tracking-tight"
          >
            Curated Dental <br />
            <span className="text-brand-accent">Treatment Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-brand-dark/60 leading-relaxed"
          >
            Experience a new standard of care. From preventative hygiene to complex surgical solutions, our services are designed for your long-term health.
          </motion.p>
        </div>

        {/* Storyboard Flow Container */}
        <div className="relative max-w-6xl mx-auto">

          {/* Central Dashed Line (The Spine) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block">
            <svg className="h-full w-full overflow-visible" preserveAspectRatio="none">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="8 8" />
            </svg>
          </div>

          {/* Mobile Left Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px border-l-2 border-dashed border-gray-200 md:hidden" />

          <div className="flex flex-col gap-16 md:gap-28 relative">
            {services.map((service, index) => {
              const isEven = index % 2 === 0;
              // Organic tilt logic: alternate slight rotations
              const rotateVal = isEven ? -1 : 1;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50, rotate: rotateVal * 2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: rotateVal }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
                  className={`relative flex flex-col md:flex-row items-center w-full ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card Section */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-20' : 'md:pl-20'}`}>

                    {/* Floating Animation Wrapper */}
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 5 + (index % 3), // Randomize duration slightly (5s, 6s, 7s)
                        ease: "easeInOut",
                        delay: index * 0.1
                      }}
                      className={`rounded-2xl p-8 bg-white border border-gray-100 ${service.shadow} shadow-xl hover:shadow-2xl transition-shadow duration-300`}
                    >
                      {/* Service Tag */}
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${service.bg} ${service.color} text-xs font-bold tracking-widest uppercase mb-5`}>
                        <service.icon size={12} />
                        {service.tag}
                      </div>

                      {/* Icon */}
                      <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-5`}>
                        <service.icon className={service.color} size={26} />
                      </div>

                      {/* Text */}
                      <h3 className="font-heading text-xl font-bold text-brand-dark mb-3 tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-brand-dark/60 text-sm leading-relaxed mb-6">
                        {service.desc}
                      </p>

                      {/* CTA */}
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 text-sm font-bold ${service.color} group`}
                      >
                        <MessageCircle size={14} />
                        Book This Service
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                    </motion.div>
                  </div>

                  {/* Center Node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-gray-200 items-center justify-center z-10 shadow-sm">
                    <div className={`w-4 h-4 rounded-full ${service.bg} flex items-center justify-center`}>
                      <div className={`w-2 h-2 rounded-full ${service.color.replace('text-', 'bg-')}`} />
                    </div>
                  </div>

                  {/* Number / Tag Side */}
                  <div className={`hidden md:flex w-1/2 items-center ${isEven ? 'justify-start pl-20' : 'justify-end pr-20'}`}>
                    <div className="text-center">
                      <span className="font-heading text-7xl font-black text-gray-100 leading-none block">
                        {service.id}
                      </span>
                      <span className="text-xs font-bold tracking-widest text-brand-dark/30 uppercase">
                        {service.tag}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-brand-dark/50 text-sm mb-6">Not sure which treatment is right for you?</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-brand-accent text-white font-bold rounded-full shadow-lg shadow-brand-accent/30 hover:shadow-xl hover:shadow-brand-accent/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <MessageCircle size={18} />
              Chat With Us on WhatsApp
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
};