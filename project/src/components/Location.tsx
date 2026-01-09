import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, Navigation, Phone, Mail, Clock, MessageSquare } from 'lucide-react';

const contactActions = [
  {
    label: 'Navighează cu Waze',
    value: 'Deschide Ruta',
    icon: Navigation, 
    link: 'https://waze.com/ul?ll=44.4268,26.1025&navigate=yes',
    highlight: true
  },
  {
    label: 'Google Maps',
    value: 'Vezi Locația',
    icon: MapPin,
    link: 'https://goo.gl/maps/example',
    highlight: false
  },
  {
    label: 'Discută pe WhatsApp',
    value: '0700.123.456',
    icon: MessageSquare,
    link: 'https://wa.me/40700123456',
    highlight: false
  },
  {
    label: 'Apelează Rapid',
    value: 'Call Center',
    icon: Phone,
    link: 'tel:+40700123456',
    highlight: false
  },
  {
    label: 'Email Support',
    value: 'contact@automods.ro',
    icon: Mail,
    link: 'mailto:contact@automods.ro',
    highlight: false
  },
  {
    label: 'Program Atelier',
    value: 'L-V: 09:00 - 18:00',
    icon: Clock,
    link: null, 
    highlight: false
  },
];

export default function Location() {
  return (
    <section id="locatie" className="bg-bg-primary py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Noise Texture (Matches other sections) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="mb-20 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-accent-primary text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Locație & Contact
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold tracking-tight leading-[0.9] mb-6 text-white">
              THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-silver to-text-muted">
                HEADQUARTERS.
              </span>
            </h3>
            <p className="text-text-secondary text-lg font-light max-w-xl border-l-2 border-accent-primary pl-6">
              Centrul nostru de operațiuni din București. <br />
              Un spațiu dedicat perfecțiunii auto.
            </p>
          </motion.div>
        </div>

        {/* THE COMMAND GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-0 mb-16 border-t border-white/10">
          {contactActions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <a 
                  href={item.link || '#'} 
                  target={item.link ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between py-6 border-b border-white/10 transition-colors duration-300 ${item.link ? 'cursor-pointer hover:border-accent-primary' : 'cursor-default'}`}
                >
                  
                  <div className="flex items-center gap-4">
                    <Icon size={18} className={`transition-colors duration-300 ${item.highlight ? 'text-accent-primary' : 'text-[#555] group-hover:text-accent-primary'}`} />
                    <div>
                      <span className="block text-text-muted text-xs uppercase tracking-wider mb-1">
                        {item.label}
                      </span>
                      <span className="text-white font-bold tracking-wide text-lg group-hover:text-white transition-colors duration-300">
                        {item.value}
                      </span>
                    </div>
                  </div>

                  {/* Subtle Arrow Reveal (Only if it's a link) */}
                  {item.link && (
                    <ArrowUpRight 
                      size={20} 
                      className="text-accent-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" 
                    />
                  )}
                  
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* THE MONOCHROME LIVE MAP */}
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] w-full rounded-sm overflow-hidden border border-white/10 group shadow-2xl bg-bg-surface"
        >
          
          <iframe
            src="https://maps.google.com/maps?q=Houston,+TX&t=&z=10&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ 
                border: 0, 
                filter: 'grayscale(100%) invert(90%) contrast(85%) opacity(0.8)' 
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Auto Mods Location"
            className="group-hover:opacity-60 transition-opacity duration-700"
          />
          
          {/* Cinematic Vignette (Matches BG Primary) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--tw-colors-bg-primary)_100%)] pointer-events-none" />
          
          {/* Floating Label */}
          <div className="absolute bottom-8 left-8 bg-bg-primary/90 backdrop-blur-xl px-8 py-6 border-l-4 border-accent-primary pointer-events-none shadow-2xl">
             <p className="text-[10px] font-bold text-accent-primary uppercase tracking-[0.25em] mb-2">Central Hub</p>
             <p className="text-white text-2xl font-heading font-bold">BUCUREȘTI, RO</p>
             <p className="text-text-muted text-sm mt-1">Sector 1, Str. Exemplu Nr. 123</p>
          </div>

        </motion.div>

        {/* BOTTOM CTA */}
        <div className="mt-12 text-center">
           <p className="text-text-muted text-sm uppercase tracking-widest">
             Nu ești din București? 
             <a href="#" className="ml-3 text-white border-b border-accent-primary pb-0.5 hover:text-accent-primary transition-colors">
               Contactează-ne pentru soluții de logistică
             </a>
           </p>
        </div>

      </div>
    </section>
  );
}