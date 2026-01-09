import { motion } from 'framer-motion';
import { Wrench, ShieldCheck, Zap, CheckCircle2, Play } from 'lucide-react';

const features = [
  {
    icon: Wrench,
    title: 'Montaj Profesional',
    description: 'Nu lăsăm urme. Fără fire vizibile, fără cleme rupte. Totul arată și funcționează ca din fabrică (OEM).',
    stat: '100% OEM'
  },
  {
    icon: ShieldCheck,
    title: 'Garanție Reală',
    description: 'Oferim factură și certificat de garanție pentru fiecare lucrare. Dacă ceva nu merge, rezolvăm prioritar.',
    stat: '24 Luni'
  },
  {
    icon: Zap,
    title: 'Zero Erori',
    description: 'Folosim diagnoză dedicată brandului tău pentru a ne asigura că mașina nu are martori aprinși în bord.',
    stat: 'Safe'
  },
];

export default function WhyChooseUs() {
  return (
    <section id="de-ce-noi" className="bg-[#0B0D10] py-24 relative overflow-hidden">
      
      {/* Decorative Glows */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT: THE EVIDENCE (Video) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-2xl overflow-hidden border border-white/10 group"
          >
            {/* The Video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            >
              {/* Using a video of hands working on electronics/car interior */}
              <source src="https://videos.pexels.com/video-files/4489748/4489748-hd_1080_1920_25fps.mp4" type="video/mp4" />
            </video>

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/50 to-transparent" />

            {/* Tech Badge */}
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-xs font-heading font-bold text-white tracking-widest uppercase">
                Live Workshop
              </span>
            </div>

            {/* Bottom Proof Tag */}
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Standarde de Reprezentanță</p>
                  <p className="text-xs text-text-muted">Vezi cum lucrăm</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: THE CONTENT */}
          <div className="relative">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                NU FACEM <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-hover">
                  COMPROMISURI
                </span>
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                Mașina ta este o investiție. Noi o tratăm cu respectul cuvenit, folosind doar tehnici non-invazive și componente premium.
              </p>
            </motion.div>

            {/* Feature Stack */}
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative bg-[#13161B] hover:bg-[#1A1E25] border border-white/5 hover:border-accent-primary/30 p-6 rounded-xl transition-all duration-300"
                  >
                    <div className="flex items-start gap-5">
                      
                      {/* Icon Box */}
                      <div className="shrink-0 w-12 h-12 bg-accent-primary/10 rounded-lg flex items-center justify-center group-hover:bg-accent-primary transition-colors duration-300">
                        <Icon className="w-6 h-6 text-accent-primary group-hover:text-white transition-colors duration-300" />
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="text-xl font-bold text-white group-hover:text-accent-primary transition-colors">
                            {feature.title}
                          </h3>
                          <span className="text-xs font-mono text-silver/50 border border-white/5 px-2 py-1 rounded bg-black/20">
                            {feature.stat}
                          </span>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>

                    </div>
                    
                    {/* Active Corner Glow */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-accent-primary/10 to-transparent rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                );
              })}
            </div>

            {/* Trust Badge at Bottom */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 flex items-center gap-3 opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
            >
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span className="text-sm text-text-muted font-medium">
                Peste 500 de proiecte finalizate cu succes în București
              </span>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}