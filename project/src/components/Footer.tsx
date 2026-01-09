import { motion } from 'framer-motion';
import { Instagram, Youtube, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-primary border-t border-white/5 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* COLUMN 1: BRAND */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-heading font-bold text-white tracking-wide">
                AUTO MODS
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Soluții premium de modificare auto. 
              Transformăm viziunea ta în realitate prin tehnologie și pasiune.
            </p>
            <div className="flex gap-4">
              <SocialLink href="https://instagram.com" icon={Instagram} />
              <SocialLink href="https://facebook.com" icon={Facebook} />
              <SocialLink href="https://youtube.com" icon={Youtube} />
            </div>
          </div>

          {/* COLUMN 2: SERVICII */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
              Servicii
            </h4>
            <ul className="space-y-4">
              <FooterLink href="#servicii">Lumini Ambientale</FooterLink>
              <FooterLink href="#servicii">Plafoane Înstelate</FooterLink>
              <FooterLink href="#servicii">Audio Premium</FooterLink>
              <FooterLink href="#servicii">Navigații & CarPlay</FooterLink>
              <FooterLink href="#servicii">Chei Inteligente</FooterLink>
            </ul>
          </div>

          {/* COLUMN 3: COMPANIE */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
              Companie
            </h4>
            <ul className="space-y-4">
              <FooterLink href="#portofoliu">Portofoliu</FooterLink>
              <FooterLink href="#proces">Cum Lucrăm</FooterLink>
              <FooterLink href="#faq">Întrebări Frecvente</FooterLink>
              <FooterLink href="#locatie">Locație</FooterLink>
              <FooterLink href="/termeni">Termeni și Condiții</FooterLink>
            </ul>
          </div>

          {/* COLUMN 4: CONTACT */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-text-secondary text-sm">
                <MapPin className="w-5 h-5 text-accent-primary shrink-0" />
                <span>Sector 1, București<br />Str. Exemplu Nr. 123</span>
              </li>
              <li>
                <a href="tel:+40700123456" className="flex items-center gap-3 text-text-secondary text-sm hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-accent-primary shrink-0" />
                  <span>+40 700 123 456</span>
                </a>
              </li>
              <li>
                <a href="mailto:contact@automods.ro" className="flex items-center gap-3 text-text-secondary text-sm hover:text-white transition-colors">
                  <Mail className="w-5 h-5 text-accent-primary shrink-0" />
                  <span>contact@automods.ro</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">
            &copy; {currentYear} Auto Mods România. Toate drepturile rezervate.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-text-muted hover:text-white text-xs transition-colors">GDPR</a>
            <a href="#" className="text-text-muted hover:text-white text-xs transition-colors">Cookies</a>
            <a href="#" className="text-text-muted hover:text-white text-xs transition-colors">ANPC</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

// Helper Components for clean code
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a 
        href={href} 
        className="text-text-secondary text-sm hover:text-accent-primary hover:pl-2 transition-all duration-300 inline-block"
      >
        {children}
      </a>
    </li>
  );
}

function SocialLink({ href, icon: Icon }: { href: string; icon: any }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-text-muted hover:bg-accent-primary hover:text-white transition-all duration-300"
    >
      <Icon size={18} />
    </a>
  );
}