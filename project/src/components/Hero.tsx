import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-bg-primary">
      {/* 1. BACKGROUND VIDEO */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        >
          <source
            src="https://images.pexels.com/videos/3129957/free-video-3129957.mp4?auto=compress&cs=tinysrgb&dpr=1&w=1920"
            type="video/mp4"
          />
        </video>
        
        {/* Cinematic Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-bg-primary/40 to-bg-primary" />
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-[-40px]">
        
        {/* Exclusive Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-6"
        >
          <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-heading tracking-widest text-silver/80 uppercase">
              Accepting New Projects
            </span>
          </div>
        </motion.div>

        {/* H1 Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-8 leading-tight tracking-tight"
        >
          ELEVATE YOUR
          <br />
          <span className="text-metallic relative inline-block">
            DRIVING EXPERIENCE
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Soluții premium de iluminare și confort. <br className="hidden md:block"/>
          Proiectat pentru cei care nu acceptă standardul.
        </motion.p>

        {/* Action Buttons (Skewed Style) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a
            href="#portofoliu"
            className="w-full sm:w-auto px-8 py-4 bg-white text-bg-primary font-bold text-lg rounded-none skew-x-[-10deg] hover:bg-silver transition-colors duration-300"
          >
            <span className="block skew-x-[10deg]">VEZI PROIECTE</span>
          </a>
          
          <a
            href="#servicii"
            className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white font-medium text-lg rounded-none skew-x-[-10deg] hover:bg-white/5 transition-colors duration-300"
          >
            <span className="block skew-x-[10deg]">SERVICII DISPONIBILE</span>
          </a>
        </motion.div>
      </div>

      {/* 3. SCROLL INDICATOR (Minimal) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}