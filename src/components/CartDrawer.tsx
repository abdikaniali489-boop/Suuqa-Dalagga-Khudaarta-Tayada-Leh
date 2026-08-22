import React, { useState } from 'react';
import { CartItem, DeliverySlot } from '../types';
import { DELIVERY_SLOTS } from '../data/recipes';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  Truck,
  Heart
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onOpenCheckout: (selectedSlot: DeliverySlot, farmerTip: number) => void;
  lang: 'so' | 'en';
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenCheckout,
  lang
}) => {
  const [selectedSlot, setSelectedSlot] = useState<DeliverySlot>(DELIVERY_SLOTS[0]);
  const [farmerTip, setFarmerTip] = useState<number>(0.50);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => {
    const opt = item.product.packageOptions[item.selectedOptionIndex] || item.product.packageOptions[0];
    const itemPrice = item.product.pricePerKg * opt.multiplier * (1 - (opt.priceDiscount || 0));
    return sum + (itemPrice * item.quantity);
  }, 0);

  const deliveryFee = subtotal >= 15 ? 0 : 1.50;
  const total = subtotal + deliveryFee + farmerTip;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          id="cart-drawer-panel"
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50/70 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-base">
                  {lang === 'so' ? 'Gaariga Khudaarta' : 'Produce Basket'}
                </h3>
                <span className="text-xs text-stone-500">
                  {cartItems.length} {lang === 'so' ? 'nooc oo dalag ah' : 'items selected'}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 flex items-center justify-center text-stone-600 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-3">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-stone-800 text-base mb-1">
                  {lang === 'so' ? 'Gaarigaagu weli waa maran yahay' : 'Your cart is empty'}
                </h4>
                <p className="text-xs text-stone-500 max-w-xs mx-auto mb-5">
                  {lang === 'so' 
                    ? 'Dooro khudaar cusub oo saaka beeraha laga keenay si aad u hesho nafaqo iyo tayo sare.' 
                    : 'Choose fresh morning harvested vegetables and fruits directly from local farms.'}
                </p>
                <button
                  onClick={onClose}
                  className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-emerald-700 transition cursor-pointer"
                >
                  {lang === 'so' ? 'Baadh Khudaarta' : 'Browse Produce'}
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping progress bar */}
                <div className="bg-emerald-50 border border-emerald-200/80 p-3 rounded-2xl">
                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-900 mb-1.5">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-emerald-600" />
                      {subtotal >= 15 
                        ? (lang === 'so' ? '🎉 Hambalyo! Gaarsiintu waa bilaash' : '🎉 You unlocked Free Delivery!')
                        : (lang === 'so' ? `Ku dar $${(15 - subtotal).toFixed(2)} oo kale gaarsiin bilaash ah` : `Add $${(15 - subtotal).toFixed(2)} more for Free Delivery`)}
                    </span>
                  </div>
                  <div className="w-full bg-emerald-200/60 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-emerald-600 h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (subtotal / 15) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Items */}
                {cartItems.map((item, idx) => {
                  const opt = item.product.packageOptions[item.selectedOptionIndex] || item.product.packageOptions[0];
                  const itemPrice = item.product.pricePerKg * opt.multiplier * (1 - (opt.priceDiscount || 0));
                  const itemTotal = itemPrice * item.quantity;

                  return (
                    <div 
                      key={`${item.product.id}-${idx}`}
                      className="p-3 bg-stone-50 border border-stone-200/80 rounded-2xl flex items-center gap-3 relative"
                    >
                      <img 
                        src={item.product.image} 
                        alt={item.product.nameSo}
                        className="w-16 h-16 rounded-xl object-cover shrink-0" 
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-bold text-xs text-stone-900 truncate">
                            {lang === 'so' ? item.product.nameSo : item.product.nameEn}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(idx)}
                            className="text-stone-400 hover:text-red-500 p-1 cursor-pointer transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
                          {lang === 'so' ? opt.labelSo : opt.labelEn}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden shadow-2xs">
                            <button
                              onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                              className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 font-bold text-xs cursor-pointer"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-bold font-mono">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                              className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 font-bold text-xs cursor-pointer"
                            >
                              +
                            </button>
                          </div>

                          <span className="text-xs font-black text-stone-900 font-mono">
                            ${itemTotal.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Delivery Time Slot Selection */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5 mb-2">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {lang === 'so' ? 'Dooro Waqtiga Gaarsiinta Khudaarta:' : 'Choose Delivery Time Window:'}
                  </h4>
                  <div className="space-y-1.5">
                    {DELIVERY_SLOTS.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => setSelectedSlot(slot)}
                        className={`w-full p-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition cursor-pointer ${
                          selectedSlot.id === slot.id
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-400 font-bold'
                            : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border border-stone-200/60'
                        }`}
                      >
                        <div className="text-left">
                          <div>{lang === 'so' ? slot.timeRangeSo : slot.timeRangeEn}</div>
                        </div>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                          {lang === 'so' ? slot.tagSo : slot.tagEn}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tip to Local Farmers (Taageerada Beeraleyda Maxaliga) */}
                <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200/80">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-stone-800 flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      {lang === 'so' ? 'Taageero Beeraleyda Maxaliga:' : 'Support Local Farmers:'}
                    </span>
                    <span className="text-xs font-bold text-stone-700 font-mono">${farmerTip.toFixed(2)}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[0, 0.50, 1.00, 2.00].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setFarmerTip(amount)}
                        className={`py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          farmerTip === amount
                            ? 'bg-emerald-700 text-white shadow-xs'
                            : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {amount === 0 ? (lang === 'so' ? 'Maya' : 'None') : `$${amount.toFixed(2)}`}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Summary & Checkout Button */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-stone-200 bg-white">
              <div className="space-y-1.5 text-xs text-stone-600 mb-3">
                <div className="flex justify-between">
                  <span>{lang === 'so' ? 'Wadarta Khudaarta:' : 'Produce Subtotal:'}</span>
                  <span className="font-mono font-bold text-stone-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{lang === 'so' ? 'Kharashka Gaarsiinta:' : 'Delivery Fee:'}</span>
                  <span className="font-mono font-bold text-stone-900">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600 font-bold">{lang === 'so' ? 'Bilaash' : 'FREE'}</span>
                    ) : (
                      `$${deliveryFee.toFixed(2)}`
                    )}
                  </span>
                </div>
                {farmerTip > 0 && (
                  <div className="flex justify-between">
                    <span>{lang === 'so' ? 'Taageerada Beeraleyda:' : 'Farmer Support Tip:'}</span>
                    <span className="font-mono font-bold text-stone-900">${farmerTip.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-black text-stone-900 pt-2 border-t border-stone-200">
                  <span>{lang === 'so' ? 'Isu-geyn:' : 'Grand Total:'}</span>
                  <span className="font-mono text-emerald-800">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                id="proceed-to-checkout-button"
                onClick={() => onOpenCheckout(selectedSlot, farmerTip)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition cursor-pointer"
              >
                <span>{lang === 'so' ? 'Dhameystir Dalabka & Lacag-bixinta' : 'Proceed to Checkout'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 mt-2 text-[10px] text-stone-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{lang === 'so' ? 'Damaanad 100% Khudaar Cusub & Tayo Leh' : '100% Fresh Farm Quality Guarantee'}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
