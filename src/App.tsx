import React, { useState, useMemo } from 'react';
import { 
  VegetableProduct, 
  ProduceCategory, 
  QualityGrade, 
  CartItem, 
  RecipeBundle, 
  DeliverySlot 
} from './types';
import { VEGETABLE_PRODUCTS } from './data/vegetables';
import { DELIVERY_SLOTS, RECIPE_BUNDLES } from './data/recipes';

// Components
import { Navbar } from './components/Navbar';
import { QualityFilterBanner } from './components/QualityFilterBanner';
import { VegetableCard } from './components/VegetableCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { RecipeBundlesSection } from './components/RecipeBundlesSection';
import { QualityGuaranteeSection } from './components/QualityGuaranteeSection';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { FreshnessAdvisorModal } from './components/FreshnessAdvisorModal';

import { 
  Sprout, 
  Sparkles, 
  Truck, 
  Clock, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  Heart, 
  Search,
  CheckCircle2,
  CalendarCheck,
  Award,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'so' | 'en'>('so');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProduceCategory>('dhamaan');
  const [selectedGrade, setSelectedGrade] = useState<QualityGrade | 'all'>('all');
  const [harvestFilter, setHarvestFilter] = useState<'all' | 'today' | 'yesterday'>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('all');
  const [organicOnly, setOrganicOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('Muqdisho');

  // Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<VegetableProduct | null>(null);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);
  const [checkoutSlot, setCheckoutSlot] = useState<DeliverySlot>(DELIVERY_SLOTS[0]);
  const [checkoutFarmerTip, setCheckoutFarmerTip] = useState<number>(0.50);

  // Cart Calculations
  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const opt = item.product.packageOptions[item.selectedOptionIndex] || item.product.packageOptions[0];
      const itemPrice = item.product.pricePerKg * opt.multiplier * (1 - (opt.priceDiscount || 0));
      return sum + (itemPrice * item.quantity);
    }, 0);
  }, [cartItems]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // Cart Handlers
  const handleAddToCart = (product: VegetableProduct, optionIndex: number = 0, quantity: number = 1) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.selectedOptionIndex === optionIndex
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedOptionIndex: optionIndex, quantity }];
      }
    });
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
    } else {
      setCartItems(prev => {
        const updated = [...prev];
        updated[index].quantity = newQty;
        return updated;
      });
    }
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddRecipeBundle = (bundle: RecipeBundle) => {
    bundle.includedProductIds.forEach(item => {
      const prod = VEGETABLE_PRODUCTS.find(p => p.id === item.productId);
      if (prod) {
        handleAddToCart(prod, 0, Math.ceil(item.quantity));
      }
    });
    setIsCartOpen(true);
  };

  const handleOpenCheckout = (selectedSlot: DeliverySlot, farmerTip: number) => {
    setCheckoutSlot(selectedSlot);
    setCheckoutFarmerTip(farmerTip);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (orderData: any) => {
    setCompletedOrder(orderData);
    setIsCheckoutOpen(false);
    setCartItems([]);
  };

  // Filter products logic
  const filteredProducts = useMemo(() => {
    return VEGETABLE_PRODUCTS.filter(prod => {
      // Category filter
      if (selectedCategory !== 'dhamaan' && prod.category !== selectedCategory) {
        return false;
      }

      // Quality grade filter
      if (selectedGrade !== 'all' && prod.qualityGrade !== selectedGrade) {
        return false;
      }

      // Harvest filter
      if (harvestFilter === 'today' && !prod.harvestDate.toLowerCase().includes('maanta') && !prod.harvestedAgo.toLowerCase().includes('saaka')) {
        return false;
      }
      if (harvestFilter === 'yesterday' && !prod.harvestDate.toLowerCase().includes('shalay') && !prod.harvestedAgo.toLowerCase().includes('shalay')) {
        return false;
      }

      // Origin filter
      if (selectedOrigin !== 'all' && !prod.farmOrigin.location.toLowerCase().includes(selectedOrigin.toLowerCase()) && !prod.farmOrigin.farmName.toLowerCase().includes(selectedOrigin.toLowerCase())) {
        return false;
      }

      // Organic filter
      if (organicOnly && !prod.organicCertified) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchNameSo = prod.nameSo.toLowerCase().includes(q);
        const matchNameEn = prod.nameEn.toLowerCase().includes(q);
        const matchDesc = prod.descriptionSo.toLowerCase().includes(q) || prod.descriptionEn.toLowerCase().includes(q);
        const matchOrigin = prod.farmOrigin.location.toLowerCase().includes(q) || prod.farmOrigin.farmName.toLowerCase().includes(q);
        if (!matchNameSo && !matchNameEn && !matchDesc && !matchOrigin) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedGrade, harvestFilter, selectedOrigin, organicOnly, searchQuery]);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans selection:bg-emerald-200">
      
      {/* Top Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        onOpenFreshnessGuide={() => setIsAdvisorOpen(true)}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-900 via-emerald-800 to-stone-900 text-white relative overflow-hidden py-10 sm:py-14">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.15),transparent_60%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold px-3 py-1 rounded-full">
                <CalendarCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'so' ? 'Dalagga Saaka La Soo Jaray (05:00 AM - 06:30 AM)' : 'Harvested Fresh at 5:00 AM Today'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight leading-tight">
                {lang === 'so' ? (
                  <>
                    Khudaar Saafi ah oo <span className="text-emerald-400">Dooxada Wabiga</span> toos looga keenay jikadaada
                  </>
                ) : (
                  <>
                    Farm-Fresh <span className="text-emerald-400">River Valley Produce</span> Delivered Direct to Your Door
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/90 max-w-xl leading-relaxed">
                {lang === 'so'
                  ? 'Iibso khudaar iyo miro tayo sare leh oo saaka laga keenay beeraha Afgooye, Balcad iyo Jowhar. Dooro tayada aad jeceshahay adigoo helaya damaanad 100% cusub.'
                  : 'Order premium harvested vegetables & seasonal fruits straight from local river farms. Choose by harvest freshness, quality grade, and origin with same-day express delivery.'}
              </p>

              {/* Quick Feature Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="text-xs font-medium">{lang === 'so' ? 'Gaarsiin 2 Saac' : '2-Hour Delivery'}</span>
                </div>

                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10">
                  <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span className="text-xs font-medium">{lang === 'so' ? 'Damaanad Tayo 100%' : '100% Quality Seal'}</span>
                </div>

                <div className="col-span-2 sm:col-span-1 flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10">
                  <Sprout className="w-4 h-4 text-teal-300 shrink-0" />
                  <span className="text-xs font-medium">{lang === 'so' ? 'Bilaa Kiimiko' : '100% Organic'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  id="hero-explore-today-btn"
                  onClick={() => {
                    setHarvestFilter('today');
                    const el = document.getElementById('produce-catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-stone-950 font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-500/20"
                >
                  <Award className="w-4 h-4" />
                  <span>{lang === 'so' ? 'Xulo Khudaarta Maanta La Soo Saaray' : 'Browse Today\'s Morning Harvest'}</span>
                </button>

                <button
                  onClick={() => setIsAdvisorOpen(true)}
                  className="bg-white/10 hover:bg-white/20 active:scale-95 text-white font-semibold px-4 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 border border-white/20 transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{lang === 'so' ? 'Hagaha Tayada & Cuntada' : 'Freshness Guide'}</span>
                </button>
              </div>
            </div>

            {/* Right Card: Morning Harvest Highlight (Sanduuqa Maanta) */}
            <div className="lg:col-span-5">
              <div className="bg-white/95 text-stone-900 p-5 rounded-3xl shadow-2xl border border-white/40">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" />
                    {lang === 'so' ? 'Dalabka Ugu Caansan Maanta' : 'Today\'s Featured Harvest'}
                  </span>
                  <span className="text-xs font-mono font-bold text-stone-500">$14.50</span>
                </div>

                <div className="relative aspect-16/10 rounded-2xl overflow-hidden mb-3.5">
                  <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
                    alt="Weekly Fresh Produce Box"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3 text-white">
                    <div>
                      <div className="text-xs font-bold font-serif">
                        {lang === 'so' ? 'Sanduuqa Todobaadka ee Qoyska (15kg)' : 'Master Family Harvest Crate (15kg)'}
                      </div>
                      <div className="text-[10px] text-emerald-300">
                        {lang === 'so' ? 'Yaanyo + Basal + Baradho + Karooto + Moos + Caleemo' : 'Tomatoes + Onions + Potatoes + Carrots + Bananas'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 text-xs mb-3">
                  <div className="text-stone-600">
                    <span className="font-bold text-stone-900 block">{lang === 'so' ? 'Tayo Dheeri ah' : 'Grade A Certified'}</span>
                    <span className="text-[11px] text-stone-500">{lang === 'so' ? '20% Ka jaban gooni-goonida' : '20% Cheaper than retail'}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-700 font-bold block">{lang === 'so' ? 'Dharabkii Saaka' : 'Morning Harvest'}</span>
                    <span className="text-[11px] text-stone-400">Afgooye & Balcad</span>
                  </div>
                </div>

                <button
                  id="hero-quick-add-crate"
                  onClick={() => {
                    const crateProd = VEGETABLE_PRODUCTS.find(p => p.id === 'prod-sanduuq-todobaadle');
                    if (crateProd) {
                      handleAddToCart(crateProd, 0, 1);
                      setIsCartOpen(true);
                    }
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md shadow-emerald-600/20"
                >
                  <Sprout className="w-4 h-4" />
                  <span>{lang === 'so' ? 'Ku dar Sanduuqan Gaarigaaga ($14.50)' : 'Add Family Crate ($14.50)'}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quality & Category Filter Bar */}
      <QualityFilterBanner
        lang={lang}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedGrade={selectedGrade}
        setSelectedGrade={setSelectedGrade}
        harvestFilter={harvestFilter}
        setHarvestFilter={setHarvestFilter}
        selectedOrigin={selectedOrigin}
        setSelectedOrigin={setSelectedOrigin}
        organicOnly={organicOnly}
        setOrganicOnly={setOrganicOnly}
        totalProductsCount={filteredProducts.length}
      />

      {/* Main Catalog Grid Section */}
      <main id="produce-catalog-section" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Active Filters Summary Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900">
              {selectedCategory === 'dhamaan'
                ? (lang === 'so' ? 'Khudaarta & Dalagga Cusub ee La Soo Saaray' : 'Fresh Farm Produce Catalog')
                : (lang === 'so' ? `Khudaarta Qeybta: ${selectedCategory}` : `Category: ${selectedCategory}`)}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {lang === 'so' 
                ? 'Guji khudaar kasta si aad u aragto taariikhda la soo gooyay, beerta ay ka timid iyo qiimaha.' 
                : 'Click any vegetable to inspect harvest time, origin farm, and bundle options.'}
            </p>
          </div>

          {/* Direct reset if filtered */}
          {(harvestFilter !== 'all' || selectedOrigin !== 'all' || organicOnly || searchQuery) && (
            <button
              onClick={() => {
                setHarvestFilter('all');
                setSelectedOrigin('all');
                setOrganicOnly(false);
                setSearchQuery('');
                setSelectedCategory('dhamaan');
              }}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 cursor-pointer transition"
            >
              {lang === 'so' ? 'Tir dhammaan filter-ada ✕' : 'Clear Filters ✕'}
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-xs max-w-md mx-auto my-8">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-stone-400 mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-stone-800 mb-1">
              {lang === 'so' ? 'Lama helin khudaar waafaqsan raadintaada' : 'No produce matched your criteria'}
            </h3>
            <p className="text-xs text-stone-500 mb-5 leading-relaxed">
              {lang === 'so'
                ? 'Isku day inaad bedesho filter-ka goosashada, magaalada, ama magaca khudaarta.'
                : 'Try adjusting your freshness filter, harvest origin or search query.'}
            </p>
            <button
              onClick={() => {
                setHarvestFilter('all');
                setSelectedOrigin('all');
                setOrganicOnly(false);
                setSearchQuery('');
                setSelectedCategory('dhamaan');
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
            >
              {lang === 'so' ? 'Dib u celi Raadinta' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map(product => (
              <VegetableCard
                key={product.id}
                product={product}
                lang={lang}
                onAddToCart={handleAddToCart}
                onOpenDetails={setSelectedProductForDetail}
              />
            ))}
          </div>
        )}

      </main>

      {/* Recipe Produce Bundles (Diyaariye Cunto & Xirmooyin) */}
      <RecipeBundlesSection
        products={VEGETABLE_PRODUCTS}
        lang={lang}
        onAddRecipeBundle={handleAddRecipeBundle}
      />

      {/* Quality Guarantee & Provenance Section */}
      <QualityGuaranteeSection lang={lang} />

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 text-xs py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                  <Sprout className="w-4 h-4" />
                </div>
                <span className="text-lg font-bold font-serif text-white">
                  Beerta<span className="text-emerald-400">Khudaarta</span>
                </span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                {lang === 'so'
                  ? 'Adeegga ugu casrisan ee iibka khudaarta cusub ee dalka, toos looga keeno beeraha wabiga ilaa miiskaaga cuntada.'
                  : 'The leading farm-to-door online vegetable and fresh produce market connecting Somali households directly with local growers.'}
              </p>
            </div>

            {/* River Farms */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">
                {lang === 'so' ? 'Beeraha Aan Ka Keeno' : 'Our Supply River Farms'}
              </h4>
              <ul className="space-y-2 text-stone-400">
                <li className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Beeraha Afgooye (Wabiga Shabeelle)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Beeraha Balcad & Jowhar</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Beeraha Janaale & Qoryooley</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Beeraha Buuraleyda Sheikh & Daalo</span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">
                {lang === 'so' ? 'Tayada & Damaanadda' : 'Quality & Service'}
              </h4>
              <ul className="space-y-2 text-stone-400">
                <li>{lang === 'so' ? '• Baaritaanka Tayada Saaka' : '• Morning Quality Inspection'}</li>
                <li>{lang === 'so' ? '• Damaanadda Bedelaadda 100%' : '• 100% Freshness Replacement'}</li>
                <li>{lang === 'so' ? '• Gaarsiinta Maalinta Gudaheeda' : '• Same-Day Express Delivery'}</li>
                <li>{lang === 'so' ? '• Xirmooyinka Todobaadka ee Qoyska' : '• Family Weekly Veggie Crates'}</li>
              </ul>
            </div>

            {/* Contacts */}
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">
                {lang === 'so' ? 'Xiriirka & Dalabka Degdegga' : 'Order & Help Hotline'}
              </h4>
              <div className="space-y-2 text-stone-400">
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-mono text-white font-bold">+252 61 999 8888</span>
                </p>
                <p className="text-[11px] text-stone-400">
                  {lang === 'so' ? 'Furan: Maalin kasta 06:00 AM - 09:00 PM' : 'Open: Daily 06:00 AM - 09:00 PM'}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1 bg-emerald-950 text-emerald-300 border border-emerald-800/80 px-2.5 py-1 rounded-lg text-[10px] font-semibold">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    {lang === 'so' ? 'EVC Plus, ZAAD & Sahal Diyaar Ah' : 'Instant Mobile Money Ready'}
                  </span>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-stone-800 text-center text-stone-500 text-[11px] flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} Beerta Khudaarta. {lang === 'so' ? 'Dhammaan Xuquuqdu waa Dhowran Tahay.' : 'All Rights Reserved.'}</span>
            <span className="flex items-center gap-1">
              <span>{lang === 'so' ? 'U adeegida qoysaska Soomaaliyeed' : 'Serving Somali families with fresh produce'}</span>
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
            </span>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProductForDetail}
        lang={lang}
        onClose={() => setSelectedProductForDetail(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onOpenCheckout={handleOpenCheckout}
        lang={lang}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        selectedSlot={checkoutSlot}
        farmerTip={checkoutFarmerTip}
        selectedCity={selectedCity}
        lang={lang}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Order Success Receipt Modal */}
      <OrderSuccessModal
        orderData={completedOrder}
        lang={lang}
        onClose={() => setCompletedOrder(null)}
      />

      {/* Freshness & Produce Quality Advisor */}
      <FreshnessAdvisorModal
        isOpen={isAdvisorOpen}
        onClose={() => setIsAdvisorOpen(false)}
        lang={lang}
        onFilterOrganic={() => {
          setOrganicOnly(true);
          const el = document.getElementById('produce-catalog-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onFilterToday={() => {
          setHarvestFilter('today');
          const el = document.getElementById('produce-catalog-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

    </div>
  );
}
