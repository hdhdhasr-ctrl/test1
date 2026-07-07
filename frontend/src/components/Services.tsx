// src/components/Services.tsx
import { useState } from 'react';
import { SERVICES } from '../data';
import { Clock, Check, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const categories = ['Wszystkie', 'Strzyżenie i stylizacja', 'Koloryzacja', 'Pielęgnacja', 'Barber & Men'];
  const [activeCategory, setActiveCategory] = useState('Wszystkie');

  const filteredServices = activeCategory === 'Wszystkie'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  const handleBookingClick = (serviceName: string) => {
    onSelectService(serviceName);
    const element = document.getElementById('rezerwacja');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="cennik" className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.8),rgba(5,5,5,1))]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.35em] text-gold-400 uppercase font-medium block mb-3">
            Nasze Rytuały i Ceny
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-zinc-100 mb-4">
            Usługi & Cennik
          </h2>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Wybierz spośród szerokiej gamy profesjonalnych zabiegów fryzjerskich i barberskich. Pracujemy na luksusowych i bezpiecznych dla Twoich włosów produktach.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div id="services-tabs" className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-[10px] sm:text-xs font-semibold tracking-widest uppercase py-3 px-5 border transition-all duration-300 rounded-none cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gold-500 border-gold-500 text-zinc-950 shadow-md'
                  : 'border-[#1a1a1a] text-zinc-400 hover:border-gold-400/40 hover:text-gold-300 bg-[#050505]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services List Grid */}
        <motion.div
          id="services-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col justify-between p-6 bg-[#050505]/60 border border-[#1a1a1a] hover:border-gold-500/35 transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-1 h-0 bg-gold-500 group-hover:h-full transition-all duration-300" />
                
                <div>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-serif text-lg sm:text-xl text-zinc-100 group-hover:text-gold-300 transition-colors font-medium">
                      {service.name}
                    </h3>
                    <span className="font-serif text-base sm:text-lg text-gold-400 font-light whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>

                  {/* Duration Badge */}
                  <div className="flex items-center gap-1.5 text-zinc-500 mb-4">
                    <Clock className="w-3.5 h-3.5 text-zinc-600" />
                    <span className="font-sans text-[11px] tracking-wide">{service.duration}</span>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#1a1a1a]/60">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                    <span className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase">
                      {service.category}
                    </span>
                  </div>
                  <button
                    onClick={() => handleBookingClick(service.name)}
                    className="flex items-center gap-1.5 font-sans text-[10px] font-bold tracking-widest uppercase text-zinc-300 hover:text-gold-400 transition-colors cursor-pointer"
                  >
                    Zarezerwuj
                    <Scissors className="w-3 h-3 text-gold-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Consult Note */}
        <div className="mt-16 text-center bg-[#050505]/40 border border-[#1a1a1a] p-6 max-w-2xl mx-auto">
          <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed">
            <span className="text-gold-400 font-semibold uppercase tracking-wider block sm:inline mr-2">Wskazówka:</span>
            Ceny koloryzacji zależą od długości i gęstości włosów oraz ilości zużytego materiału. Dokładną wycenę przedstawi Twój stylista podczas wstępnej bezpłatnej konsultacji przed rozpoczęciem zabiegu.
          </p>
        </div>
      </div>
    </section>
  );
}
