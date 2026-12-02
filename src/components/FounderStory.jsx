import React from 'react';
import { Award, Heart, Star, Users, CheckCircle2 } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export default function FounderStory() {
  return (
    <section id="story" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0a0a0c] via-[#121318] to-[#0a0a0c]">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#d4af37]/40 shadow-2xl bg-[#0a0a0c]">
              <img 
                src="/assets/hero.jpg" 
                alt="Moussa Diouf Mushei Street Dakar" 
                className="w-full h-[500px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />
              
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#d4af37]">
                  Fondateur & Designer
                </span>
                <h3 className="text-2xl font-bold text-white font-['Outfit'] mt-1">
                  Moussa Diouf (Mushei)
                </h3>
                <p className="text-xs text-gray-300 mt-1">
                  Pionnier du streetwear de luxe à Dakar
                </p>
              </div>
            </div>

            {/* Floating Stat Badge */}
            <div className="absolute -top-6 -left-6 p-4 rounded-2xl bg-[#121318] border border-[#d4af37] shadow-[0_10px_30px_rgba(212,175,55,0.2)] hidden sm:flex items-center gap-3">
              <div className="p-3 rounded-xl bg-[#d4af37]/20 text-[#d4af37]">
                <Award size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-semibold">Lancé en</p>
                <p className="text-lg font-black text-white font-['Outfit']">2019 • Dakar</p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-bold uppercase tracking-wider">
              <Star size={14} />
              <span>Une Histoire D'Inspiration</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] leading-tight">
              L'Esprit Mushei : <br />
              <span className="text-gold">Détermination & Excellence</span>
            </h2>

            <p className="text-gray-300 text-base leading-relaxed">
              Fondée par <strong className="text-white">Moussa Diouf</strong>, la marque <strong>Mushei Street</strong> incarne le renouveau de la mode urbaine sénégalaise. Passionné de stylisme depuis l'adolescence, Moussa a su transformer sa créativité en une véritable référence nationale.
            </p>

            <p className="text-gray-300 text-base leading-relaxed">
              Ses créations associent l'audace du <em>streetwear contemporain</em> avec l'élégance et le savoir-faire local. Aujourd'hui, la marque habille les plus grands artistes et figures influentes du pays tout en restant fidèle à ses valeurs : <strong>100% Made in Senegal</strong>.
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-[#121318] border border-white/10 flex items-start gap-3">
                <CheckCircle2 size={20} className="text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-bold text-sm font-['Outfit']">Artisanat 100% Sénégalais</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Conception et finitions d'exception à Dakar.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#121318] border border-white/10 flex items-start gap-3">
                <Users size={20} className="text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-bold text-sm font-['Outfit']">Choix des Célébrités</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Porté par Wally Seck, Dip, Samba Peuzzi...</p>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="p-6 rounded-2xl bg-[#181920] border-l-4 border-[#d4af37] italic text-gray-300 text-sm">
              « Chaque vêtement Mushei est conçu pour affirmer son identité avec fierté et élégance. »
              <span className="block not-italic font-bold text-white text-xs mt-2 font-['Outfit']">— Moussa Diouf</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
