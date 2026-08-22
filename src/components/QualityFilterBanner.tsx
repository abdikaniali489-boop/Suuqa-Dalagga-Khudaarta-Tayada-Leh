import React from 'react';
import { 
  ProduceCategory, 
  QualityGrade 
} from '../types';
import { 
  Sparkles, 
  Leaf, 
  Clock, 
  Layers, 
  SlidersHorizontal,
  CalendarCheck,
  CheckCircle2,
  Tractor
} from 'lucide-react';

interface QualityFilterBannerProps {
  lang: 'so' | 'en';
  selectedCategory: ProduceCategory;
  setSelectedCategory: (cat: ProduceCategory) => void;
  selectedGrade: QualityGrade | 'all';
  setSelectedGrade: (grade: QualityGrade | 'all') => void;
  harvestFilter: 'all' | 'today' | 'yesterday';
  setHarvestFilter: (filter: 'all' | 'today' | 'yesterday') => void;
  selectedOrigin: string;
  setSelectedOrigin: (origin: string) => void;
  organicOnly: boolean;
  setOrganicOnly: (val: boolean) => void;
  totalProductsCount: number;
}

export const QualityFilterBanner: React.FC<QualityFilterBannerProps> = ({
  lang,
  selectedCategory,
  setSelectedCategory,
  selectedGrade,
  setSelectedGrade,
  harvestFilter,
  setHarvestFilter,
  selectedOrigin,
  setSelectedOrigin,
  organicOnly,
  setOrganicOnly,
  totalProductsCount
}) => {
  const categories: { id: ProduceCategory; nameSo: string; nameEn: string; icon: string }[] = [
    { id: 'dhamaan', nameSo: 'Dhammaan Dalagga', nameEn: 'All Produce', icon: '🥗' },
    { id: 'cagaaran', nameSo: 'Khudaar Cagaaran', nameEn: 'Leafy Greens', icon: '🥬' },
    { id: 'xididka', nameSo: 'Xididka & Digirta', nameEn: 'Root Veggies', icon: '🥕' },
    { id: 'mirooley', nameSo: 'Yaanyo & Basbaas', nameEn: 'Tomatoes & Peppers', icon: '🍅' },
    { id: 'miro_macaan', nameSo: 'Miro Cusub (Moos/Cambe)', nameEn: 'Fresh Fruits', icon: '🍌' },
    { id: 'xawaash_geedo', nameSo: 'Kabsar & Toon', nameEn: 'Herbs & Garlic', icon: '🌿' },
    { id: 'sanduuqyo', nameSo: 'Sanduuqa Todobaadka', nameEn: 'Weekly Crates', icon: '🧺' },
  ];

  const origins = [
    { id: 'all', nameSo: 'Dhammaan Beeraha', nameEn: 'All River Farms' },
    { id: 'Afgooye', nameSo: 'Beeraha Afgooye (Wabiga)', nameEn: 'Afgooye Valley' },
    { id: 'Balcad', nameSo: 'Beeraha Balcad', nameEn: 'Balcad Farms' },
    { id: 'Jowhar', nameSo: 'Beeraha Jowhar', nameEn: 'Jowhar Region' },
    { id: 'Janaale', nameSo: 'Beeraha Janaale & Shabeelle', nameEn: 'Janaale District' },
  ];

  return (
    <div className="bg-stone-50 border-b border-stone-200/80 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quality & Freshness Quick Filters */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs mb-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Title */}
            <div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <h2 className="text-sm sm:text-base font-bold text-stone-900">
                  {lang === 'so' ? 'Dooro Tayada & Taariikhda Goosashada Dalagga' : 'Filter by Quality Grade & Harvest Freshness'}
                </h2>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                {lang === 'so' 
                  ? 'Kala saar dalagga maanta la soo saaray, darajada tayada, iyo beerta uu ka yimid' 
                  : 'Select freshly picked crops harvested today, quality grade, and origin farm'}
              </p>
            </div>

            {/* Quality Grade Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                id="filter-harvest-today"
                onClick={() => setHarvestFilter(harvestFilter === 'today' ? 'all' : 'today')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  harvestFilter === 'today'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
                }`}
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>{lang === 'so' ? 'Maanta La Guray (Aroor Hore) ☀️' : 'Harvested Today (Sunrise) ☀️'}</span>
              </button>

              <button
                id="filter-organic-toggle"
                onClick={() => setOrganicOnly(!organicOnly)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  organicOnly
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>{lang === 'so' ? '100% Dabiici (Bilaa Kiimiko) 🌱' : '100% Bio/Organic 🌱'}</span>
              </button>

              <button
                id="filter-grade-all"
                onClick={() => {
                  setSelectedGrade('all');
                  setHarvestFilter('all');
                  setSelectedOrigin('all');
                  setOrganicOnly(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  selectedGrade === 'all' && harvestFilter === 'all' && selectedOrigin === 'all' && !organicOnly
                    ? 'bg-stone-800 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {lang === 'so' ? 'Dib u celi (Dhammaan)' : 'Reset All Filters'}
              </button>
            </div>

          </div>

          {/* Secondary Filter Row: Farm Origin & Quality Levels */}
          <div className="mt-3 pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-stone-500 font-medium flex items-center gap-1">
                <Tractor className="w-3.5 h-3.5 text-stone-400" />
                {lang === 'so' ? 'Beerta asal ahaan:' : 'Origin Farm:'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {origins.map((org) => (
                  <button
                    key={org.id}
                    onClick={() => setSelectedOrigin(org.id)}
                    className={`px-2.5 py-1 rounded-lg font-medium transition cursor-pointer ${
                      selectedOrigin === org.id
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {lang === 'so' ? org.nameSo : org.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-stone-500 font-medium">
              <span>{lang === 'so' ? `Waxaa la helay: ` : `Showing: `}</span>
              <span className="font-bold text-emerald-700">{totalProductsCount} {lang === 'so' ? 'khudaar & dalagyo' : 'fresh items'}</span>
            </div>
          </div>
        </div>

        {/* Category Carousel / Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                id={`category-tab-${cat.id}`}
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20 ring-2 ring-emerald-600/30'
                    : 'bg-white text-stone-700 hover:bg-stone-100/80 border border-stone-200/80'
                }`}
              >
                <span className="text-base">{cat.icon}</span>
                <span>{lang === 'so' ? cat.nameSo : cat.nameEn}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
