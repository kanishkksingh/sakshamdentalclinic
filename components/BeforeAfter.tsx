import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Sparkles, MessageCircle } from 'lucide-react';

export const BeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const WHATSAPP_URL = "https://wa.me/919415795878?text=Hi%20I%20would%20like%20to%20book%20an%20appointment%20or%20check-up%20at%20Saksham%20Dental%20Care.";

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const percentage = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(percentage);
  }, []);

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleInteractionStart = () => setIsDragging(true);

  useEffect(() => {
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, [handleMove]);

  const imageSrc = "https://res.cloudinary.com/dgtwv3aym/image/upload/v1771601407/Feel_the_difference_rh0anu.jpg";

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/5 text-brand-accent text-xs font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles size={14} />
            <span>Real Results</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-6"
          >
            See the Difference — <span className="text-brand-accent">Before & After</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-dark/60 text-lg"
          >
            Drag the slider to reveal the transformation.
          </motion.p>
        </div>

        {/* Comparison Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-brand-dark/10 border border-gray-100 select-none group"
        >
          <div
            ref={containerRef}
            className="relative w-full aspect-[4/3] md:aspect-[16/9] cursor-ew-resize bg-gray-100"
            onMouseDown={handleInteractionStart}
            onTouchStart={handleInteractionStart}
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
          >
            {/* AFTER Image (Background Layer) - Full visibility */}
            <img
              src={imageSrc}
              alt="After Treatment"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            {/* Label: After */}
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md text-brand-dark font-bold px-4 py-2 rounded-full text-xs md:text-sm shadow-sm z-10 pointer-events-none border border-white/50">
              After Treatment
            </div>

            {/* BEFORE Image (Top Layer) - Masked by clip-path */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={imageSrc}
                alt="Before Treatment"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Label: Before */}
              <div className="absolute top-6 left-6 bg-brand-dark/80 backdrop-blur-md text-white font-bold px-4 py-2 rounded-full text-xs md:text-sm shadow-sm z-10 border border-white/10">
                Before Treatment
              </div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-[0_0_20px_rgba(0,0,0,0.5)] z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-accent border-4 border-white group-hover:scale-110 transition-transform duration-200">
                <ArrowLeftRight size={20} />
              </div>
            </div>

          </div>

          {/* Caption Bar */}
          <div className="bg-white p-6 md:p-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h4 className="font-heading font-bold text-brand-dark text-lg md:text-xl">Real Patient Transformation</h4>
              <p className="text-brand-dark/50 text-sm mt-1">Drag the slider to reveal the difference. Actual results from Saksham Dental Care.</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2.5 rounded-full bg-brand-light text-brand-dark font-semibold text-sm hover:bg-gray-100 transition-colors">
                View Case Study
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full bg-brand-accent text-white font-semibold text-sm hover:bg-brand-accent/90 transition-colors shadow-lg shadow-brand-accent/20 flex items-center gap-2"
              >
                <MessageCircle size={16} />
                Book This Treatment
              </a>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};