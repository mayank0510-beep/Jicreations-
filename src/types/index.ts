export type CategorySlug =
  | 'mdf-paper-cutouts'
  | 'handmade-art'
  | 'candles'
  | 'diy-kits'
  | 'personalised-stationery'
  | 'festive-collections'
  | 'workshops';

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  sku: string;
  inStock: boolean;
  stockCount: number;
  attributes?: Record<string, string>; // e.g. { size: '8 inch', thickness: '3mm' }
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  category: CategorySlug;
  categoryName: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  material?: string;
  dimensions?: string;
  thickness?: string;
  inStock: boolean;
  stockCount: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  isCustomizable?: boolean;
  bulkTiers?: { minQty: number; pricePerUnit: number; discountPercent: number }[];
  variants?: ProductVariant[];
  tags: string[];
  pricingNote?: string;
  wcCategories?: { name: string; slug: string }[];
}

export interface Workshop {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  instructor: {
    name: string;
    avatar: string;
    bio: string;
  };
  date: string;
  time: string;
  duration: string;
  mode: 'Online (Zoom)' | 'Offline Studio (Bangalore/Delhi)';
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  priceWorkshopOnly: number;
  priceWithKit: number;
  kitIncludes: string[];
  learningOutcomes: string[];
  images: string[];
  seatsTotal: number;
  seatsBooked: number;
  isFeatured?: boolean;
}

export interface CartItem {
  id: string; // unique item id including variant & custom text
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  category: CategorySlug;
  variantId?: string;
  variantName?: string;
  customization?: {
    text: string;
    fontFamily: string;
    color: string;
    finish: string;
  };
  isWorkshop?: boolean;
  workshopDetails?: {
    workshopId: string;
    date: string;
    time: string;
    mode: string;
    includesKit: boolean;
  };
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  verified: boolean;
  productName: string;
  comment: string;
  avatar?: string;
}
