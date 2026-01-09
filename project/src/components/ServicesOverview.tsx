import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight, Zap, Play } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'LUMINI AMBIENTALE',
    subtitle: 'Custom RGB Integration',
    description: 'Sistem integrat perfect în fețele de uși, bord și consolă. Control dedicat din aplicație sau meniul mașinii.',
    image: 'https://images.unsplash.com/photo-1635771660669-e705ea81d771?q=80&w=2670&auto=format&fit=crop'
  },
  {
    id: '02',
    title: 'PLAFOANE ÎNSTELATE',
    subtitle: 'Rolls Royce Effect',
    description: 'Cer înstelat cu 500-1200 de puncte optice. Animații de stele căzătoare și funcție twinkle personalizabilă.',
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=2574&auto=format&fit=crop'
  },
  {
    id: '03',
    title: 'CHEI INTELIGENTE',
    subtitle: 'Smart Key Upgrade',
    description: 'Upgrade la cheie cu display LCD Touch. Funcții Keyless Entry, pornire motor și localizare.',
    image: 'https://images.unsplash.com/photo-1622359218698-384358045b84?q=80&w=2670&auto=format&fit=crop'
  },
  {
    id: '04',
    title: 'NAVIGAȚII & 360',
    subtitle: 'Multimedia Systems',
    description: 'Display-uri Android de înaltă rezoluție, CarPlay Wireless și camere 3D Surround View.',
    image: 'https://images.unsplash.com/photo-1610486014389-c43093554e20?q=80&w=2670&auto=format&fit=crop'
  },
  {
    id: '05',
    title: 'AUDIO PREMIUM',
    subtitle: 'Hi-Fi Sound',
    description: 'Procesoare DSP, subwoofere active și insonorizare profesională pentru o acustică de studio.',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=2666&auto=format&fit=crop'
  },
  {
    id: '06',
    title: 'CODING & SOFT',
    description: 'Activare funcții ascunse (Video in Motion, Sport Displays), diagnoză dealer și update hărți.',
    subtitle: 'Software Unlock',
    image: 'https://images.unsplash.com/photo-1555421689-49263377564e?q=80&w=2670&auto=format&fit=crop'
  },
];

export default function ServicesOverview() {
  const [activeId, setActiveId] = useState(0);

  return (
    <section id="servicii" className="bg-[#0B0D10] py-24 relative overflow-hidden">
      
      {/* Decorative Tech Lines */}
      <div className="absolute top-0 left-8 w-px h-full bg-white/5 hidden md:block" />
      <div className="absolute top-0 right-8 w-px h-full bg-white/5 hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="mb-16 pl-4 md:pl-12 border-l-2 border-accent-primary">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
            SELECT <span className="text-text-muted font-light">UPGRADE</span>
          </h2>
          <p className="text-text-secondary max-w-xl">
            Alege categoria pentru a vedea detaliile tehnice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: THE INTERACTIVE LIST */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {services.map((service, index) => {
              const isActive = activeId === index;
              return (
                <div
                  key={index}
                  onMouseEnter={() => setActiveId(index)}
                  className={`relative group cursor-pointer transition-all duration-500 py-6 border-b border-white/5 ${
                    isActive ? 'pl-8' : 'pl-0 hover:pl-4'
                  }`}
                >
                  {/* Active Indicator Line */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-accent-primary transition-all duration-300 ${
                    isActive ? 'opacity-100 h-full' : 'opacity-0 h-0 group-hover:h-full group-hover:opacity-50'
                  }`} />

                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className={`font-heading font-bold uppercase tracking-wide transition-all duration-300 ${
                      isActive ? 'text-2xl text-white' : 'text-xl text-text-muted group-hover:text-white'
                    }`}>
                      {service.title}
                    </h3>
                    <span className={`text-xs font-mono transition-colors ${
                      isActive ? 'text-accent-primary' : 'text-white/10'
                    }`}>
                      {service.id}
                    </span>
                  </div>

                  {/* Expandable Details */}
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isActive ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'
                  }`}>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-accent-primary tracking-widest uppercase">
                      <Zap className="w-3 h-3" />
                      Configurează
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: THE DISPLAY PORT (Sticky) */}
          <div className="lg:col-span-7 sticky top-32 hidden lg:block">
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden bg-[#161A20] border border-white/10 shadow-2xl">
              
              {/* Top Bar Decoration */}
              <div className="absolute top-0 left-0 right-0 h-10 bg-black/40 backdrop-blur-md z-20 border-b border-white/10 flex items-center px-4 justify-between">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
                  System: Online
                </div>
              </div>

              {/* The Image Transition */}
              <AnimatePresence mode='wait'>
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img 
                    src={services[activeId].image} 
                    alt={services[activeId].title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Premium Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/50 via-transparent to-transparent opacity-50" />
                </motion.div>
              </AnimatePresence>

              {/* Floating Info Badge */}
              <div className="absolute bottom-8 left-8 z-20">
                <motion.div
                   key={`badge-${activeId}`}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.2 }}
                   className="inline-flex items-center gap-3 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg"
                >
                  <Play className="w-4 h-4 text-accent-primary fill-accent-primary" />
                  <div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wider">Preview Mode</div>
                    <div className="text-sm font-bold text-white">{services[activeId].subtitle}</div>
                  </div>
                </motion.div>
              </div>

            </div>
            
            {/* Glow behind the viewport */}
            <div className="absolute -inset-4 bg-accent-primary/20 blur-[50px] -z-10 rounded-full opacity-50" />
          </div>

        </div>

        {/* MOBILE CARDS (Fallback) */}
        <div className="lg:hidden mt-8 grid gap-4">
          {services.map((service, index) => (
             <div key={index} className="relative h-64 rounded-xl overflow-hidden group">
               <img src={service.image} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
               <div className="absolute bottom-0 p-6">
                 <h3 className="text-xl font-bold text-white">{service.title}</h3>
                 <p className="text-sm text-gray-300 mt-2 line-clamp-2">{service.description}</p>
               </div>
             </div>
          ))}
        </div>

      </div>
    </section>
  );
}