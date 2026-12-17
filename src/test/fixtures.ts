import type { Product, ProductsResponse } from '../types/catalog';

export const productFixtures: Product[] = [
  {
    id: 1,
    slug: 'fender-vintera',
    brand: 'Fender',
    name: 'Fender Vintera',
    category: 'Гітари',
    price: 78000,
    inStock: true,
    image: '/images/products/fender-vintera.webp',
    imageAlt: 'Чорна електрогітара Fender Vintera',
    imageSource: 'Open Icecat',
    description: 'Реінкарнація раннього Stratocaster.',
    specs: [{ label: 'Корпус', value: 'Вільха' }],
    finishes: ['Black'],
    rating: 4.8,
    reviewCount: 9,
  },
  {
    id: 6,
    slug: 'yamaha-p-125',
    brand: 'Yamaha',
    name: 'Yamaha P-125',
    category: 'Клавішні',
    price: 34000,
    inStock: false,
    image: '/images/products/yamaha-p-125.webp',
    imageAlt: 'Цифрове піаніно Yamaha P-125',
    imageSource: 'Open Icecat',
    description: 'Компактне цифрове піаніно.',
    specs: [{ label: 'Клавіатура', value: '88 клавіш GHS' }],
    finishes: ['Black', 'White'],
    rating: 4.7,
    reviewCount: 14,
  },
];

export const productsResponseFixture: ProductsResponse = {
  items: productFixtures,
  total: productFixtures.length,
  categories: [
    { value: 'all', label: 'Усі інструменти' },
    { value: 'Гітари', label: 'Гітари' },
    { value: 'Клавішні', label: 'Клавішні' },
    { value: 'Студія', label: 'Студія' },
  ],
  brands: ['Fender', 'Yamaha'],
  categoryCounts: { all: 2, Гітари: 1, Клавішні: 1, Студія: 0 },
};
