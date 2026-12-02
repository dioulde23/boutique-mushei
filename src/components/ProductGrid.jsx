import React, { useState } from 'react';
import { ShoppingBag, Eye, MessageCircle, Sparkles, Filter } from 'lucide-react';
import { PRODUCTS, CATEGORIES, STORE_INFO } from '../data/products';

export default function ProductGrid({ currency, onQuickView, onAddToCart, searchQuery }) {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  // Filter products based on Category and Search Query
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'Tous' || product.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatPrice = (product) => {
    if (currency === 'FCFA') {
      return `${product.priceFCFA.toLocaleString('fr-FR')} FCFA`;
    }
    return `${product.priceEUR} €`;
  };

  return (
    <section id="catalogue" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-bold uppercase tracking-wider">
            <Sparkles size={14} />
            <span>Catalogue Officiel</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Les Pièces <span className="text-gold">Mushei Street</span>
          </h2>
          <p className="text-gray-400 text-base">
            Sélectionnez vos modèles préférés et commandez directement sur le site ou via WhatsApp avec notre boutique à Dakar.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider font-['Outfit'] uppercase transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#ffe58f] via-[#d4af37] to-[#aa820a] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105'
                  : 'bg-[#121318] text-gray-300 border border-white/10 hover:border-[#d4af37] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#121318] rounded-3xl border border-white/10">
            <p className="text-gray-400 text-lg">Aucun produit ne correspond à votre recherche.</p>
            <button 
              onClick={() => setSelectedCategory('Tous')} 
              className="mt-4 btn-outline text-xs"
            >
              Voir tous les produits
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                className="group relative bg-[#121318] rounded-3xl border border-white/10 overflow-hidden hover:border-[#d4af37]/50 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] transition-all duration-500 flex flex-col"
              >
                
                {/* Image & Badges Container */}
                <div className="relative aspect-square overflow-hidden bg-[#0c0d10] cursor-pointer" onClick={() => onQuickView(product)}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121318] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                  {/* Badge */}
                  {product.badge && (
                    <span className="absolute top-4 left-4 badge-tag">
                      {product.badge}
                    </span>
                  )}

                  {/* Quick Action Buttons Hover */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs">
                    <button
                      onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
                      className="p-3 rounded-full bg-white/10 hover:bg-[#d4af37] text-white hover:text-black border border-white/20 transition-all backdrop-blur-md"
                      title="Aperçu rapide"
                    >
                      <Eye size={20} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                      className="p-3 rounded-full bg-[#d4af37] hover:bg-white text-black font-bold transition-all shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                      title="Ajouter au panier"
                    >
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-gray-400 font-semibold mb-1">
                      <span className="uppercase text-[#d4af37]">{product.category}</span>
                      <span>Dakar Original</span>
                    </div>

                    <h3 
                      onClick={() => onQuickView(product)}
                      className="text-xl font-bold text-white font-['Outfit'] group-hover:text-[#d4af37] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    <p className="text-gray-400 text-xs line-clamp-2 mt-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Price and Actions */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-extrabold text-white font-['Outfit']">
                        {formatPrice(product)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onAddToCart(product)}
                        className="px-4 py-2.5 rounded-full bg-[#d4af37]/20 hover:bg-[#d4af37] text-[#d4af37] hover:text-black font-bold text-xs border border-[#d4af37]/40 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingBag size={15} />
                        <span>Panier</span>
                      </button>

                      <a
                        href={`https://wa.me/${STORE_INFO.formattedWhatsApp}?text=Bonjour,%20je%20souhaite%20commander%20le%20produit%20${encodeURIComponent(product.name)}%20(${formatPrice(product)})`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/40 transition-all"
                        title="Commander directement par WhatsApp"
                      >
                        <MessageCircle size={17} />
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
