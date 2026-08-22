import React from 'react';
import { 
  ShieldCheck, 
  Leaf, 
  Truck, 
  RotateCcw, 
  Sprout, 
  Award,
  Sun,
  HeartHandshake
} from 'lucide-react';

interface QualityGuaranteeSectionProps {
  lang: 'so' | 'en';
}

export const QualityGuaranteeSection: React.FC<QualityGuaranteeSectionProps> = ({ lang }) => {
  const pillars = [
    {
      icon: Sun,
      titleSo: 'Goosasho Aroor Hore (5:00 AM)',
      titleEn: 'Sunrise Harvest at Dawn',
      descSo: 'Khudaarta waxaa la soo guraa aroor hore inta qorraxdu aysan kululaan si ay biyaha iyo dharabku ugu jiraan.',
      descEn: 'Crops are hand-harvested at early dawn so natural moisture and crisp freshness are locked in.',
      color: 'bg-amber-100 text-amber-800'
    },
    {
      icon: Leaf,
      titleSo: '100% Dabiici & Biyo Nadiif Ah',
      titleEn: '100% Organic River Grown',
      descSo: 'Waxaa lagu waraabiyaa biyaha macaan ee dooxada wabiga; ma jiraan sun ama bacrimin kiimiko ah oo halis ah.',
      descEn: 'Nourished by natural riverbed soils and clean irrigation, pesticide-free and non-toxic.',
      color: 'bg-emerald-100 text-emerald-800'
    },
    {
      icon: Truck,
      titleSo: 'Gaarsiin Degdeg Ah oo Qabow',
      titleEn: 'Express Fresh Delivery',
      descSo: 'Toos uga keenista beerta ilaa jikadaada 2 ilaa 3 saacadood gudahood oo xirmooyin nadaafadeed ku jira.',
      descEn: 'From farm soil to your kitchen within hours in temperature-managed hygienic crates.',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      icon: RotateCcw,
      titleSo: 'Bedelaad Degdeg Ah (100% Damaanad)',
      titleEn: '100% Freshness Guarantee',
      descSo: 'Haddii aad aragto xabbo khudaar ah oo aan kugu qancin, isla markiiba waa laguu bedelayaa lacag la\'aan.',
      descEn: 'If any single produce item does not meet your crisp standards, we replace it instantly with no questions asked.',
      color: 'bg-rose-100 text-rose-800'
    },
  ];

  return (
    <section className="py-12 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-800 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-emerald-500/25 border border-emerald-400/30 text-emerald-200 text-xs font-bold px-3 py-1 rounded-full mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>{lang === 'so' ? 'Ballanqaadka & Damaanadda Beerta Khudaarta' : 'Our Quality Promise to Every Somali Household'}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight leading-tight">
              {lang === 'so'
                ? 'Toos uga Keenista Beeraha Maxaliga ah Ilaa Jikadaada'
                : 'Direct From Local Farms To Your Kitchen'}
            </h2>

            <p className="text-sm text-emerald-100/90 mt-3 leading-relaxed">
              {lang === 'so'
                ? 'Waxaan si dhow ula shaqeynaa beeraleyda wabiga Shabeelle iyo Jubba (Afgooye, Jowhar, Balcad, Janaale) si aad u hesho dalag saafi ah, tayo sare leh, oo caafimaad u ah qoyskaaga.'
                : 'We partner directly with river valley farmers in Afgooye, Balcad, and Jowhar, eliminating middlemen so you receive the freshest produce at fair, honest prices.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                <HeartHandshake className="w-4 h-4 text-amber-300" />
                <span>{lang === 'so' ? '50+ Beeraley Maxali ah' : '50+ Partner Farmers'}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                <Sprout className="w-4 h-4 text-emerald-300" />
                <span>{lang === 'so' ? '100% Biyo Nadiif ah' : '100% Clean Water Irrigated'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl ${pillar.color} flex items-center justify-center mb-3 shadow-xs`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-stone-900 text-sm mb-1.5">
                    {lang === 'so' ? pillar.titleSo : pillar.titleEn}
                  </h3>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    {lang === 'so' ? pillar.descSo : pillar.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
