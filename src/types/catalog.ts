export type ProductCategory = 'Гітари' | 'Клавішні' | 'Студія';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  slug: string;
  brand: string;
  name: string;
  category: ProductCategory;
  price: number;
  inStock: boolean;
  image: string;
  imageAlt: string;
  imageSource: string;
  icecatId?: number;
  description: string;
  specs: ProductSpec[];
  finishes: string[];
  rating: number;
  reviewCount: number;
}

export interface CategoryOption {
  value: 'all' | ProductCategory;
  label: string;
}

export interface ProductsResponse {
  items: Product[];
  total: number;
  categories: CategoryOption[];
  brands: string[];
  categoryCounts: Record<string, number>;
}
