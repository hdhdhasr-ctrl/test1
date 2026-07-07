// src/components/Contact.tsx
import { BUSINESS_HOURS, CONTACT_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-[#1a1a1a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(10,10,10,0.7),rgba(5,5,5,1))]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.35em] text-gold-400 uppercase font-medium block mb-3">
            Odwiedź Nasz Salon
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-zinc-100 mb-4">
            Kontakt & Lokalizacja
          </h2>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Chcesz umówić się telefonicznie, zadać pytanie lub dowiedzieć się więcej o naszych usługach? Skontaktuj się z nami bezpośrednio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contact Information Cards */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Contact Card 1 */}
              <div className="p-6 bg-[#050505]/60 border border-[#1a1a1a]">
                <div className="w-9 h-9 border border-gold-400/20 bg-[#0a0a0a]/50 flex items-center justify-center mb-4">
                  <MapPin className="w-4 h-4 text-gold-400" />
                </div>
                <h4 className="font-sans text-xs font-semibold tracking-widest text-gold-300 uppercase mb-2">Adres Salonu</h4>
                <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                  {CONTACT_INFO.address}
                </p>
                <a
                  href="https://maps.google.com/?q=Koszykowa+15+Warszawa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-[10px] tracking-wider text-gold-400 hover:text-gold-300 uppercase font-bold mt-4 cursor-pointer"
                >
                  Pokaż trasę <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Contact Card 2 */}
              <div className="p-6 bg-[#050505]/60 border border-[#1a1a1a]">
                <div className="w-9 h-9 border border-gold-400/20 bg-[#0a0a0a]/50 flex items-center justify-center mb-4">
                  <Phone className="w-4 h-4 text-gold-400" />
                </div>
                <h4 className="font-sans text-xs font-semibold tracking-widest text-gold-300 uppercase mb-2">Zadzwoń do nas</h4>
                <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light">
                  <a href={`tel:${CONTACT_INFO.phoneClean}`} className="hover:text-gold-400 transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </p>
                <span className="font-sans text-[10px] text-zinc-500 block mt-5">Szybka rezerwacja telefoniczna</span>
              </div>

              {/* Contact Card 3 */}
              <div className="p-6 bg-[#050505]/60 border border-[#1a1a1a]">
                <div className="w-9 h-9 border border-gold-400/20 bg-[#0a0a0a]/50 flex items-center justify-center mb-4">
                  <Mail className="w-4 h-4 text-gold-400" />
                </div>
                <h4 className="font-sans text-xs font-semibold tracking-widest text-gold-300 uppercase mb-2">Napisz e-mail</h4>
                <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light truncate">
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-gold-400 transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </p>
                <span className="font-sans text-[10px] text-zinc-500 block mt-5">Odpowiadamy w ciągu 24h</span>
              </div>

              {/* Contact Card 4 */}
              <div className="p-6 bg-[#050505]/60 border border-[#1a1a1a]">
                <div className="w-9 h-9 border border-gold-400/20 bg-[#0a0a0a]/50 flex items-center justify-center mb-4">
                  <Clock className="w-4 h-4 text-gold-400" />
                </div>
                <h4 className="font-sans text-xs font-semibold tracking-widest text-gold-300 uppercase mb-2">Social Media</h4>
                <div className="flex gap-4 mt-2">
                  <a
                    href={CONTACT_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-gold-400 transition-colors"
                    aria-label="Instagram ZNK Studio"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-gold-400 transition-colors"
                    aria-label="Facebook ZNK Studio"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
                <span className="font-sans text-[10px] text-zinc-500 block mt-5">Śledź nasze najnowsze prace</span>
              </div>

            </div>

            {/* Opening Hours Block */}
            <div className="p-8 bg-[#050505] border border-[#1a1a1a]">
              <h3 className="font-serif text-lg text-zinc-100 font-medium mb-6 flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold-400" />
                Godziny Otwarcia
              </h3>
              <div className="space-y-4">
                {BUSINESS_HOURS.map((b) => (
                  <div key={b.day} className="flex justify-between items-center text-xs sm:text-sm border-b border-[#1a1a1a] pb-2">
                    <span className="font-sans text-zinc-400 font-light">{b.day}</span>
                    <span className={`font-sans tracking-wider ${b.hours === 'Zamknięte' ? 'text-zinc-500 italic' : 'text-gold-300 font-medium'}`}>
                      {b.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Side: High-Contrast Premium Styled Google Map iframe */}
          <motion.div
            id="map-container"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[450px] sm:h-[500px] border border-[#1a1a1a] bg-[#050505] p-2 relative group"
          >
            {/* Elegant visual border overlay */}
            <div className="absolute inset-4 border border-gold-400/10 pointer-events-none group-hover:border-gold-400/20 transition-all duration-300" />
            
            {/* Google Map Embedded iframe */}
            <iframe
              title="ZNK Studio Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m18!1m2!1s0x471ecc226021f1e1%3A0xe1db0cd37ef09fc5!2sKoszykowa+15%2C+00-560+Warszawa%2C+Poland!5e0!3m2!1sen!2spl!4v1719699047748!5m2!1sen!2spl"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale contrast-110 invert-95 opacity-80 group-hover:opacity-90 transition-opacity duration-300"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
