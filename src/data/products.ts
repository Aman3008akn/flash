export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  subcategory: string;
  rating: number;
  reviews: number;
  description: string;
  inStock: boolean;
  stock: number;
  badges?: ('new' | 'bestseller' | 'limited')[];
  featured?: boolean;
}

export const products: Product[] = [
  // Figurines
  {
    id: 'fig-001',
    name: 'Naruto Uzumaki Premium Figure',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=800&q=80',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=80',
    ],
    category: 'Figurines',
    subcategory: 'Action Figures',
    rating: 4.8,
    reviews: 234,
    description: 'High-quality premium collectible figure featuring Naruto in his iconic pose. Detailed craftsmanship with vibrant colors.',
    inStock: true,
    stock: 45,
    badges: ['bestseller'],
    featured: true,
  },
  {
    id: 'fig-002',
    name: 'Demon Slayer Tanjiro Figure',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&q=80',
    ],
    category: 'Figurines',
    subcategory: 'Action Figures',
    rating: 4.9,
    reviews: 189,
    description: 'Beautifully crafted Tanjiro figure with his signature sword. Perfect for any Demon Slayer fan.',
    inStock: true,
    stock: 32,
    badges: ['new', 'bestseller'],
    featured: true,
  },
  {
    id: 'fig-003',
    name: 'Attack on Titan Eren Figure',
    price: 94.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=800&q=80',
    ],
    category: 'Figurines',
    subcategory: 'Action Figures',
    rating: 4.7,
    reviews: 156,
    description: 'Limited edition Eren Yeager figure in his Survey Corps uniform. Highly detailed and poseable.',
    inStock: true,
    stock: 18,
    badges: ['limited'],
  },
  {
    id: 'fig-004',
    name: 'One Piece Luffy Gear 5 Figure',
    price: 109.99,
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80',
    ],
    category: 'Figurines',
    subcategory: 'Premium Collectibles',
    rating: 5.0,
    reviews: 312,
    description: 'Exclusive Gear 5 Luffy figure with dynamic pose and effects. A must-have for One Piece collectors.',
    inStock: true,
    stock: 8,
    badges: ['new', 'limited'],
    featured: true,
  },

  // Manga
  {
    id: 'manga-001',
    name: 'Jujutsu Kaisen Vol 1-10 Box Set',
    price: 89.99,
    originalPrice: 109.99,
    image: 'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=800&q=80',
    ],
    category: 'Manga',
    subcategory: 'Box Sets',
    rating: 4.9,
    reviews: 445,
    description: 'Complete box set of Jujutsu Kaisen volumes 1-10. Perfect condition with exclusive artwork.',
    inStock: true,
    stock: 67,
    badges: ['bestseller'],
    featured: true,
  },
  {
    id: 'manga-002',
    name: 'Chainsaw Man Complete Collection',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=800&q=80',
    ],
    category: 'Manga',
    subcategory: 'Complete Series',
    rating: 4.8,
    reviews: 289,
    description: 'Full Chainsaw Man manga series in pristine condition. Includes all volumes with bonus content.',
    inStock: true,
    stock: 34,
    badges: ['new'],
  },
  {
    id: 'manga-003',
    name: 'My Hero Academia Vol 1-35',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80',
    ],
    category: 'Manga',
    subcategory: 'Complete Series',
    rating: 4.9,
    reviews: 567,
    description: 'Complete My Hero Academia collection up to volume 35. Great for binge reading!',
    inStock: true,
    stock: 23,
    badges: ['bestseller'],
  },

  // Posters
  {
    id: 'poster-001',
    name: 'Studio Ghibli Collection Poster Set',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
    ],
    category: 'Posters',
    subcategory: 'Wall Art',
    rating: 4.7,
    reviews: 178,
    description: 'Beautiful set of 5 Studio Ghibli movie posters. High-quality print on premium paper.',
    inStock: true,
    stock: 89,
    badges: ['bestseller'],
    featured: true,
  },
  {
    id: 'poster-002',
    name: 'Evangelion Minimalist Poster',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80',
    ],
    category: 'Posters',
    subcategory: 'Wall Art',
    rating: 4.6,
    reviews: 92,
    description: 'Sleek minimalist design featuring iconic Evangelion imagery. Perfect for modern decor.',
    inStock: true,
    stock: 156,
    badges: ['new'],
  },

  // Accessories
  {
    id: 'acc-001',
    name: 'Anime Keychain Collection',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80',
    ],
    category: 'Accessories',
    subcategory: 'Keychains',
    rating: 4.5,
    reviews: 234,
    description: 'Set of 6 premium anime character keychains. Durable metal construction with vibrant colors.',
    inStock: true,
    stock: 234,
    badges: ['bestseller'],
  },
  {
    id: 'acc-002',
    name: 'Naruto Headband Set',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80',
    ],
    category: 'Accessories',
    subcategory: 'Cosplay',
    rating: 4.8,
    reviews: 167,
    description: 'Authentic replica headbands from various villages. Perfect for cosplay or display.',
    inStock: true,
    stock: 78,
    badges: ['new'],
  },

  // Tech Gadgets
  {
    id: 'tech-001',
    name: 'Anime RGB Gaming Mouse',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&q=80',
    ],
    category: 'Tech Gadgets',
    subcategory: 'Gaming',
    rating: 4.6,
    reviews: 289,
    description: 'High-performance gaming mouse with anime-themed RGB lighting. Ergonomic design for long sessions.',
    inStock: true,
    stock: 45,
    badges: ['bestseller'],
  },
  {
    id: 'tech-002',
    name: 'Anime Wireless Earbuds',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
    ],
    category: 'Tech Gadgets',
    subcategory: 'Audio',
    rating: 4.7,
    reviews: 156,
    description: 'Premium wireless earbuds with anime character designs. Crystal clear sound quality.',
    inStock: true,
    stock: 67,
    badges: ['new'],
  },

  // Apparel
  {
    id: 'app-001',
    name: 'Attack on Titan Survey Corps Jacket',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
    ],
    category: 'Apparel',
    subcategory: 'Jackets',
    rating: 4.9,
    reviews: 234,
    description: 'Official Survey Corps jacket replica. High-quality materials with accurate embroidery.',
    inStock: true,
    stock: 34,
    badges: ['bestseller', 'limited'],
    featured: true,
  },
  {
    id: 'app-002',
    name: 'Anime Graphic T-Shirt Collection',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    ],
    category: 'Apparel',
    subcategory: 'T-Shirts',
    rating: 4.6,
    reviews: 445,
    description: 'Set of 3 premium anime graphic tees. Soft cotton blend with vibrant prints.',
    inStock: true,
    stock: 123,
    badges: ['new'],
  },

  // Mystery Boxes
  {
    id: 'mystery-001',
    name: 'Ultimate Anime Mystery Box',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80',
    ],
    category: 'Mystery Boxes',
    subcategory: 'Premium',
    rating: 4.8,
    reviews: 567,
    description: 'Curated mystery box with 10+ premium anime items. Value guaranteed over $250!',
    inStock: true,
    stock: 12,
    badges: ['new', 'limited'],
    featured: true,
  },
  {
    id: 'mystery-002',
    name: 'Manga Lovers Mystery Box',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80',
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80',
    ],
    category: 'Mystery Boxes',
    subcategory: 'Standard',
    rating: 4.7,
    reviews: 289,
    description: 'Mystery box filled with manga volumes and related merchandise. Perfect for collectors!',
    inStock: true,
    stock: 28,
    badges: ['bestseller'],
  },
];

export const categories = [
  'Figurines',
  'Manga',
  'Posters',
  'Accessories',
  'Tech Gadgets',
  'Apparel',
  'Mystery Boxes',
];
