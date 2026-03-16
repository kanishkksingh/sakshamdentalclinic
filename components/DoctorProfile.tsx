import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Stethoscope, ShieldCheck, User } from 'lucide-react';

const stats = [
  { label: "Years Experience", value: "15+", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Happy Patients", value: "10k+", icon: Users, color: "text-teal-600", bg: "bg-teal-50" },
  { label: "Treatments Done", value: "5000+", icon: Stethoscope, color: "text-indigo-600", bg: "bg-indigo-50" },
  { label: "Local Clinic", value: "Trusted", icon: ShieldCheck, color: "text-amber-500", bg: "bg-amber-50" },
];

const specializations = [
  "Root Canal (Endodontics)",
  "Cosmetic Dentistry",
  "Oral Surgery",
  "Crowns & Bridges",
  "Dentures & Rehab",
  "Pediatric Care",
  "Gum Care",
  "Dental Implants"
];

export const DoctorProfile: React.FC = () => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Dynamic Image URL
  const doctorImageSrc = "https://res.cloudinary.com/dgtwv3aym/image/upload/v1770049910/kk_xudpt3.jpg";

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-light to-transparent -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">

          {/* Left Column: Doctor Image (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-brand-accent/5 rounded-full blur-3xl -z-10" />

            {/* Main Image Container */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-dark/10 border-[6px] border-white bg-gray-50 aspect-[3/4] group">

              {/* Skeleton Loader */}
              {!isImageLoaded && !hasError && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse z-10" />
              )}

              {/* Fallback for Error */}
              {hasError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 text-gray-400 z-10">
                  <User size={64} className="opacity-50 mb-2" />
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60">Image Unavailable</span>
                </div>
              ) : (
                <img
                  src={doctorImageSrc}
                  alt="Dr. Shailendra Singh"
                  onLoad={() => setIsImageLoaded(true)}
                  onError={() => setHasError(true)}
                  className={`w-full h-full object-cover object-top transform transition-all duration-700 group-hover:scale-105 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
                />
              )}

              {/* Overlay Gradient for Text Readability at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-20" />
            </div>

            {/* Floating Trust Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute bottom-8 -right-4 md:-right-8 bg-white p-4 pr-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 z-30"
            >
              <div className="bg-brand-secondary/10 p-3 rounded-full text-brand-secondary">
                <Award size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-[10px] text-brand-dark/40 font-bold uppercase tracking-wider">Board Certified</p>
                <p className="text-brand-dark font-bold text-sm">Dental Surgeon</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Content & Stats (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            {/* Header */}
            <div className="mb-2 flex items-center gap-2">
              <span className="h-px w-8 bg-brand-accent"></span>
              <span className="text-brand-accent font-bold tracking-widest uppercase text-xs">Meet Your Dentist</span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-1">
              Dr. Shailendra Singh
            </h2>
            <p className="text-xl text-brand-dark/60 font-medium mb-6">Dental Surgeon</p>

            {/* Bio Paragraphs */}
            <div className="text-brand-dark/80 leading-relaxed font-light space-y-5 mb-10 text-lg">
              <p>
                I am Dr. Shailendra Singh, and I have been practicing dentistry since 2008. Over the years, I have focused on providing comprehensive, modern dental treatments with a strong emphasis on patient comfort and pain-free care.
              </p>
              <p>
                At Saksham Dental Care, I believe that dentistry is not just about treating teeth — it is about building trust, understanding, and long-term relationships with my patients. I take time to listen, explain treatment options clearly, and ensure that every patient feels relaxed and confident throughout their treatment journey.
              </p>
              <p>
                My goal is to deliver advanced dental care with precision, empathy, and minimal discomfort, so every patient leaves with a healthy smile and a positive experience.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (idx * 0.1) }}
                  className="bg-brand-light/30 border border-gray-100 p-4 rounded-2xl hover:bg-white hover:shadow-lg hover:border-transparent transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <stat.icon size={20} />
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold text-brand-dark mb-1">{stat.value}</h4>
                  <p className="text-xs md:text-sm text-brand-dark/50 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Specializations */}
            <div className="pt-8 border-t border-gray-100">
              <span className="block text-[10px] uppercase tracking-widest text-brand-dark/40 font-bold mb-4">Core Specializations</span>
              <div className="flex flex-wrap gap-2">
                {specializations.map((spec, i) => (
                  <span key={i} className="bg-gray-50 border border-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-brand-accent/5 hover:text-brand-accent hover:border-brand-accent/20 transition-colors cursor-default">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};