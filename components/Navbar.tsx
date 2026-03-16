import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Plus, Calendar, MessageCircle } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
}

const NAV_ITEMS = [
  { name: "About Us", href: "#about" },
  { name: "Our Services", href: "#expertise" },
  { name: "Case Studies", href: "#case-studies" },
  { name: "Testimonials", href: "#testimonials" },
];

const WHATSAPP_URL = "https://wa.me/919415795878?text=Hi%20I%20would%20like%20to%20book%20an%20appointment%20or%20check-up%20at%20Saksham%20Dental%20Care.";

export const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // --- Scroll Spy Logic ---
  useEffect(() => {
    const handleScroll = () => {
      // Offset matches scroll-padding-top roughly + some buffer for visual center
      const scrollPosition = window.scrollY + 150; 

      let current = '';
      for (const item of NAV_ITEMS) {
        const id = item.href.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
           const { offsetTop, offsetHeight } = element;
           // If viewport is within the section bounds
           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
             current = item.href;
           }
        }
      }
      
      // Update active state if changed
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(href);

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      // Premium smooth scroll with manual offset control
      const offset = 100; // Matches approx height of navbar + breathing room
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      
      {/* Container constraint */}
      <div className="w-full max-w-5xl relative pointer-events-auto">
        <nav
          className={`
            bg-white/90 backdrop-blur-xl rounded-full border border-white/40
            px-5 py-3 md:py-3.5
            flex items-center justify-between
            transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
            ${isScrolled 
              ? 'shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] border-gray-200/50' 
              : 'shadow-sm border-gray-100/50'
            }
          `}
        >
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 group mr-4 md:mr-8">
            <div className="bg-brand-accent/10 text-brand-accent p-1.5 rounded-full transition-transform duration-500 group-hover:rotate-180">
              <Plus size={20} strokeWidth={3} />
            </div>
            <span className="font-heading text-lg font-bold tracking-tight text-brand-dark">
              Saksham<span className="text-brand-accent">Dental</span>
            </span>
          </a>

          {/* Desktop Navigation - Fluid Capsule Style */}
          <div className="hidden md:flex items-center bg-gray-100/50 p-1 rounded-full border border-gray-100/50 backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`
                    relative px-5 py-2 rounded-full text-[13px] font-semibold transition-colors duration-200
                    ${isActive ? 'text-brand-accent' : 'text-brand-dark/60 hover:text-brand-dark'}
                  `}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white shadow-[0_2px_10px_-2px_rgba(0,0,0,0.1)] rounded-full border border-gray-100"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </div>

          {/* Right Section: Actions */}
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-brand-dark text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-accent transition-all shadow-lg shadow-brand-dark/20 hover:shadow-brand-accent/40 hover:-translate-y-0.5"
            >
              <MessageCircle size={16} />
              Book on WhatsApp
            </a>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-brand-dark/70 hover:text-brand-accent transition-colors p-2 bg-gray-50 rounded-full active:scale-95"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-[calc(100%+8px)] left-0 right-0 bg-white/95 backdrop-blur-xl rounded-[2rem] border border-gray-100 shadow-2xl overflow-hidden z-40 p-2 origin-top"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`
                      py-3.5 px-6 rounded-2xl font-medium text-sm transition-all
                      ${activeSection === item.href 
                        ? 'bg-brand-accent/10 text-brand-accent' 
                        : 'text-brand-dark/70 hover:bg-gray-50'}
                    `}
                  >
                    {item.name}
                  </a>
                ))}
                
                <div className="h-px bg-gray-100 my-2 mx-4" />
                
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="bg-brand-accent text-white py-4 rounded-2xl text-center font-bold text-sm flex items-center justify-center gap-2 shadow-md mx-1"
                >
                  <MessageCircle size={18} />
                  Book Appointment
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};