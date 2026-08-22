export type QualityGrade = 'darajo_1' | 'dabiici_organic' | 'darajo_2' | 'xirmo_dhaqaale';

export type ProduceCategory = 
  | 'dhamaan' 
  | 'cagaaran' 
  | 'xididka' 
  | 'mirooley' 
  | 'miro_macaan' 
  | 'xawaash_geedo' 
  | 'sanduuqyo';

export interface VegetableProduct {
  id: string;
  nameSo: string;
  nameEn: string;
  category: ProduceCategory;
  pricePerKg: number; // in USD
  unit: string; // e.g., 'kg', 'xidhmo', 'sanduuq', 'xabbo'
  qualityGrade: QualityGrade;
  freshnessScore: number; // 90-100%
  harvestedAgo: string; // e.g. "Saaka 5:30 AM", "Shalay galab"
  harvestDate: string;
  farmOrigin: {
    farmName: string;
    location: string;
    farmerName: string;
    farmerPhoto?: string;
  };
  organicCertified: boolean;
  image: string;
  descriptionSo: string;
  descriptionEn: string;
  nutritionalBenefitsSo: string[];
  nutritionalBenefitsEn: string[];
  storageTipSo: string;
  storageTipEn: string;
  inStockKg: number;
  featured?: boolean;
  minOrder: number;
  packageOptions: {
    labelSo: string;
    labelEn: string;
    multiplier: number; // weight or unit multiplier
    priceDiscount?: number;
  }[];
}

export interface CartItem {
  product: VegetableProduct;
  quantity: number; // in unit multipliers e.g. 1kg, 2kg
  selectedOptionIndex: number;
}

export interface RecipeBundle {
  id: string;
  titleSo: string;
  titleEn: string;
  descriptionSo: string;
  descriptionEn: string;
  image: string;
  servings: number;
  prepTime: string;
  estimatedPrice: number;
  discountPercentage: number;
  includedProductIds: { productId: string; quantity: number }[];
}

export type PaymentMethod = 'evc_plus' | 'zaad' | 'sahal' | 'edahab' | 'card' | 'cash_on_delivery';

export interface DeliverySlot {
  id: string;
  timeRangeSo: string;
  timeRangeEn: string;
  tagSo: string;
  tagEn: string;
  icon: string;
}
