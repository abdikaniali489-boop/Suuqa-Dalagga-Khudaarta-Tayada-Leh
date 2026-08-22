import React, { useState } from 'react';
import { CartItem, DeliverySlot, PaymentMethod } from '../types';
import { 
  X, 
  ShieldCheck, 
  Smartphone, 
  CreditCard, 
  Truck, 
  CheckCircle, 
  Check, 
  Lock, 
  MapPin,
  Clock,
  Phone,
  User,
  AlertCircle
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  selectedSlot: DeliverySlot;
  farmerTip: number;
  selectedCity: string;
  lang: 'so' | 'en';
  onOrderSuccess: (orderData: any) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  selectedSlot,
  farmerTip,
  selectedCity,
  lang,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('evc_plus');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [districtAddress, setDistrictAddress] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const subtotal = cartItems.reduce((sum, item) => {
    const opt = item.product.packageOptions[item.selectedOptionIndex] || item.product.packageOptions[0];
    const itemPrice = item.product.pricePerKg * opt.multiplier * (1 - (opt.priceDiscount || 0));
    return sum + (itemPrice * item.quantity);
  }, 0);

  const deliveryFee = subtotal >= 15 ? 0 : 1.50;
  const grandTotal = subtotal + deliveryFee + farmerTip;

  const paymentOptions = [
    { id: 'evc_plus', name: 'EVC Plus (Hormuud)', badge: '*712*...#', color: 'border-emerald-500 bg-emerald-50 text-emerald-900', icon: '📱' },
    { id: 'zaad', name: 'ZAAD Service (Telesom)', badge: '*880*...#', color: 'border-amber-500 bg-amber-50 text-amber-900', icon: '⚡' },
    { id: 'sahal', name: 'SAHAL (Golis)', badge: '*720*...#', color: 'border-blue-500 bg-blue-50 text-blue-900', icon: '🌊' },
    { id: 'edahab', name: 'e-Dahab (Dahabshiil)', badge: '*789*...#', color: 'border-yellow-500 bg-yellow-50 text-yellow-900', icon: '✨' },
    { id: 'cash_on_delivery', name: 'Lacag Bixin Marka Laguu Keeno (COD)', badge: 'Gacanta ku bixi', color: 'border-stone-500 bg-stone-50 text-stone-900', icon: '💵' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phoneNumber.trim() || !districtAddress.trim()) {
      setErrorMsg(lang === 'so' ? 'Fadlan buuxi Magacaaga, Taleefankaaga iyo Cinwaanka' : 'Please fill in your name, phone number, and address');
      return;
    }

    setErrorMsg('');
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const orderNumber = 'BK-' + Math.floor(100000 + Math.random() * 900000);
      onOrderSuccess({
        orderNumber,
        fullName,
        phoneNumber,
        districtAddress,
        deliveryCity: selectedCity,
        deliverySlot: selectedSlot,
        paymentMethod,
        items: cartItems,
        subtotal,
        deliveryFee,
        farmerTip,
        grandTotal,
        orderDate: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        id="checkout-modal-dialog"
        className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              {lang === 'so' ? 'Dhameystirka Dalabka' : 'Fast Online Checkout'}
            </span>
            <h3 className="text-lg font-bold font-serif">
              {lang === 'so' ? 'Iibsashada Khudaarta Cusub' : 'Fresh Produce Order'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Customer Details */}
          <div>
            <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5 mb-2.5">
              <User className="w-3.5 h-3.5 text-emerald-600" />
              {lang === 'so' ? 'Xogtaada Gaarka Ah:' : 'Recipient Information:'}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-stone-600 block mb-1">
                  {lang === 'so' ? 'Magacaaga oo Buuxa *' : 'Full Name *'}
                </label>
                <input
                  id="checkout-name-input"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === 'so' ? 'Tusaale: Axmed Cali Maxamed' : 'e.g. Ahmed Ali'}
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-600 block mb-1">
                  {lang === 'so' ? 'Lambarka Taleefanka (EVC/Zaad) *' : 'Phone Number (Mobile Money) *'}
                </label>
                <input
                  id="checkout-phone-input"
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="061XXXXXXX / 063XXXXXXX"
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* Delivery Location & Landmarks */}
          <div>
            <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5 mb-2.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              {lang === 'so' ? 'Cinwaanka & Goobta Laguugu Keenayo:' : 'Delivery Address & Landmark:'}
            </h4>

            <div className="space-y-2">
              <div>
                <label className="text-[11px] font-semibold text-stone-600 block mb-1">
                  {lang === 'so' ? `Magaalada & Degmada (${selectedCity}) *` : `District / Street / Area (${selectedCity}) *`}
                </label>
                <input
                  id="checkout-address-input"
                  type="text"
                  required
                  value={districtAddress}
                  onChange={(e) => setDistrictAddress(e.target.value)}
                  placeholder={lang === 'so' ? 'Tusaale: Hodan, Taleex, Kasoo horjeedka Masjidka...' : 'e.g. Hodan district, Near Al-Huda Mosque'}
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-600 block mb-1">
                  {lang === 'so' ? 'Fariin gaar ah oo ku saabsan khudaarta / gaarsiinta:' : 'Special notes for farm produce / delivery:'}
                </label>
                <input
                  type="text"
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                  placeholder={lang === 'so' ? 'Tusaale: Khudaarta yaanyada ha ahaato mid aad u adag...' : 'e.g. Please pick firm tomatoes...'}
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div>
            <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5 mb-2">
              <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
              {lang === 'so' ? 'Dooro Habka Lacag-Bixinta:' : 'Select Payment Method:'}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {paymentOptions.map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setPaymentMethod(opt.id as PaymentMethod)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition cursor-pointer ${
                    paymentMethod === opt.id
                      ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600'
                      : 'border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{opt.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-stone-900">{opt.name}</div>
                      <div className="text-[10px] text-stone-500">{opt.badge}</div>
                    </div>
                  </div>
                  {paymentMethod === opt.id && (
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery Window summary */}
          <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-stone-700">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <span className="font-semibold block">{lang === 'so' ? 'Waqtiga Gaarsiinta:' : 'Delivery Window:'}</span>
                <span className="text-stone-500 text-[11px]">{lang === 'so' ? selectedSlot.timeRangeSo : selectedSlot.timeRangeEn}</span>
              </div>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {lang === 'so' ? 'Saaka Laga Keenay Beerta' : 'Farm Direct'}
            </span>
          </div>

          {/* Total & Submit */}
          <div className="pt-3 border-t border-stone-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-stone-700">
                {lang === 'so' ? 'Wadarta Lacagta La Bixinayo:' : 'Total Payable Amount:'}
              </span>
              <span className="text-2xl font-black text-emerald-900 font-mono">
                ${grandTotal.toFixed(2)}
              </span>
            </div>

            <button
              id="confirm-order-submit-button"
              type="submit"
              disabled={isProcessing}
              className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-98 disabled:bg-stone-400 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>{lang === 'so' ? 'Dalabkaaga waa la xaqiijinayaa...' : 'Confirming your farm order...'}</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>
                    {lang === 'so' ? `Xaqiiji oo Dalbo ($${grandTotal.toFixed(2)})` : `Confirm Order ($${grandTotal.toFixed(2)})`}
                  </span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 mt-2.5 text-[11px] text-stone-500">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{lang === 'so' ? 'Lacag-bixin ammaan ah & Damaanad Tayo 100%' : 'Secure Checkout & 100% Quality Promise'}</span>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};
