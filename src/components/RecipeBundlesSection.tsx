import React, { useState } from 'react';
import { RecipeBundle, VegetableProduct } from '../types';
import { RECIPE_BUNDLES } from '../data/recipes';
import { 
  UtensilsCrossed, 
  Sparkles, 
  Plus, 
  Check, 
  Clock, 
  Users, 
  ArrowRight,
  ShoppingBag
} from 'lucide-react';

interface RecipeBundlesSectionProps {
  products: VegetableProduct[];
  lang: 'so' | 'en';
  onAddRecipeBundle: (bundle: RecipeBundle) => void;
}

export const RecipeBundlesSection: React.FC<RecipeBundlesSectionProps> = ({
  products,
  lang,
  onAddRecipeBundle
}) => {
  const [addedBundleId, setAddedBundleId] = useState<string | null>(null);

  const handleAdd = (bundle: RecipeBundle) => {
    onAddRecipeBundle(bundle);
    setAddedBundleId(bundle.id);
    setTimeout(() => setAddedBundleId(null), 1500);
  };

  return (
    <section className="py-8 bg-gradient-to-b from-stone-50 to-emerald-50/40 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-full mb-2">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>{lang === 'so' ? 'Diyaariyaha Cuntooyinka Qoyska' : 'Smart Meal Veggie Kits'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-serif tracking-tight">
              {lang === 'so' ? 'Xirmooyinka Khudaarta ee Cuntooyinka Caanka Ah' : 'Recipe Produce Bundles: Ready in 1-Click'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-xl">
              {lang === 'so'
                ? 'Dooro cuntooyinka aad rabto inaad karsato (Suqaar, Saladh, ama Maraq), waxaanan kuugu soo xulaynaa dhammaan khudaartii ku habboonayd adigoo 1-guji ku wada iibsanaya.'
                : 'Select your desired dish and get all freshly paired ingredients bundled with one click at special discounted rates.'}
            </p>
          </div>
        </div>

        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {RECIPE_BUNDLES.map((bundle) => {
            const isAdded = addedBundleId === bundle.id;

            return (
              <div
                key={bundle.id}
                id={`bundle-card-${bundle.id}`}
                className="bg-white rounded-2xl border border-stone-200/90 hover:border-emerald-500/40 hover:shadow-md transition duration-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="relative aspect-16/9 w-full bg-stone-100 overflow-hidden">
                    <img
                      src={bundle.image}
                      alt={lang === 'so' ? bundle.titleSo : bundle.titleEn}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-amber-500 text-stone-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-xs">
                      -{bundle.discountPercentage}% {lang === 'so' ? 'Dhimis' : 'OFF'}
                    </div>

                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2 text-[11px] text-white">
                      <span className="bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {bundle.servings} {lang === 'so' ? 'Qof' : 'Servings'}
                      </span>
                      <span className="bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {bundle.prepTime}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4">
                    <h3 className="font-bold text-stone-900 text-base">
                      {lang === 'so' ? bundle.titleSo : bundle.titleEn}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                      {lang === 'so' ? bundle.descriptionSo : bundle.descriptionEn}
                    </p>

                    {/* Included Items list */}
                    <div className="mt-3 pt-3 border-t border-stone-100">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 block mb-1.5">
                        {lang === 'so' ? 'Khudaarta ku dhex jirta:' : 'Included Vegetables:'}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {bundle.includedProductIds.map((item, idx) => {
                          const prod = products.find(p => p.id === item.productId);
                          if (!prod) return null;
                          return (
                            <span 
                              key={idx}
                              className="inline-flex items-center text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-medium"
                            >
                              {lang === 'so' ? prod.nameSo.split(' ')[0] : prod.nameEn.split(' ')[0]} ({item.quantity}kg)
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Price & Add Button */}
                <div className="p-4 pt-0">
                  <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                    <div>
                      <span className="text-[10px] text-stone-400 block">{lang === 'so' ? 'Qiimaha Xirmada' : 'Bundle Price'}</span>
                      <span className="text-lg font-black text-emerald-800 font-mono">
                        ${bundle.estimatedPrice.toFixed(2)}
                      </span>
                    </div>

                    <button
                      id={`add-bundle-${bundle.id}`}
                      onClick={() => handleAdd(bundle)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 ${
                        isAdded
                          ? 'bg-teal-600 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{lang === 'so' ? 'Waa lagu daray!' : 'Bundle Added!'}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{lang === 'so' ? 'Ku dar Dhammaan' : 'Add All to Basket'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
