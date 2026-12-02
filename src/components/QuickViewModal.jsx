import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, Check, ShieldCheck, Truck } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export default function QuickViewModal({ product, onClose, onAddToCart, currency }) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : 'Standard');
  const [selectedColor, setSelectedColor] = useState(product.colors ? product.colors[0] : null);
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const priceText = currency === 'FCFA' 
    ? `${(product.priceFCFA * quantity).toLocaleString('fr-FR')} FCFA`
    : `${product.priceEUR * quantity} €`;

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor?.name, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const generateWhatsAppLink = () => {
    const colorText = selectedColor ? ` - Couleur: ${selectedColor.name}` : '';
    const message = `Bonjour Mushei Street Dakar! 👋%0AJe souhaite commander:%0A- *${encodeURIComponent(product.name)}*%0A- Taille: *${selectedSize}*${encodeURIComponent(colorText)}%0A- Quantité: *${quantity}*%0A- Total: *${priceText}*%0A%0AMerci de me confirmer la disponibilité et la livraison à Dakar!`;
    return `https://wa.me/${STORE_INFO.formattedWhatsApp}?text=${message}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#121318] border border-white/10 rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-black transition-all"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Visual Container */}
          <div className="relative bg-[#0a0a0c] flex items-center justify-center p-6 min-h-[350px]">
            <img 
              src={product.image} 
              alt={product.name}
              className="max-h-[400px] w-auto object-contain rounded-2xl drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 badge-tag">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details & Selectors */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#d4af37]">
                {product.category} • Mushei Street Dakar
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] mt-1">
                {product.name}
              </h2>
              <p className="text-3xl font-extrabold text-gold font-['Outfit'] mt-3">
                {priceText}
              </p>
              <p className="text-gray-300 text-sm mt-4 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Selectors */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              
              {/* Taille */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Sélectionner la Taille
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          selectedSize === size
                            ? 'bg-[#d4af37] text-black border border-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.4)]'
                            : 'bg-white/5 text-gray-300 border border-white/10 hover:border-white/30'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Couleur */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Couleur : <span className="text-white">{selectedColor?.name}</span>
                  </label>
                  <div className="flex gap-3">
                    {product.colors.map(color => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                          selectedColor?.name === color.name ? 'border-[#d4af37] scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {selectedColor?.name === color.name && (
                          <Check size={14} className={color.hex === '#ffffff' ? 'text-black' : 'text-white'} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantité */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Quantité
                </label>
                <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-xl p-1">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded-lg"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-white font-['Outfit']">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded-lg"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <button
                onClick={handleAddToCart}
                className="w-full btn-primary"
              >
                {addedSuccess ? (
                  <>
                    <Check size={18} />
                    <span>Ajouté au Panier !</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    <span>Ajouter au Panier ({priceText})</span>
                  </>
                )}
              </button>

              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full btn-whatsapp"
              >
                <MessageCircle size={18} />
                <span>Commander sur WhatsApp Direct</span>
              </a>
            </div>

            {/* Reassurance */}
            <div className="flex items-center justify-between text-xs text-gray-400 pt-2">
              <span className="flex items-center gap-1">
                <Truck size={14} className="text-[#d4af37]" />
                Livraison rapide Dakar
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} className="text-[#25D366]" />
                Paiement à la livraison
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
