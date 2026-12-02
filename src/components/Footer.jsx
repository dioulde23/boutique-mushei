import React from 'react';
import { Instagram, MapPin, MessageCircle, Heart } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-[#060608] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ffe58f] via-[#d4af37] to-[#806000] flex items-center justify-center font-black text-black text-xl">
                M
              </div>
              <span className="font-extrabold text-2xl tracking-wider text-white font-['Outfit']">
                MUSHEI<span className="text-[#d4af37]">.STREET</span>
              </span>
            </div>

            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              La référence du streetwear haut de gamme à Dakar. Créé par Moussa Diouf, 100% Made in Senegal.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a 
                href={STORE_INFO.instagram} 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#d4af37] text-gray-300 hover:text-black transition-all"
                title="Instagram Mushei"
              >
                <Instagram size={18} />
              </a>
              <a 
                href={STORE_INFO.tiktok} 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#d4af37] text-gray-300 hover:text-black transition-all"
                title="TikTok Mushei"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64c.29 0 .56.05.82.14V9.38a6.38 6.38 0 00-1-.08 6.34 6.34 0 106.34 6.34V8.77a8.16 8.16 0 004.95 1.66V6.98a4.85 4.85 0 01-1-.29z" />
                </svg>
              </a>
              <a 
                href={`https://wa.me/${STORE_INFO.formattedWhatsApp}`}
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-white transition-all"
                title="WhatsApp Direct"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-base font-['Outfit'] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#catalogue" className="hover:text-[#d4af37] transition-colors">Tous les Produits</a></li>
              <li><a href="#story" className="hover:text-[#d4af37] transition-colors">Le Créateur Moussa Diouf</a></li>
              <li><a href="#boutique" className="hover:text-[#d4af37] transition-colors">Boutique Yoff Dakar</a></li>
              <li><a href={`https://wa.me/${STORE_INFO.formattedWhatsApp}`} target="_blank" rel="noreferrer" className="text-[#25D366] hover:underline">Commander via WhatsApp</a></li>
            </ul>
          </div>

          {/* Boutique Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-base font-['Outfit'] uppercase tracking-wider">
              Boutique Physique
            </h4>
            <p className="text-sm text-gray-400 flex items-start gap-2">
              <MapPin size={18} className="text-[#d4af37] shrink-0 mt-0.5" />
              <span>{STORE_INFO.location}</span>
            </p>
            <p className="text-xs text-[#d4af37] font-semibold pt-2">
              Boutique ouverte du Lundi au Samedi (10h - 20h30)
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Mushei Street Dakar. Tous droits réservés.</p>
          <p className="flex items-center gap-1">
            Fait avec <Heart size={14} className="text-red-500 fill-current" /> à Dakar, Sénégal
          </p>
        </div>

      </div>
    </footer>
  );
}
