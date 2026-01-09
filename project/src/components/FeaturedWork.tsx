import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GripVertical, ArrowRight, Layers, Music, Sparkles } from 'lucide-react';

const projects = [
  {
    id: 'ambient',
    category: 'LUMINI AMBIENTALE',
    icon: Layers,
    before: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=2574&auto=format&fit=crop&sat=-100', 
    after: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=2574&auto=format&fit=crop', 
    desc: 'Transformare totală a interiorului cu pachete RGB dedicate.'
  },
  {
    id: 'stars',
    category: 'PLAFOANE ÎNSTELATE',
    icon: Sparkles,
    before: 'https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2670&auto=format&fit=crop&sat=-100',
    after: 'https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2670&auto=format&fit=crop', 
    desc: 'Cer înstelat Rolls Royce cu 800 de puncte optice.'
  },
  {
    id: 'tech',
    category: 'MULTIMEDIA & NAVI',
    icon: Music,
    before: 'https://images.unsplash.com/photo-1610486014389-c43093554e20?q=80&w=2670&auto=format&fit=crop&sat=-100',
    after: 'https://images.unsplash.com/photo-1610486014389-c43093554e20?q=80&w=2670&auto=format&fit=crop',
    desc: 'Upgrade la CarPlay și sisteme audio Hi-Fi.'
  }
];

export default function FeaturedWork() {
  const [activeTab, setActiveTab] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX;
    
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = (event as React.MouseEvent).clientX;
    }

    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section id="portofoliu" className="bg-bg-primary py-24 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-6"
          >
            TRANSFORMARE <span className="text-accent-primary">VIZUALĂ</span>
          </motion.h2>
          <p className="text-text-secondary text-lg">
            Trage de slider pentru a vedea diferența dintre stock și premium.
          </p>
        </div>

        {/* TABS */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isActive = activeTab === index;
            return (
              <button
                key={index}
                onClick={() => { setActiveTab(index); setSliderPosition(50); }}
                className={`flex items-center gap-2 px-8 py-4 rounded-full border transition-all duration-300 ${
                  isActive 
                    ? 'bg-accent-primary border-accent-primary text-white shadow-glow-purple scale-105' 
                    : 'bg-white/5 border-white/10 text-text-muted hover:border-white/30 hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-bold tracking-wider uppercase">{project.category}</span>
              </button>
            );
          })}
        </div>

        {/* THE SLIDER CONTAINER (Expanded Width & Height) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative w-full aspect-[16/10] md:aspect-[21/9] lg:h-[700px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#161A20]"
        >
          <div 
            ref={containerRef}
            className="relative w-full h-full cursor-col-resize select-none touch-none group"
            onMouseMove={isDragging ? (e) => handleMove(e) : undefined}
            onTouchMove={isDragging ? (e) => handleMove(e) : undefined}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            onClick={handleMove}
          >
            <AnimatePresence mode='wait'>
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full"
              >
                
                {/* 1. AFTER IMAGE (Full Color) */}
                <div 
                  className="absolute inset-0 w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${projects[activeTab].after})` }}
                />
                
                {/* After Label */}
                <div className="absolute top-8 right-8 px-5 py-2 bg-black/60 backdrop-blur-md rounded-lg border border-accent-primary/50 text-accent-primary font-bold text-sm tracking-widest uppercase shadow-lg">
                  MODIFIED
                </div>

                {/* 2. BEFORE IMAGE (Grayscale + Clipped) */}
                <div 
                  className="absolute inset-0 w-full h-full bg-cover bg-center"
                  style={{ 
                    backgroundImage: `url(${projects[activeTab].before})`,
                    clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                    filter: 'grayscale(100%) brightness(0.7) contrast(1.1)' 
                  }}
                />
                
                {/* Before Label */}
                <div 
                  className="absolute top-8 left-8 px-5 py-2 bg-black/60 backdrop-blur-md rounded-lg border border-white/20 text-white/50 font-bold text-sm tracking-widest uppercase shadow-lg transition-opacity duration-300"
                  style={{ opacity: sliderPosition > 15 ? 1 : 0 }} 
                >
                  STOCK
                </div>

                {/* 3. SLIDER HANDLE */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-accent-primary z-20 shadow-[0_0_30px_rgba(139,92,246,0.6)]"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] cursor-grab active:cursor-grabbing transition-transform group-hover:scale-110">
                    <GripVertical className="w-6 h-6 text-accent-primary" />
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* CTA BUTTON AREA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a
            href="#" 
            className="group relative inline-flex items-center gap-4 px-10 py-5 bg-white text-bg-primary font-bold text-xl rounded-none skew-x-[-10deg] hover:bg-silver transition-all duration-300"
          >
            <span className="skew-x-[10deg] uppercase tracking-widest">Vezi Toate Proiectele</span>
            <ArrowRight className="w-6 h-6 skew-x-[10deg] group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="mt-6 text-base text-text-muted">
            Urmărește-ne pe <a href="#" className="text-white font-bold underline decoration-accent-primary hover:text-accent-primary transition-colors">Instagram</a> pentru proiecte zilnice.
          </p>
        </motion.div>

      </div>
    </section>
  );
}