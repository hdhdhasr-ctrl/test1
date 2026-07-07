// src/components/Team.tsx
import { TEAM } from '../data';
import { Instagram, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Team() {
  return (
    <section id="zespol" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.35em] text-gold-400 uppercase font-medium block mb-3">
            Mistrzowie Nożyc i Koloru
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-zinc-100 mb-4">
            Poznaj Nasz Zespół
          </h2>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Nasz zespół tworzą wybitni pasjonaci, dla których fryzjerstwo to coś więcej niż praca — to styl życia i forma artystycznej ekspresji.
          </p>
        </div>

        {/* Team Grid */}
        <div id="team-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {TEAM.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group flex flex-col bg-[#050505] border border-[#1a1a1a] hover:border-gold-500/35 transition-all duration-300 overflow-hidden"
            >
              {/* Profile Image with Overlay */}
              <div className="relative h-96 overflow-hidden bg-[#050505]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-102 group-hover:brightness-75 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro badge */}
                <div className="absolute top-4 left-4 bg-[#050505]/80 backdrop-blur-sm border border-gold-400/20 px-3 py-1 flex items-center gap-1">
                  <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                  <span className="font-sans text-[9px] tracking-widest text-gold-300 uppercase font-medium">Top Stylist</span>
                </div>

                {/* Hover Instagram Access */}
                {member.instagram && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-zinc-950 font-sans text-[10px] font-bold tracking-widest uppercase py-2.5 px-5 rounded-none transition-all duration-300 shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Instagram className="w-4 h-4" />
                      @znkstudio
                    </a>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl text-zinc-100 font-medium group-hover:text-gold-400 transition-colors">
                    {member.name}
                  </h3>
                  <span className="font-sans text-[10px] tracking-widest text-gold-500 uppercase font-semibold block mt-1 mb-4">
                    {member.role}
                  </span>
                  <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed mb-6">
                    {member.description}
                  </p>
                </div>
                
                <div className="pt-4 border-t border-[#1a1a1a]/60 flex items-center justify-between">
                  <span className="font-sans text-[9px] tracking-widest text-zinc-500 uppercase">ZNK Certified</span>
                  <div className="flex gap-1">
                    <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                    <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                    <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                    <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                    <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
