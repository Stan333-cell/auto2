import { useState, useEffect } from 'react';
import { MessageCircle, Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger the background change after 20px of scrolling
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Servicii', href: '#servicii' },
    { name: 'Portofoliu', href: '#portofoliu' },
    { name: 'De Ce Noi', href: '#why-us' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
          /* SCROLLED: 98% opacity (almost solid), dark background, subtle border */
          ? 'bg-[#0B0D10]/95 backdrop-blur-md border-white/5 py-3 shadow-lg' 
          /* TOP: Fully transparent, no border */
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* LOGO */}
          <div className="relative group cursor-pointer">
            <div className="text-2xl font-heading font-bold text-white tracking-widest">
              AUTO<span className="text-accent-primary">MODS</span>
            </div>
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium text-text-secondary hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
             {/* WhatsApp Icon */}
             <a
              href="https://wa.me/40700000000" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-[#25D366] transition-colors p-2"
              aria-label="Contact WhatsApp"
            >
              <MessageCircle className="w-6 h-6" />
            </a>

            {/* Primary CTA */}
            <button className="group relative px-6 py-2 bg-accent-primary hover:bg-accent-hover text-white rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] overflow-hidden">
              <span className="relative z-10 font-heading text-xs tracking-wider uppercase">Programează</span>
              {/* Internal glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-deep to-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-text-primary p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#0B0D10] border-b border-white/10 shadow-2xl"
          >
            <div className="px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block text-lg font-heading text-text-secondary hover:text-white hover:pl-2 transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="h-px bg-white/10 my-4" />
              
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">Sună</span>
                </button>
                <a 
                  href="https://wa.me/"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] transition-colors border border-[#25D366]/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}