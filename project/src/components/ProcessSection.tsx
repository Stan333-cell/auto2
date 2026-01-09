import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Settings, Wrench, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    id: '01',
    title: 'Consultare',
    description: 'Analizăm mașina și discutăm opțiunile compatibile cu VIN-ul tău.',
    time: '30 min'
  },
  {
    icon: Settings,
    id: '02',
    title: 'Configurare',
    description: 'Stabilim pachetul exact, materialele și programăm intervenția.',
    time: 'On Spot'
  },
  {
    icon: Wrench,
    id: '03',
    title: 'Execuție',
    description: 'Montaj profesional în atelier, respectând procedurile OEM.',
    time: '2-6 Ore'
  },
  {
    icon: CheckCircle2,
    id: '04',
    title: 'Predare',
    description: 'Verificare funcțională, diagnoză finală și certificat de garanție.',
    time: 'Final'
  },
];

export default function ProcessSection() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="bg-bg-primary py-24 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block border border-accent-primary/30 px-4 py-1 rounded-full bg-accent-primary/10 mb-4"
          >
            <span className="text-accent-primary text-xs font-bold tracking-widest uppercase">Workflow</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-4"
          >
            PROCES SIMPLIFICAT
          </motion.h2>
          <p className="text-text-secondary text-lg">
            De la idee la realitate în 4 pași clari.
          </p>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className="relative">
          
          {/* --- THE CONNECTING LINE (Desktop Only) --- */}
          {/* This sits behind the cards */}
          <div className="hidden lg:block absolute top-[60px] left-[12.5%] right-[12.5%] h-0.5 z-0">
            {/* 1. Base Dark Line (Always visible) */}
            <div className="absolute inset-0 bg-white/10" />
            
            {/* 2. Active Glowing Line (Fills up to the hovered card) */}
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent-primary via-accent-hover to-accent-primary transition-all duration-500 ease-out shadow-[0_0_15px_rgba(139,92,246,0.8)]"
              style={{
                width: hoveredStep !== null 
                  ? `${Math.min(100, (hoveredStep / (steps.length - 1)) * 100)}%` 
                  : '0%' 
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              
              // LOGIC:
              // isCurrent: The exact card my mouse is on. This card GLOWS.
              // isPathActive: This card is "behind" the current step on the timeline. The LINE glows, but the card stays dark.
              const isCurrent = hoveredStep === index;
              const isPathActive = hoveredStep !== null && index <= hoveredStep;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group h-full"
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  {/* Step Number Badge */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#0B0D10] px-4 py-1 z-20">
                    <span className={`text-4xl font-heading font-bold transition-colors duration-300 ${
                      isCurrent ? 'text-accent-primary scale-110' : 'text-white/10'
                    }`}>
                      {step.id}
                    </span>
                  </div>

                  {/* Connecting Dot (Desktop) */}
                  {/* The dot lights up if the line passes through it (continuity) */}
                  <div 
                    className={`hidden lg:block absolute top-[60px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full z-20 border-2 transition-all duration-300 ${
                      isPathActive 
                        ? 'bg-accent-primary border-accent-primary shadow-[0_0_10px_rgba(139,92,246,0.8)]' 
                        : 'bg-[#0B0D10] border-white/20'
                    }`}
                  />

                  {/* CARD CONTENT */}
                  {/* Only glows if isCurrent is true */}
                  <div className={`
                    h-full flex flex-col items-center
                    bg-[#161A20] border p-8 pt-16 rounded-2xl relative z-10 
                    transition-all duration-300 ease-out
                    ${isCurrent 
                      ? 'border-accent-primary shadow-[0_0_30px_rgba(139,92,246,0.15)] bg-[#1A1E25] -translate-y-3' 
                      : 'border-white/5 hover:border-white/10' // Previous cards stay inactive
                    }
                  `}>
                    
                    {/* Icon Bubble */}
                    <div className={`
                      w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 border transition-all duration-300
                      ${isCurrent
                        ? 'bg-accent-primary text-white border-accent-primary shadow-glow-purple'
                        : 'bg-black/50 text-text-muted border-white/10'
                      }
                    `}>
                      <Icon className="w-8 h-8" />
                    </div>

                    <h3 className={`text-xl font-bold text-center mb-3 transition-colors ${
                      isCurrent ? 'text-white' : 'text-text-primary'
                    }`}>
                      {step.title}
                    </h3>
                    
                    <p className={`text-center text-sm leading-relaxed mb-6 flex-grow transition-colors ${
                       isCurrent ? 'text-text-secondary' : 'text-text-muted'
                    }`}>
                      {step.description}
                    </p>

                    {/* Time Tag */}
                    <div className="flex justify-center mt-auto">
                      <div className={`
                        inline-flex items-center px-3 py-1 rounded border text-xs font-mono transition-colors
                        ${isCurrent
                          ? 'bg-accent-primary/20 border-accent-primary/50 text-white'
                          : 'bg-white/5 border-white/5 text-silver/50'
                        }
                      `}>
                        ⏱ {step.time}
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}