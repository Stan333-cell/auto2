import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Alexandru Popescu',
    car: 'BMW 530d G30',
    review: 'Profesionalism de top! Efectul WOW garantat. Lumina ambientală a transformat complet interiorul mașinii mele. Recomand cu încredere!',
  },
  {
    id: 2,
    name: 'Cristian Ionescu',
    car: 'Mercedes C-Class W205',
    review: 'Montaj impecabil, fără nici un fir vizibil. Plafon înstelat exact ca la Rolls Royce. Calitate premium la fiecare detaliu!',
  },
  {
    id: 3,
    name: 'Andrei Munteanu',
    car: 'Audi A6 C8',
    review: 'Echipă super profesionistă! Au activat toate funcțiile dorite, zero erori în bord. Wow effect total, toți prietenii sunt impresionați!',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  // Auto-change logic
  useEffect(() => {
    if (!autoplay) return;
    
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Changes every 5 seconds

    return () => clearInterval(timer);
  }, [autoplay]);

  const nextSlide = () => {
    setAutoplay(false); // Stop autoplay if user interacts
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setAutoplay(false);
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="bg-bg-primary py-24 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* LEFT SIDE: Title & Description */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                VOCEA <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-silver">
                  CLIENȚILOR
                </span>
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                Feedback-ul real al celor care ne-au trecut pragul. 
                Peste 500 de proiecte finalizate cu succes.
              </p>

              {/* Navigation Controls */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/30 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/30 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: The Auto-Changing Testimonial */}
          <div className="lg:col-span-7 relative h-[400px] flex items-center">
            
            {/* Background Decoration */}
            <div className="absolute -inset-4 bg-gradient-to-r from-accent-primary/5 to-transparent rounded-3xl blur-2xl" />

            <div className="relative w-full">
              <AnimatePresence mode='wait'>
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="bg-[#161A20] border border-white/5 p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden"
                >
                  {/* Giant Quote Icon */}
                  <Quote className="absolute top-8 right-8 w-20 h-20 text-white/5 rotate-180" />

                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24]" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <blockquote className="text-xl md:text-2xl text-white font-light leading-relaxed mb-8 relative z-10">
                    "{testimonials[current].review}"
                  </blockquote>

                  {/* User Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary font-bold border border-accent-primary/30">
                      {testimonials[current].name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg">{testimonials[current].name}</div>
                      <div className="text-text-muted text-sm font-mono uppercase tracking-wider">
                        {testimonials[current].car}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar (Shows timing) */}
                  {autoplay && (
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-1 bg-accent-primary"
                    />
                  )}

                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}