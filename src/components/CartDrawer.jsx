import React from 'react';
import { X, Trash2, ShoppingBag, MessageCircle, ArrowRight, Truck } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, currency }) {
  if (!isOpen) return null;

  const totalFCFA = cartItems.reduce((acc, item) => acc + item.priceFCFA * item.quantity, 0);
  const totalEUR = cartItems.reduce((acc, item) => acc + item.priceEUR * item.quantity, 0);

  const formattedTotal = currency === 'FCFA'
    ? `${totalFCFA.toLocaleString('fr-FR')} FCFA`
    : `${totalEUR} €`;

  const generateWhatsAppOrder = () => {
    if (cartItems.length === 0) return '#';
    
    let text = `Bonjour Mushei Street Dakar! 👋%0AJe souhaite valider ma commande:%0A%0A`;
    cartItems.forEach((item, idx) => {
      const price = currency === 'FCFA' ? `${(item.priceFCFA * item.quantity).toLocaleString('fr-FR')} FCFA` : `${item.priceEUR * item.quantity} €`;
      text += `${idx + 1}. *${encodeURIComponent(item.name)}*%0A   - Taille: ${item.size || 'Standard'} | Qté: ${item.quantity}%0A   - Prix: ${price}%0A%0A`;
    });

    text += `*Total de la commande: ${formattedTotal}*%0A%0AMerçi de me recontacter pour finaliser l'adresse de livraison à Dakar!`;
    return `https://wa.me/${STORE_INFO.formattedWhatsApp}?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        
        <div className="w-screen max-w-md bg-[#121318] border-l border-white/10 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0a0a0c]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-[#d4af37]/20 text-[#d4af37]">
                <ShoppingBag size={20} />
              </div>
              <h2 className="text-xl font-bold text-white font-['Outfit']">
                Votre Panier Mushei ({cartItems.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-gray-400">
                  <ShoppingBag size={32} />
                </div>
                <p className="text-gray-400 text-sm">Votre panier est actuellement vide.</p>
                <button onClick={onClose} className="btn-outline text-xs">
                  Explorer la collection
                </button>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div 
                  key={`${item.id}-${item.size}-${index}`}
                  className="p-4 rounded-2xl bg-[#181920] border border-white/10 flex gap-4 items-center"
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-16 h-16 object-cover rounded-xl bg-black"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white font-['Outfit'] truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#d4af37] font-semibold">
                      Taille: {item.size || 'Standard'} {item.color ? `• ${item.color}` : ''}
                    </p>
                    <p className="text-xs font-bold text-white mt-1">
                      {currency === 'FCFA' ? `${(item.priceFCFA * item.quantity).toLocaleString('fr-FR')} FCFA` : `${item.priceEUR * item.quantity} €`}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end gap-2">
                    <button 
                      onClick={() => onRemoveItem(item.id, item.size)}
                      className="text-gray-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>

                    <div className="flex items-center bg-black border border-white/10 rounded-lg">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.size, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs text-white hover:bg-white/10"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-[#d4af37]">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.size, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs text-white hover:bg-white/10"
                      >
                        +
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

          {/* Footer Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-[#0a0a0c] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Sous-total :</span>
                <span className="text-2xl font-extrabold text-gold font-['Outfit']">
                  {formattedTotal}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400 bg-white/5 p-3 rounded-xl">
                <Truck size={16} className="text-[#25D366] shrink-0" />
                <span>Livraison disponible partout à Dakar et expédition internationale.</span>
              </div>

              <a
                href={generateWhatsAppOrder()}
                target="_blank"
                rel="noreferrer"
                className="w-full btn-whatsapp text-center"
              >
                <MessageCircle size={19} />
                <span>Commander sur WhatsApp ({formattedTotal})</span>
              </a>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
