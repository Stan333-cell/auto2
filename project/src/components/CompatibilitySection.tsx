import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Zap, Laptop, Award } from 'lucide-react';

const brands = [
  { name: "BMW", status: "Coding & Retrofit" },
  { name: "MERCEDES", status: "Ambiance & Audio" },
  { name: "AUDI", status: "Full Compatibility" },
  { name: "PORSCHE", status: "Premium Systems" },
  { name: "LAND ROVER", status: "OEM Integration" },
  { name: "TESLA", status: "Tech Upgrades" },
  { name: "VOLKSWAGEN", status: "Electric Systems" },
  { name: "LEXUS", status: "Audio Fidelity" },
];

export default function CompatibilitySection() {
  return (
    <section className="relative py-24 bg-bg-primary overflow-hidden">
      
      {/* SECTION HEADER */}
      <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
          COMPATIBILITATE <span className="text-accent-primary">CERTIFICATĂ</span>
        </h2>
        <div className="w-24 h-1 bg-accent-primary mx-auto rounded-full mb-6" />
        <p className="text-text-secondary max-w-2xl mx-auto text-lg">
          Sisteme perfect integrate în rețeaua CAN-BUS a mașinii. 
          Zero erori. Zero fire tăiate.
        </p>
      </div>

      {/* CAROUSEL TRACK (Slower & Card-Based) */}
      <div className="relative w-full overflow-hidden mb-20 group">
        
        {/* Gradients to hide edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-bg-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-bg-primary to-transparent z-10 pointer-events-none" />

        <div className="flex animate-scroll-slow hover:[animation-play-state:paused]">
          {/* Double the list for infinite loop */}
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div key={i} className="flex-shrink-0 mx-3 w-[280px]">
              <div className="h-full bg-[#161A20] border border-white/5 rounded-xl p-6 hover:border-accent-primary/50 transition-colors duration-300 group/card relative overflow-hidden">
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex justify-between items-start mb-8">
                  <div className="p-2 bg-white/5 rounded-lg">
                     {/* Placeholder for Brand Logo or Generic Icon */}
                     <Award className="w-6 h-6 text-silver" />
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-[#25D366]" />
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-heading font-bold text-white mb-1 tracking-wide">
                    {brand.name}
                  </h3>
                  <p className="text-sm text-text-muted uppercase tracking-wider font-medium">
                    {brand.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURE BOX (The "Corporate Fleet Solutions" equivalent) */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative rounded-2xl bg-[#13161B] border border-white/5 p-8 md:p-12 overflow-hidden">
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary/5 blur-[100px] rounded-full" />

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            
            {/* Left Content */}
            <div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                Garanție Tehnică & Siguranță
              </h3>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Nu riscăm integritatea mașinii tale. Folosim echipamente de diagnoză dedicate 
                pentru fiecare brand și respectăm schemele electrice originale.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-primary" />
                  <span className="text-silver text-sm">Fără pierderea garanției</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-primary" />
                  <span className="text-silver text-sm">Montaj Plug & Play</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-primary" />
                  <span className="text-silver text-sm">Diagnoză Inclusă</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-primary" />
                  <span className="text-silver text-sm">Revenire la stoc oricând</span>
                </div>
              </div>

              <div className="mt-8 text-xs text-text-muted">
                *Peste 100 de vehicule procesate lunar în atelierul nostru.
              </div>
            </div>

            {/* Right Content (The Circle Visual) */}
            <div className="flex justify-center md:justify-end">
              <div className="relative w-40 h-40 flex items-center justify-center rounded-full bg-[#1C212B] border-4 border-[#252A33] shadow-2xl">
                <div className="text-center">
                  <span className="block text-3xl font-bold text-white">100%</span>
                  <span className="text-xs text-accent-primary uppercase tracking-widest font-bold">SAFE</span>
                </div>
                
                {/* Orbiting Dot */}
                <div className="absolute inset-0 rounded-full border border-white/5 animate-spin-slow">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-accent-primary rounded-full shadow-[0_0_15px_rgba(139,92,246,1)]" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}