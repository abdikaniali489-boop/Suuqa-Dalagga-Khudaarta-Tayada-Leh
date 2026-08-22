import React from 'react';
import { 
  CheckCircle2, 
  X, 
  MapPin, 
  Clock, 
  Smartphone, 
  Truck, 
  ShoppingBag, 
  Download,
  Share2,
  Sprout
} from 'lucide-react';

interface OrderSuccessModalProps {
  orderData: any;
  lang: 'so' | 'en';
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  orderData,
  lang,
  onClose
}) => {
  if (!orderData) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        id="order-success-receipt"
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Top Success Banner */}
        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-600 mx-auto mb-3 shadow-lg shadow-emerald-950/20 animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-[11px] uppercase tracking-wider font-bold bg-white/20 px-3 py-0.5 rounded-full inline-block mb-1">
            {lang === 'so' ? 'Dalabkaagu Wuu Guuleystay!' : 'Order Confirmed!'}
          </span>
          <h3 className="text-2xl font-bold font-serif">
            {lang === 'so' ? 'Waad Ku Mahadsan Tahay Dalabkaaga' : 'Thank You For Your Order'}
          </h3>
          <p className="text-xs text-emerald-100 mt-1">
            {lang === 'so' 
              ? 'Khudaartaada cusub waxaa hadda laga diyaarinayaa xarunta beerta.' 
              : 'Your fresh harvest is now being packaged directly from the farm hub.'}
          </p>
        </div>

        {/* Order Details Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Order ID & Dispatch */}
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-medium">
                {lang === 'so' ? 'Lambarka Dalabka:' : 'Order Tracking ID:'}
              </span>
              <span className="text-base font-black text-emerald-900 font-mono">
                {orderData.orderNumber}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-medium">
                {lang === 'so' ? 'Xaaladda:' : 'Status:'}
              </span>
              <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                <Truck className="w-3 h-3" />
                {lang === 'so' ? 'Diyaarin & Xirid' : 'Packaging'}
              </span>
            </div>
          </div>

          {/* Delivery Window & Recipient */}
          <div className="space-y-2 text-xs text-stone-700">
            <div className="flex items-start gap-2 p-2.5 bg-emerald-50/60 rounded-xl border border-emerald-100">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-stone-900 block">
                  {lang === 'so' ? 'Waqtiga La Keenayo:' : 'Estimated Delivery Slot:'}
                </span>
                <span className="text-emerald-800 font-medium">
                  {lang === 'so' ? orderData.deliverySlot.timeRangeSo : orderData.deliverySlot.timeRangeEn}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-2.5 bg-stone-50 rounded-xl border border-stone-200/80">
              <MapPin className="w-4 h-4 text-stone-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-stone-900 block">
                  {lang === 'so' ? 'Goobta Laguugu Keenayo:' : 'Delivery Address:'}
                </span>
                <span className="text-stone-600">
                  {orderData.districtAddress} ({orderData.deliveryCity}) — {orderData.phoneNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Itemized summary */}
          <div>
            <h4 className="text-xs font-bold text-stone-800 mb-2">
              {lang === 'so' ? 'Khudaarta aad Dalbatay:' : 'Ordered Produce Items:'}
            </h4>
            <div className="space-y-1.5 max-h-36 overflow-y-auto border border-stone-200 rounded-xl p-2.5 bg-stone-50">
              {orderData.items.map((item: any, idx: number) => {
                const opt = item.product.packageOptions[item.selectedOptionIndex] || item.product.packageOptions[0];
                return (
                  <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-stone-200/50 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span className="font-semibold text-stone-900">{lang === 'so' ? item.product.nameSo : item.product.nameEn}</span>
                      <span className="text-stone-500 text-[11px]">x{item.quantity} ({lang === 'so' ? opt.labelSo : opt.labelEn})</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Paid summary */}
          <div className="pt-2 border-t border-stone-200 flex items-center justify-between">
            <span className="text-xs font-bold text-stone-700">{lang === 'so' ? 'Isu-geynta Lacagta:' : 'Total Amount:'}</span>
            <span className="text-xl font-black text-emerald-800 font-mono">${orderData.grandTotal.toFixed(2)}</span>
          </div>

          {/* Buttons */}
          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition cursor-pointer text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
            >
              <Sprout className="w-4 h-4" />
              <span>{lang === 'so' ? 'Iibso Khudaar Kale' : 'Continue Shopping'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
