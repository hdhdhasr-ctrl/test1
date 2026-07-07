// src/components/Hero.tsx
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600"
          alt="ZNK Studio Salon"
          className="w-full h-full object-cover opacity-35 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to keep contrast excellent */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/45" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-32 flex flex-col items-start">
        {/* Gold Accent Tag */}
        <motion.div
          id="hero-badge"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 border border-gold-400/30 bg-gold-900/10 px-4 py-1.5 rounded-none mb-6"
        >
          <Sparkles className="w-4.5 h-4.5 text-gold-400" />
          <span className="font-sans text-[10px] tracking-[0.3em] text-gold-300 uppercase font-medium">
            Nowy standard fryzjerstwa w Warszawie
          </span>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-zinc-100 tracking-wider mb-4 leading-tight"
        >
          <span className="italic font-light text-gold-500">Sztuka</span> fryzjerstwa<br/>
          w wydaniu <span className="text-white">premium</span>.
        </motion.h1>

        {/* Tagline */}
        <motion.p
          id="hero-tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-base sm:text-xl text-zinc-400 tracking-wide max-w-xl mb-10 leading-relaxed font-light"
        >
          Doświadcz najwyższego luksusu i indywidualnego podejścia. Odkryj precyzyjne strzyżenie, awangardowe koloryzacje i zabiegi, które ożywią Twoje włosy.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          id="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a
            href="#rezerwacja"
            className="group flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 text-zinc-950 font-sans text-xs font-semibold tracking-widest uppercase py-4 px-8 rounded-none transition-colors duration-300 shadow-xl"
          >
            Zarezerwuj wizytę
            <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#o-nas"
            className="flex items-center justify-center border border-zinc-700 hover:border-gold-400 text-zinc-100 hover:text-gold-400 font-sans text-xs font-semibold tracking-widest uppercase py-4 px-8 rounded-none transition-all duration-300 bg-zinc-900/20 backdrop-blur-sm"
          >
            Poznaj nas
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient border for section separator */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-6">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/35 to-transparent" />
      </div>
    </section>
  );
}
