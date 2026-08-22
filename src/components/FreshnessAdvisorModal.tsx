import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  Lightbulb, 
  HelpCircle, 
  ArrowRight,
  Leaf,
  HeartPulse,
  Clock,
  ShieldCheck
} from 'lucide-react';

interface FreshnessAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'so' | 'en';
  onFilterOrganic: () => void;
  onFilterToday: () => void;
}

export const FreshnessAdvisorModal: React.FC<FreshnessAdvisorModalProps> = ({
  isOpen,
  onClose,
  lang,
  onFilterOrganic,
  onFilterToday
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'how_to_choose' | 'health_goals' | 'storage_guide'>('how_to_choose');

  const tips = [
    {
      cropSo: 'Yaanyada Afgooye 🍅',
      cropEn: 'Vine Tomatoes 🍅',
      signSo: 'Dooro kuwa maqaarkoodu siman yahay, midab guduudan oo adag, oo caraf beereed leh marka aad sanka u dhoweyso.',
      signEn: 'Pick firm, deep red skins with a rich earthy stem aroma. Avoid soft wrinkled spots.'
    },
    {
      cropSo: 'Caleemaha Salaadka & Kabsarta 🥬',
      cropEn: 'Leafy Greens & Herbs 🥬',
      signSo: 'Dooro caleemaha toosan ee dharabka aroortu weli saaran yahay; ha iibsan kuwa caleentoodu jaallaha noqotay.',
      signEn: 'Look for upright, crisp leaves with natural morning dew sheen. Avoid limp yellow edges.'
    },
    {
      cropSo: 'Basasha & Toonta 🧅',
      cropEn: 'Onions & Garlic 🧅',
      signSo: 'Dooro kuwa adag oo aan qoyaan lahayn ama aan xidid cusub ka soo bixin.',
      signEn: 'Select heavy, dry bulbs with crackly paper skins and zero green sprouts.'
    },
    {
      cropSo: 'Mooska & Cambaha 🍌',
      cropEn: 'Bananas & Mangoes 🍌',
      signSo: 'Mooska jaallaha ah ee dhibco yaryar leh ayaa ugu sonkor badan oo dheefshiidka u macaan.',
      signEn: 'Yellow bananas with tiny sugar freckles offer peak sweetness and digestive enzymes.'
    }
  ];

  const healthGoals = [
    {
      goalSo: 'Difaaca Wadnaha & Hoos u Dhigista Dhiig-Karka ❤️',
      goalEn: 'Heart & Blood Pressure Health ❤️',
      produceSo: 'Yaanyo (Lycopene), Basal cas, Kabsar-caleen, Toon, Karooto.',
      produceEn: 'Tomatoes, Red Onions, Garlic, Cilantro, Carrots.'
    },
    {
      goalSo: 'Kordhinta Tamarta & Dheefshiidka Degdegga ah ⚡️',
      goalEn: 'Natural Energy & Digestion ⚡️',
      produceSo: 'Mooska Afgooye, Baradho dabiici ah, Qajaar biyo badan, Bocor.',
      produceEn: 'Somali Bananas, Potatoes, Cucumbers, Pumpkins.'
    },
    {
      goalSo: 'Dhalaalka Maqaarka & Indhaha (Vitamin A & C) ✨',
      goalEn: 'Glowing Skin & Sharp Vision ✨',
      produceSo: 'Karooto macaan, Cambe, Liin-dhanaan, Salaad cagaaran.',
      produceEn: 'Crunchy Carrots, Mangoes, Fresh Limes, Green Lettuce.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        id="freshness-advisor-modal"
        className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amber-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base font-serif">
                {lang === 'so' ? 'Hagaha Tayada & Xulashada Khudaarta' : 'Produce Quality & Freshness Advisor'}
              </h3>
              <p className="text-xs text-emerald-200">
                {lang === 'so' ? 'Baro sida loo doorto dalagga ugu tayada sarreeya' : 'Expert guide to selecting peak harvest crops'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 bg-stone-50 text-xs font-bold">
          <button
            onClick={() => setActiveTab('how_to_choose')}
            className={`flex-1 py-3 px-3 text-center border-b-2 transition cursor-pointer ${
              activeTab === 'how_to_choose'
                ? 'border-emerald-600 text-emerald-800 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            {lang === 'so' ? '1. Calaamadaha Tayada' : '1. Freshness Signs'}
          </button>

          <button
            onClick={() => setActiveTab('health_goals')}
            className={`flex-1 py-3 px-3 text-center border-b-2 transition cursor-pointer ${
              activeTab === 'health_goals'
                ? 'border-emerald-600 text-emerald-800 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            {lang === 'so' ? '2. Cunto & Caafimaad' : '2. Nutrition Goals'}
          </button>

          <button
            onClick={() => setActiveTab('storage_guide')}
            className={`flex-1 py-3 px-3 text-center border-b-2 transition cursor-pointer ${
              activeTab === 'storage_guide'
                ? 'border-emerald-600 text-emerald-800 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            {lang === 'so' ? '3. Talooyinka Keydinta' : '3. Storage Guide'}
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3 max-h-[65vh] overflow-y-auto">
          {activeTab === 'how_to_choose' && (
            <div className="space-y-3">
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 font-medium">
                {lang === 'so' 
                  ? '💡 Dhammaan khudaarta ku jirta Beerta Khudaarta waxaa la baaraa saaka aroortii ka hor inta aan la soo dirin.'
                  : '💡 All produce at our hub is inspected at dawn to guarantee top grading and peak moisture.'}
              </div>

              {tips.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200/80">
                  <div className="text-xs font-bold text-stone-900 mb-1">
                    {lang === 'so' ? item.cropSo : item.cropEn}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {lang === 'so' ? item.signSo : item.signEn}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'health_goals' && (
            <div className="space-y-3">
              {healthGoals.map((g, idx) => (
                <div key={idx} className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
                  <div className="text-xs font-bold text-stone-900 mb-1 flex items-center gap-1.5">
                    <HeartPulse className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{lang === 'so' ? g.goalSo : g.goalEn}</span>
                  </div>
                  <div className="text-xs text-emerald-800 font-medium bg-emerald-50/80 p-2 rounded-xl mt-2 border border-emerald-100">
                    <span className="font-bold text-stone-700">{lang === 'so' ? 'Khudaarta lagula talinayo: ' : 'Recommended: '}</span>
                    {lang === 'so' ? g.produceSo : g.produceEn}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'storage_guide' && (
            <div className="space-y-3 text-xs text-stone-600">
              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                <div className="font-bold text-stone-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  {lang === 'so' ? 'Sida loo ilaaliyo Khudaarta Cagaaran (Salaad, Kabsar):' : 'Leafy Greens Care:'}
                </div>
                <p>
                  {lang === 'so'
                    ? 'Ku duub warqad qallalan oo jilicsan ama dhalo biyo yar leh geli. Ha dhaqin ilaa maalinta aad cunayso si aysan u jilcin.'
                    : 'Wrap in light paper towels or keep stems in water like fresh flowers. Wash only before consumption.'}
                </p>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                <div className="font-bold text-stone-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  {lang === 'so' ? 'Basasha, Toonta & Baradhada:' : 'Roots & Tubers:'}
                </div>
                <p>
                  {lang === 'so'
                    ? 'Ha galin qaboojiyaha; ku hay meel qabow, qallalan oo mugdi ah oo hawo leh si aysan u dhididin.'
                    : 'Keep in cool, dry ventilated baskets in the dark. Avoid closed plastic bags.'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              onFilterToday();
              onClose();
            }}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition"
          >
            <span>{lang === 'so' ? 'Tus Khudaarta Maanta La Guray' : 'View Morning Harvest'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
