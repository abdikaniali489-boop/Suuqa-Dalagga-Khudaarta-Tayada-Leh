import React, { useState } from 'react';
import { VegetableProduct } from '../types';
import { 
  X, 
  Leaf, 
  MapPin, 
  Clock, 
  Award, 
  ShieldCheck, 
  Sparkles, 
  ShoppingBag, 
  Heart,
  CheckCircle2,
  Info,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface ProductDetailModalProps {
  product: VegetableProduct | null;
  lang: 'so' | 'en';
  onClose: () => void;
  onAddToCart: (product: VegetableProduct, optionIndex: number, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const currentOption = product.packageOptions[selectedOptionIdx] || product.packageOptions[0];
  const unitPrice = product.pricePerKg * currentOption.multiplier * (1 - (currentOption.priceDiscount || 0));
  const totalPrice = unitPrice * qty;

  const handleAdd = () => {
    onAddToCart(product, selectedOptionIdx, qty);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        id="product-detail-dialog"
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-stone-600 hover:text-stone-950 hover:bg-white shadow-md cursor-pointer transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Big Image & Farm Snapshot */}
          <div className="relative bg-stone-100 min-h-[260px] md:min-h-full">
            <img
              src={product.image}
              alt={lang === 'so' ? product.nameSo : product.nameEn}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{product.farmOrigin.farmName} ({product.farmOrigin.location})</span>
              </div>
              <div className="text-xs text-stone-200">
                {lang === 'so' ? 'Beeraleyda:' : 'Farmer:'} <span className="font-bold text-white">{product.farmOrigin.farmerName}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="bg-emerald-500/30 backdrop-blur-md border border-emerald-400/30 text-emerald-100 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  {product.harvestedAgo}
                </span>
                {product.organicCertified && (
                  <span className="bg-teal-500/30 backdrop-blur-md border border-teal-400/30 text-teal-100 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                    100% Dabiici
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Detailed Quality Breakdown */}
          <div className="p-5 sm:p-6 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              {/* Freshness Score Banner */}
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  {product.freshnessScore}% {lang === 'so' ? 'Tayada & Cusubnimada' : 'Freshness Index'}
                </span>
                <span className="text-xs text-stone-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {product.harvestDate}
                </span>
              </div>

              <h2 className="text-xl font-bold text-stone-900 leading-snug font-serif">
                {lang === 'so' ? product.nameSo : product.nameEn}
              </h2>

              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                {lang === 'so' ? product.descriptionSo : product.descriptionEn}
              </p>

              {/* Nutritional highlights */}
              <div className="mt-4 bg-stone-50 p-3 rounded-2xl border border-stone-200/80">
                <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  {lang === 'so' ? 'Faa\'iidooyinka Caafimaadka & Nafaqada:' : 'Health & Nutrition:'}
                </h4>
                <ul className="text-xs text-stone-600 space-y-1">
                  {(lang === 'so' ? product.nutritionalBenefitsSo : product.nutritionalBenefitsEn).map((ben, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Storage Tip */}
              <div className="mt-3 bg-amber-50/60 p-3 rounded-2xl border border-amber-200/60 text-xs text-amber-900 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">{lang === 'so' ? 'Talo Keydin:' : 'Storage Tip:'} </span>
                  <span>{lang === 'so' ? product.storageTipSo : product.storageTipEn}</span>
                </div>
              </div>

              {/* Package selector */}
              <div className="mt-4">
                <label className="text-xs font-bold text-stone-800 block mb-1.5">
                  {lang === 'so' ? 'Dooro Nooca Xirmada:' : 'Choose Package Size:'}
                </label>
                <div className="space-y-1.5">
                  {product.packageOptions.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedOptionIdx(idx)}
                      className={`w-full p-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition cursor-pointer ${
                        selectedOptionIdx === idx
                          ? 'bg-emerald-600 text-white font-bold shadow-xs'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80'
                      }`}
                    >
                      <span>{lang === 'so' ? opt.labelSo : opt.labelEn}</span>
                      <span className="font-mono">
                        ${(product.pricePerKg * opt.multiplier * (1 - (opt.priceDiscount || 0))).toFixed(2)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Add to Cart Footer */}
            <div className="mt-6 pt-4 border-t border-stone-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-stone-500 font-medium">{lang === 'so' ? 'Tirada:' : 'Qty:'}</span>
                  <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-stone-50">
                    <button 
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-2.5 py-1 hover:bg-stone-200 text-stone-700 font-bold transition cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 font-bold text-xs font-mono">{qty}</span>
                    <button 
                      onClick={() => setQty(qty + 1)}
                      className="px-2.5 py-1 hover:bg-stone-200 text-stone-700 font-bold transition cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-stone-500 block">{lang === 'so' ? 'Wadarta' : 'Total'}</span>
                  <span className="text-xl font-black text-emerald-800 font-mono">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button
                id="modal-add-to-cart-button"
                onClick={handleAdd}
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {added
                    ? (lang === 'so' ? 'Waa lagu daray gaariga!' : 'Added to Cart!')
                    : (lang === 'so' ? `Ku dar Gaariga ($${totalPrice.toFixed(2)})` : `Add to Cart ($${totalPrice.toFixed(2)})`)}
                </span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
