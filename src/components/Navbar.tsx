import React from 'react';
import { 
  Sprout, 
  ShoppingBag, 
  Search, 
  MapPin, 
  Clock, 
  Globe, 
  ShieldCheck,
  Sparkles,
  PhoneCall
} from 'lucide-react';

interface NavbarProps {
  lang: 'so' | 'en';
  setLang: (lang: 'so' | 'en') => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  onOpenFreshnessGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  cartCount,
  cartTotal,
  onOpenCart,
  searchQuery,
  setSearchQuery,
  selectedCity,
  setSelectedCity,
  onOpenFreshnessGuide
}) => {
  const cities = ['Muqdisho', 'Hargeysa', 'Garowe', 'Kismaayo', 'Baydhabo', 'Borama', 'Jigjiga'];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      {/* Top Banner: Harvest & Express Delivery Alert */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/30 text-emerald-200 text-xs px-2.5 py-0.5 rounded-full font-medium border border-emerald-400/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {lang === 'so' ? 'Dalagga Saaka Cusub' : 'Morning Harvest Live'}
            </span>
            <span className="hidden md:inline text-emerald-100 text-xs">
              {lang === 'so' 
                ? 'Khudaar toos looga keenay beeraha Afgooye, Balcad & Jowhar — 100% Tayo Damaanad leh'
                : 'Direct from Afgooye & Balcad river farms — 100% Quality Guaranteed'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button 
              onClick={onOpenFreshnessGuide}
              className="flex items-center gap-1.5 text-amber-200 hover:text-white transition-colors cursor-pointer font-medium"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'so' ? 'Hagaha Tayada & Cuntooyinka' : 'Freshness & Meal Advisor'}
            </button>
            <div className="flex items-center gap-1 text-emerald-200">
              <PhoneCall className="w-3 h-3" />
              <span>+252 61 999 8888</span>
            </div>
            <button
              onClick={() => setLang(lang === 'so' ? 'en' : 'so')}
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded text-white font-medium transition cursor-pointer"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === 'so' ? 'English' : 'Soomaali'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900 font-serif">
                  Beerta<span className="text-emerald-600">Khudaarta</span>
                </span>
                <span className="hidden sm:inline-block bg-emerald-100 text-emerald-800 text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded">
                  {lang === 'so' ? 'Cusub' : 'Fresh'}
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">
                {lang === 'so' ? 'Suuqa Dalagga & Khudaarta Tayada Leh' : 'Farm Direct Quality Produce'}
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-6 relative">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="search-produce-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'so' ? 'Raadi khudaar: Yaanyo, Basal, Baradho, Salaad, Moos...' : 'Search fresh vegetables, fruits, herbs, crates...'}
                className="w-full pl-10 pr-4 py-2.5 bg-stone-100/80 border border-stone-200 rounded-full text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 bg-stone-200 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Location & Cart actions */}
          <div className="flex items-center gap-3">
            {/* City Selector */}
            <div className="hidden sm:flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200/80 transition px-3 py-2 rounded-xl text-xs text-stone-700 font-medium border border-stone-200/60">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[10px] text-stone-500 uppercase tracking-wider">{lang === 'so' ? 'Magaalada' : 'Delivery City'}</span>
                <select 
                  aria-label="Delivery City Selector"
                  value={selectedCity} 
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent text-stone-800 font-semibold focus:outline-none cursor-pointer pr-1"
                >
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quality Badge */}
            <div className="hidden md:flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="font-medium">{lang === 'so' ? '100% Dabiici & Damaanad' : '100% Organic & Guarantee'}</span>
            </div>

            {/* Shopping Cart Button */}
            <button
              id="cart-toggle-button"
              onClick={onOpenCart}
              className="relative flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-400 text-stone-950 text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs border border-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col text-left leading-tight">
                <span className="text-[10px] text-emerald-100 uppercase">{lang === 'so' ? 'Gaarigaaga' : 'Cart Total'}</span>
                <span className="text-xs font-bold font-mono">${cartTotal.toFixed(2)}</span>
              </div>
            </button>
          </div>

        </div>

        {/* Mobile search bar */}
        <div className="mt-3 lg:hidden">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'so' ? 'Raadi khudaarta: Yaanyo, Basal, Baradho...' : 'Search produce...'}
              className="w-full pl-10 pr-4 py-2 bg-stone-100 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
