import React, { useState } from 'react';
import { VegetableProduct, CartItem } from '../types';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  Check, 
  Plus, 
  Minus, 
  Info, 
  Leaf,
  ShoppingBag,
  Award
} from 'lucide-react';

interface VegetableCardProps {
  product: VegetableProduct;
  lang: 'so' | 'en';
  onAddToCart: (product: VegetableProduct, optionIndex: number, quantity: number) => void;
  onOpenDetails: (product: VegetableProduct) => void;
  cartItem?: CartItem;
}

export const VegetableCard: React.FC<VegetableCardProps> = ({
  product,
  lang,
  onAddToCart,
  onOpenDetails,
  cartItem
}) => {
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const currentOption = product.packageOptions[selectedOptionIdx] || product.packageOptions[0];
  const unitPrice = product.pricePerKg * currentOption.multiplier * (1 - (currentOption.priceDiscount || 0));

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedOptionIdx, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      onClick={() => onOpenDetails(product)}
      className="group bg-white rounded-2xl border border-stone-200/90 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-900/5 transition-all duration-200 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Top Image & Badges */}
      <div className="relative aspect-4/3 w-full bg-stone-100 overflow-hidden">
        <img
          src={product.image}
          alt={lang === 'so' ? product.nameSo : product.nameEn}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Harvest Badge */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          <div className="inline-flex items-center gap-1 bg-emerald-900/90 backdrop-blur-md text-emerald-100 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>{product.harvestedAgo}</span>
          </div>

          {product.organicCertified && (
            <div className="inline-flex items-center gap-1 bg-teal-800/85 backdrop-blur-md text-teal-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
              <Leaf className="w-2.5 h-2.5 text-teal-300" />
              <span>{lang === 'so' ? '100% Dabiici' : 'Organic'}</span>
            </div>
          )}
        </div>

        {/* Freshness Score Pill */}
        <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md text-stone-800 text-xs font-bold px-2.5 py-1 rounded-xl shadow-xs border border-stone-200/80 flex items-center gap-1">
          <Award className="w-3.5 h-3.5 text-amber-500" />
          <span>{product.freshnessScore}%</span>
          <span className="text-[10px] font-normal text-stone-500">{lang === 'so' ? 'Tayo' : 'Score'}</span>
        </div>

        {/* Origin Farm Footer overlay */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2.5 text-white flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1 font-medium truncate">
            <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate">{product.farmOrigin.farmName}, {product.farmOrigin.location}</span>
          </div>
        </div>
      </div>

      {/* Product Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-stone-900 text-base leading-snug group-hover:text-emerald-700 transition">
              {lang === 'so' ? product.nameSo : product.nameEn}
            </h3>
          </div>

          <p className="text-xs text-stone-500 line-clamp-2 mt-1.5 leading-relaxed">
            {lang === 'so' ? product.descriptionSo : product.descriptionEn}
          </p>

          {/* Package / Weight Selection options */}
          <div className="mt-3" onClick={(e) => e.stopPropagation()}>
            <span className="text-[11px] font-medium text-stone-500 block mb-1">
              {lang === 'so' ? 'Xulo Qiyaasta / Xirmada:' : 'Select Size / Pack:'}
            </span>
            <div className="grid grid-cols-1 gap-1">
              {product.packageOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedOptionIdx(idx)}
                  className={`px-2 py-1 rounded-lg text-xs font-medium text-left flex items-center justify-between transition cursor-pointer ${
                    selectedOptionIdx === idx
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 font-semibold'
                      : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200/60'
                  }`}
                >
                  <span className="truncate">{lang === 'so' ? opt.labelSo : opt.labelEn}</span>
                  {opt.priceDiscount && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded shrink-0 ml-1">
                      -{Math.round(opt.priceDiscount * 100)}%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] text-stone-400 font-medium">
              {lang === 'so' ? 'Qiimaha Xirmada' : 'Selected Price'}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-stone-900 font-mono">
                ${unitPrice.toFixed(2)}
              </span>
              <span className="text-xs text-stone-500 font-normal">
                (${product.pricePerKg.toFixed(2)}/{product.unit})
              </span>
            </div>
          </div>

          {/* Action button */}
          <button
            id={`add-to-cart-${product.id}`}
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-95 cursor-pointer shadow-xs ${
              justAdded
                ? 'bg-teal-600 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>{lang === 'so' ? 'Waa Lagu Daray!' : 'Added!'}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{lang === 'so' ? 'Gali Gaariga' : 'Add to Cart'}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
