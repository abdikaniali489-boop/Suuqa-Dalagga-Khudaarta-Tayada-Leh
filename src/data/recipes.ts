import { RecipeBundle, DeliverySlot } from '../types';

export const RECIPE_BUNDLES: RecipeBundle[] = [
  {
    id: 'bundle-suqaar-khudaar',
    titleSo: 'Xirmada Suqaarka & Khudaarta Macaan',
    titleEn: 'Somali Savory Stew & Veggie Bundle',
    descriptionSo: 'Dhammaan khudaarta cusub ee aad ugu baahan tahay suqaar hilib ama khudaar ah oo aad u udgoon.',
    descriptionEn: 'Essential fresh vegetables for an authentic, aromatic Somali meat or vegetable stew.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    servings: 5,
    prepTime: '25 daqiiqo',
    estimatedPrice: 4.50,
    discountPercentage: 10,
    includedProductIds: [
      { productId: 'prod-yaanyo-afgooye', quantity: 1.5 },
      { productId: 'prod-basal-cas', quantity: 1.0 },
      { productId: 'prod-baradho-fresh', quantity: 1.0 },
      { productId: 'prod-karooto-cusub', quantity: 0.5 },
      { productId: 'prod-basbaas-cagaar', quantity: 0.5 },
      { productId: 'prod-kabsar-toon', quantity: 1.0 },
    ]
  },
  {
    id: 'bundle-saladh-fresh',
    titleSo: 'Xirmada Saladhka Qabow & Caafimaadka',
    titleEn: 'Fresh Crisp Salad & Glow Bundle',
    descriptionSo: 'Khudaar cagaaran, qajaar biyo leh, yaanyo casiir ah iyo liin dhanaan dabiici ah oo saladhkaaga ka dhigaya mid nool.',
    descriptionEn: 'Crisp green lettuce, hydrating cucumbers, red tomatoes and fragrant limes for a nutritious daily salad bowl.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    servings: 4,
    prepTime: '10 daqiiqo',
    estimatedPrice: 3.80,
    discountPercentage: 12,
    includedProductIds: [
      { productId: 'prod-salaad-cagaaran', quantity: 2.0 },
      { productId: 'prod-qajaar-afgooye', quantity: 1.0 },
      { productId: 'prod-yaanyo-afgooye', quantity: 1.0 },
      { productId: 'prod-karooto-cusub', quantity: 0.5 },
      { productId: 'prod-liin-dhanaan', quantity: 0.5 },
    ]
  },
  {
    id: 'bundle-maraq-bocor',
    titleSo: 'Xirmada Maraqa Bocorka & Xididdada Nafaqada',
    titleEn: 'Golden Pumpkin & Root Soup Bundle',
    descriptionSo: 'Bocor jaalle ah, baradho, karooto iyo basal oo ku siinaya maraq nafaqo badan oo jilicsan qoyska oo dhan.',
    descriptionEn: 'Sweet golden pumpkin with wholesome root vegetables for a rich, comforting healthy soup.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    servings: 6,
    prepTime: '35 daqiiqo',
    estimatedPrice: 4.20,
    discountPercentage: 8,
    includedProductIds: [
      { productId: 'prod-bocor-macaan', quantity: 2.0 },
      { productId: 'prod-baradho-fresh', quantity: 1.0 },
      { productId: 'prod-karooto-cusub', quantity: 1.0 },
      { productId: 'prod-basal-cas', quantity: 1.0 },
      { productId: 'prod-kabsar-toon', quantity: 1.0 },
    ]
  }
];

export const DELIVERY_SLOTS: DeliverySlot[] = [
  {
    id: 'subax-hore',
    timeRangeSo: '07:00 AM - 09:30 AM (Dalaga Saaka)',
    timeRangeEn: '07:00 AM - 09:30 AM (Morning Fresh)',
    tagSo: 'Aad loo jecel yahay ⭐️',
    tagEn: 'Most Popular ⭐️',
    icon: 'SunMedium'
  },
  {
    id: 'duhur',
    timeRangeSo: '11:30 AM - 01:30 PM (Qadada Qoyska)',
    timeRangeEn: '11:30 AM - 01:30 PM (Lunch Prep)',
    tagSo: 'Diyaargarowga Qadada',
    tagEn: 'Lunch time',
    icon: 'Sun'
  },
  {
    id: 'galab',
    timeRangeSo: '04:30 PM - 07:00 PM (Cashada & Berri)',
    timeRangeEn: '04:30 PM - 07:00 PM (Dinner & Tomorrow)',
    tagSo: 'Kulan Qoys',
    tagEn: 'Evening delivery',
    icon: 'Sunset'
  }
];
