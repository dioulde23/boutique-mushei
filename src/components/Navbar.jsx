import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, MapPin, Instagram, Menu, X, Globe, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export default function Navbar({ cartCount, onOpenCart, currency, setCurrency, searchQuery, setSearchQuery }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0c]/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-gradient-to-b from-black/80 to-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group text-decoration-none">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ffe58f] via-[#d4af37] to-[#806000] flex items-center justify-center font-black text-black text-xl shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:scale-105 transition-transform">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-wider text-white font-['Outfit'] group-hover:text-[#d4af37] transition-colors">
              MUSHEI<span className="text-[#d4af37]">.STREET</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase font-semibold">
              Dakar • Senegal
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-['Outfit'] font-semibold text-sm">
          <a href="#catalogue" className="text-gray-300 hover:text-[#d4af37] transition-colors">Collections</a>
          <a href="#story" className="text-gray-300 hover:text-[#d4af37] transition-colors">Le Créateur</a>
          <a href="#boutique" className="text-gray-300 hover:text-[#d4af37] transition-colors flex items-center gap-1.5">
            <MapPin size={15} className="text-[#d4af37]" />
            Boutique Yoff
          </a>
          <a href={`https://wa.me/${STORE_INFO.formattedWhatsApp}`} target="_blank" rel="noreferrer" className="text-[#25D366] hover:underline flex items-center gap-1.5">
            <MessageCircle size={15} />
            Commander via WA
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          
          {/* Currency Toggle */}
          <button 
            onClick={() => setCurrency(currency === 'FCFA' ? 'EUR' : 'FCFA')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#d4af37] text-xs font-bold text-gray-300 hover:text-white transition-all"
            title="Changer la devise"
          >
            <Globe size={13} className="text-[#d4af37]" />
            <span>{currency}</span>
          </button>

          {/* Search Toggle */}
          <div className="relative">
            {searchOpen ? (
              <div className="flex items-center bg-[#181920] border border-[#d4af37] rounded-full px-3 py-1 animate-fadeIn">
                <Search size={14} className="text-gray-400 mr-2" />
                <input 
                  type="text"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs text-white outline-none w-28 sm:w-40"
                  autoFocus
                />
                <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="text-gray-400 hover:text-white ml-1">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all"
                aria-label="Recherche"
              >
                <Search size={18} />
              </button>
            )}
          </div>

          {/* Cart Icon */}
          <button 
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#aa820a] text-black font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:scale-105 transition-all cursor-pointer"
            aria-label="Panier"
          >
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0a0a0c] animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-white/5 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#121318] border-b border-white/10 px-6 py-6 mt-3 space-y-4 animate-slideDown">
          <a 
            href="#catalogue" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-bold text-white hover:text-[#d4af37]"
          >
            Collections
          </a>
          <a 
            href="#story" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-bold text-white hover:text-[#d4af37]"
          >
            Le Créateur (Moussa Diouf)
          </a>
          <a 
            href="#boutique" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-bold text-white hover:text-[#d4af37]"
          >
            Boutique Rond-Point Yoff
          </a>
          <a 
            href={`https://wa.me/${STORE_INFO.formattedWhatsApp}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-[#25D366] font-bold text-lg pt-2 border-t border-white/10"
          >
            <MessageCircle size={20} />
            Commander directement sur WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
