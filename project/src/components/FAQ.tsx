import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ShieldCheck, Clock, FileCheck, Cpu, AlertTriangle, Calendar } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    category: 'Garanție',
    icon: ShieldCheck,
    question: 'Oferiți garanție pentru lucrări?',
    answer: 'Da, oferim garanție scrisă între 12 și 24 luni pentru piese și manoperă. Toate lucrările sunt înregistrate în baza noastră de date, iar certificatul de garanție se emite pe loc.',
  },
  {
    category: 'Siguranță',
    icon: AlertTriangle,
    question: 'Se pierde garanția mașinii?',
    answer: 'Nu. Folosim doar tehnici non-invazive (Plug & Play) și respectăm schemele electrice ale producătorului. Nu tăiem cabluri și nu afectăm calculatoarele mașinii.',
  },
  {
    category: 'Timp',
    icon: Clock,
    question: 'Cât durează montajul?',
    answer: 'Majoritatea lucrărilor (lumini ambientale, activări) se finalizează în 2-4 ore. Proiectele complexe (plafoane înstelate, sisteme audio complete) pot dura 1-2 zile.',
  },
  {
    category: 'Legalitate',
    icon: FileCheck,
    question: 'Sunt legale modificările?',
    answer: 'Da. Luminile ambientale de interior nu afectează vizibilitatea în trafic și sunt perfect legale. Pentru luminile exterioare, folosim doar produse omologate.',
  },
  {
    category: 'Programări',
    icon: Calendar,
    question: 'Cum mă programez?',
    answer: 'Cel mai simplu este prin WhatsApp sau Telefonic. Avem nevoie de modelul mașinii și anul de fabricație pentru a verifica compatibilitatea pieselor.',
  },
  {
    category: 'Tehnic',
    icon: Cpu,
    question: 'Am nevoie de update de soft?',
    answer: 'În 90% din cazuri, nu. Sistemele noastre sunt compatibile cu softul original. Dacă este nevoie de coding, îl realizăm noi pe loc cu diagnoză dedicată.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  return (
    <section id="faq" className="bg-bg-primary py-24 relative overflow-hidden">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            ÎNTREBĂRI <span className="text-accent-primary">FRECVENTE</span>
          </motion.h2>
          <p className="text-text-secondary text-lg">
            Tot ce trebuie să știi înainte de a veni la service.
          </p>
        </div>

        {/* FAQ GRID */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const Icon = faq.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`
                  border rounded-xl overflow-hidden transition-all duration-300
                  ${isOpen 
                    ? 'bg-[#161A20] border-accent-primary/50 shadow-[0_0_30px_rgba(139,92,246,0.1)]' 
                    : 'bg-transparent border-white/10 hover:border-white/30'
                  }
                `}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    {/* Icon Box */}
                    <div className={`
                      w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                      ${isOpen ? 'bg-accent-primary text-white' : 'bg-white/5 text-text-muted'}
                    `}>
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    <span className={`font-heading font-bold text-lg transition-colors ${
                      isOpen ? 'text-white' : 'text-text-secondary'
                    }`}>
                      {faq.question}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`p-2 rounded-full ${isOpen ? 'bg-accent-primary/20 text-accent-primary' : 'text-text-muted'}`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 ml-14">
                        <p className="text-text-secondary leading-relaxed border-l-2 border-white/10 pl-4">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}