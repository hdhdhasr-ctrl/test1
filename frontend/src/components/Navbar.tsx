// src/components/Navbar.tsx
import { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O nas', href: '#o-nas' },
    { name: 'Usługi i cennik', href: '#cennik' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Nasz Zespół', href: '#zespol' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-[#c5a059]/20 py-4 shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-4 group">
            <div className="w-10 h-10 border border-[#c5a059] flex items-center justify-center rotate-45 group-hover:bg-gold-500/10 transition-colors">
              <span className="-rotate-45 text-[10px] font-serif tracking-widest text-[#c5a059]">ZNK</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-semibold tracking-[0.2em] text-zinc-100 uppercase leading-none">
                ZNK STUDIO
              </span>
              <span className="font-sans text-[8px] tracking-[0.4em] text-zinc-500 uppercase leading-none mt-1">
                Sztuka Fryzjerstwa
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-xs tracking-widest text-zinc-300 hover:text-gold-400 uppercase transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#rezerwacja"
              className="bg-gold-500 hover:bg-gold-400 text-zinc-950 font-sans text-xs font-semibold tracking-widest uppercase py-2.5 px-6 rounded-none transition-colors duration-300 shadow-md"
            >
              Rezerwacja
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-zinc-300 hover:text-gold-400 transition-colors p-1"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-0 bg-[#050505]/95 backdrop-blur-lg z-40 pt-24 pb-8 border-b border-[#c5a059]/20 shadow-2xl md:hidden"
          >
            <div className="flex flex-col items-center gap-6 px-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-sm tracking-widest text-zinc-300 hover:text-gold-400 uppercase transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#rezerwacja"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center bg-gold-500 hover:bg-gold-400 text-zinc-950 font-sans text-xs font-semibold tracking-widest uppercase py-3 px-6 rounded-none transition-colors duration-300"
              >
                Rezerwacja Online
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
