import React from 'react';
import { ArrowRight, Sparkles, MessageCircle, ShieldCheck, Flame } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Lighting Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#d4af37]/20 to-[#e2f952]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#d4af37]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121318] border border-[#d4af37]/40 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              <Sparkles size={16} className="text-[#d4af37] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                100% Made in Senegal • Dakar Streetwear
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08] font-['Outfit']">
              L'Élégance <br className="hidden sm:block"/>
              <span className="bg-gradient-to-r from-[#ffe58f] via-[#d4af37] to-[#aa820a] bg-clip-text text-transparent drop-shadow-[0_4px_25px_rgba(212,175,55,0.3)]">
                Streetwear
              </span> de Dakar.
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              Découvrez la marque iconique créée par <strong className="text-white">Moussa Diouf</strong>. Des coupes urbaines d'exception portées par les plus grandes célébrités du Sénégal.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a href="#catalogue" className="btn-primary w-full sm:w-auto">
                <span>Découvrir les Pièces Phares</span>
                <ArrowRight size={18} />
              </a>

              <a 
                href={`https://wa.me/${STORE_INFO.formattedWhatsApp}?text=Bonjour%20Mushei%20Street,%20je%20souhaite%20commander%20un%20article!`} 
                target="_blank" 
                rel="noreferrer"
                className="btn-whatsapp w-full sm:w-auto"
              >
                <MessageCircle size={19} />
                <span>Commande Instantanée WA</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-[#d4af37] font-bold text-lg font-['Outfit']">
                  <Flame size={18} />
                  <span>N°1 Dakar</span>
                </div>
                <p className="text-xs text-gray-400">Streetwear référence</p>
              </div>

              <div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-white font-bold text-lg font-['Outfit']">
                  <ShieldCheck size={18} className="text-[#25D366]" />
                  <span>Livraison</span>
                </div>
                <p className="text-xs text-gray-400">Sénégal & International</p>
              </div>

              <div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-white font-bold text-lg font-['Outfit']">
                  <span>Yoff Dakar</span>
                </div>
                <p className="text-xs text-gray-400">Boutique physique</p>
              </div>
            </div>

          </div>

          {/* Hero Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#d4af37] to-[#e2f952] rounded-3xl opacity-20 blur-2xl transform rotate-3 scale-95" />

            {/* Main Image Frame */}
            <div className="relative rounded-3xl overflow-hidden border border-[#d4af37]/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] bg-[#121318]">
              <img 
                src="/assets/hero.jpg" 
                alt="Mushei Streetwear Dakar Collection" 
                className="w-full h-[450px] sm:h-[520px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-80" />

              {/* Floating Badge on Image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0a0a0c]/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold text-sm font-['Outfit']">Mushei Street Dakar</h4>
                  <p className="text-xs text-[#d4af37]">Collection Édition Limitée 2026</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] text-xs font-bold">
                  En Stock
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
