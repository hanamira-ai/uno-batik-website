export type CategoryType = 'wanita' | 'pria' | 'couple' | 'family' | string;

export interface CategoryInfo {
  slug: string;
  name: string;
}

export interface SegmentInfo {
  slug: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  slug?: string;
  price: number;
  priceFormatted?: string;
  originalPrice?: number;
  category: string;
  segment?: string;
  subcategory?: string; // e.g. 'Dress', 'Outer', 'Atasan', 'Kemeja Slimfit', 'Sarimbit', 'Family Set'
  batikMotif?: string; // e.g. 'Parang Kusumo', 'Sekar Jagad', 'Mega Mendung', 'Kawung Royal'
  material?: string; // e.g. 'Katun Primisima Premium', 'Viscose Silk', 'Sutra Halus'
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  sizes?: string[]; // ['S', 'M', 'L', 'XL', 'XXL', 'Custom Size']
  description: string;
  careInstructions?: string[];
  image?: string;
  images?: string[];
  tags?: string[];
  stock?: number;
  colors?: string[];
  colorSwatches?: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  productPurchased: string;
  date: string;
  avatar: string;
}

export interface UniformCalculation {
  motif: string;
  material: string;
  womenQty: number;
  menQty: number;
  kidsQty: number;
  note: string;
}
