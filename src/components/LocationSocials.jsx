import React from 'react';
import { MapPin, Instagram, Phone, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export default function LocationSocials() {
  return (
    <section id="boutique" className="py-20 relative bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Boutique Location Info Card */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-[#121318] border border-white/10 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-bold uppercase tracking-wider mb-4">
                <MapPin size={14} />
                <span>Boutique Physique</span>
              </div>

              <h3 className="text-3xl font-extrabold text-white font-['Outfit']">
                Rendez-nous visite à Dakar
              </h3>

              <p className="text-gray-300 text-sm mt-3 leading-relaxed">
                Venez essayer nos collections et découvrir les nouvelles pièces exclusives directement dans notre showroom à Yoff.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#d4af37]/15 text-[#d4af37] shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm font-['Outfit']">Adresse</h4>
                  <p className="text-gray-300 text-xs mt-0.5">{STORE_INFO.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#25D366]/15 text-[#25D366] shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm font-['Outfit']">Contact & WhatsApp</h4>
                  <p className="text-gray-300 text-xs mt-0.5">{STORE_INFO.phoneWhatsApp}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-white/10 text-gray-300 shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm font-['Outfit']">Horaires d'ouverture</h4>
                  <p className="text-gray-300 text-xs mt-0.5">Lundi — Samedi : 10h00 - 20h30</p>
                </div>
              </div>

            </div>

            <div className="pt-4">
              <a 
                href={`https://wa.me/${STORE_INFO.formattedWhatsApp}`}
                target="_blank"
                rel="noreferrer"
                className="w-full btn-whatsapp"
              >
                <MessageCircle size={18} />
                <span>Nous contacter sur WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Social Media & Digital Hub Card */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#181920] to-[#101116] border border-[#d4af37]/30 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-bold uppercase tracking-wider mb-4">
                <Instagram size={14} />
                <span>Communauté Officielles</span>
              </div>

              <h3 className="text-3xl font-extrabold text-white font-['Outfit']">
                Suivez <span className="text-gold">Mushei Street</span>
              </h3>

              <p className="text-gray-300 text-sm mt-3 leading-relaxed">
                Rejoignez des dizaines de milliers d'abonnés sur nos comptes officiels pour ne rater aucun drop de collection !
              </p>
            </div>

            {/* Social Buttons */}
            <div className="space-y-4">
              
              {/* Instagram Box */}
              <a 
                href={STORE_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="group p-5 rounded-2xl bg-gradient-to-r from-purple-900/40 via-pink-900/40 to-red-900/40 border border-pink-500/30 flex items-center justify-between hover:scale-[1.02] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white font-bold">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base font-['Outfit'] group-hover:text-pink-400 transition-colors">
                      Instagram Officiel
                    </h4>
                    <p className="text-xs text-gray-300">{STORE_INFO.instagramHandle}</p>
                  </div>
                </div>
                <ExternalLink size={18} className="text-gray-400 group-hover:text-white" />
              </a>

              {/* TikTok Box */}
              <a 
                href={STORE_INFO.tiktok}
                target="_blank"
                rel="noreferrer"
                className="group p-5 rounded-2xl bg-gradient-to-r from-gray-900 via-black to-gray-900 border border-cyan-500/30 flex items-center justify-between hover:scale-[1.02] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-black border border-cyan-500 text-cyan-400 font-bold">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64c.29 0 .56.05.82.14V9.38a6.38 6.38 0 00-1-.08 6.34 6.34 0 106.34 6.34V8.77a8.16 8.16 0 004.95 1.66V6.98a4.85 4.85 0 01-1-.29z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base font-['Outfit'] group-hover:text-cyan-400 transition-colors">
                      TikTok Officiel
                    </h4>
                    <p className="text-xs text-gray-300">{STORE_INFO.tiktokHandle}</p>
                  </div>
                </div>
                <ExternalLink size={18} className="text-gray-400 group-hover:text-white" />
              </a>

            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-center">
              <p className="text-xs text-gray-400">
                #MusheiStreet • #DakarStreetwear • #MadeInSenegal
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
