// src/components/Footer.tsx
import { CONTACT_INFO, BUSINESS_HOURS } from '../data';
import { Scissors, Instagram, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#050505] border-t border-[#1a1a1a] pt-16 pb-8 text-zinc-500 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 items-start">
          
          {/* Col 1: Brand Detail */}
          <div className="md:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-4 group">
              <div className="w-8 h-8 border border-[#c5a059] flex items-center justify-center rotate-45 group-hover:bg-gold-500/10 transition-colors">
                <span className="-rotate-45 text-[8px] font-serif tracking-widest text-[#c5a059]">ZNK</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold tracking-[0.2em] text-zinc-100 uppercase leading-none">
                  ZNK STUDIO
                </span>
                <span className="font-sans text-[8px] tracking-[0.4em] text-zinc-500 uppercase leading-none mt-0.5">
                  Sztuka Fryzjerstwa
                </span>
              </div>
            </a>
            
            <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed max-w-sm">
              ZNK Studio to autorski salon fryzjerski, w którym kreujemy wyjątkowy styl oparty na precyzji, luksusowej pielęgnacji oraz pasji do wydobywania piękna.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#1a1a1a] bg-[#0a0a0a]/50 hover:border-gold-400/40 hover:text-gold-400 transition-all flex items-center justify-center text-zinc-400"
                aria-label="Instagram ZNK Studio"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#1a1a1a] bg-[#0a0a0a]/50 hover:border-gold-400/40 hover:text-gold-400 transition-all flex items-center justify-center text-zinc-400"
                aria-label="Facebook ZNK Studio"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-widest text-zinc-300 uppercase mb-4">Nawigacja</h4>
            <ul className="space-y-2.5">
              {[
                { name: 'O nas', href: '#o-nas' },
                { name: 'Usługi i cennik', href: '#cennik' },
                { name: 'Nasze Prace', href: '#galeria' },
                { name: 'Nasz Zespół', href: '#zespol' },
                { name: 'Rezerwacja Online', href: '#rezerwacja' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-xs text-zinc-500 hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Dane Firmy & Info */}
          <div className="space-y-4 text-xs">
            <h4 className="font-sans text-xs font-semibold tracking-widest text-zinc-300 uppercase">ZNK Studio sp. z o.o.</h4>
            <div className="space-y-1 font-light text-zinc-500">
              <p>NIP: 525-123-45-67</p>
              <p>REGON: 368123456</p>
              <p className="pt-2">{CONTACT_INFO.address}</p>
            </div>
          </div>

        </div>

        {/* Separator line */}
        <div className="w-full h-[1px] bg-[#1a1a1a] mb-8" />

        {/* Bottom copyright details and scroll to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans">
          <p className="text-zinc-600">
            &copy; {new Date().getFullYear()} ZNK Studio. Wszelkie prawa zastrzeżone. Projekt i wdrożenie salonu premium.
          </p>
          
          <button
            id="back-to-top-btn"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-zinc-500 hover:text-gold-400 uppercase tracking-widest font-bold text-[9px] cursor-pointer group"
          >
            Do góry
            <ArrowUp className="w-3.5 h-3.5 text-zinc-500 group-hover:text-gold-400 transition-colors group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
