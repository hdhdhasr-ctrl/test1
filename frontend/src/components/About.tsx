// src/components/About.tsx
import { Award, Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const highlights = [
    {
      icon: <Award className="w-5 h-5 text-gold-400" />,
      title: 'Doświadczenie Premium',
      text: 'Nasi styliści regularnie szkolą się u najlepszych mistrzów fryzjerstwa w Paryżu i Londynie.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold-400" />,
      title: 'Kosmetyki Luksusowe',
      text: 'Pracujemy wyłącznie na certyfikowanych produktach marek Kerastase, Kevin Murphy oraz Oribe.',
    },
    {
      icon: <Heart className="w-5 h-5 text-gold-400" />,
      title: 'Indywidualne Podejście',
      text: 'Każdą usługę poprzedzamy profesjonalną analizą struktury włosa i konsultacją stylistyczną.',
    },
  ];

  return (
    <section id="o-nas" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-gold-900/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Story */}
          <motion.div
            id="about-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-[11px] tracking-[0.35em] text-gold-400 uppercase font-medium block mb-3">
              Kreatorzy Twojego Stylu
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-zinc-100 mb-6 leading-tight">
              Oaza Piękna <br />
              i Relaksu w sercu miasta
            </h2>
            <div className="h-0.5 w-16 bg-gold-500 mb-8" />
            
            <p className="font-sans text-sm sm:text-base text-zinc-400 font-light leading-relaxed mb-6">
              ZNK Studio powstało z miłości do fryzjerstwa i chęci stworzenia miejsca, w którym luksus łączy się z rodzinną atmosferą. Wierzymy, że idealna fryzura to nie tylko rzemiosło, ale przede wszystkim sztuka wydobywania pewności siebie.
            </p>
            <p className="font-sans text-sm sm:text-base text-zinc-400 font-light leading-relaxed mb-10">
              Nasze wnętrze zostało zaprojektowane z myślą o pełnym wyciszeniu i relaksie. Pijąc filiżankę świeżo mielonej kawy, możesz powierzyć swoje włosy w ręce specjalistów, którzy z pasją kreują trendy i dbają o najmniejszy detal.
            </p>

            {/* Micro Grid Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#1a1a1a]">
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold-400 font-light">12+</span>
                <span className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mt-1">Lat Doświadczenia</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold-400 font-light">5000+</span>
                <span className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mt-1">Zadowolonych Klientek</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold-400 font-light">3</span>
                <span className="font-sans text-[10px] tracking-widest text-zinc-500 uppercase mt-1">Certyfikowani Styliści</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Immersive image cards / features */}
          <motion.div
            id="about-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8 lg:pl-6"
          >
            {/* Main Styled Photo */}
            <div className="relative group overflow-hidden border border-[#1a1a1a]">
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800"
                alt="Wnętrze ZNK Studio"
                className="w-full h-[320px] object-cover filter brightness-90 group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border border-gold-400/20 m-3 pointer-events-none" />
            </div>

            {/* List of custom luxury values */}
            <div className="flex flex-col gap-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-none w-10 h-10 rounded-full border border-[#1a1a1a] bg-[#0a0a0a]/50 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-semibold tracking-widest text-gold-300 uppercase mb-1">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
