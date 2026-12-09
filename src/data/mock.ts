// src/data/mock.ts
// 学习阶段的本地 mock 数据。后续接后端时，把本文件替换为 src/services/productApi.ts 即可，
// 组件 / 页面的 import 路径与字段名保持一致，无需大改。

export interface Category {
  id: string
  name: string
  emoji: string
  children?: { id: string; name: string }[]
}

export type ShopType = 'mall' | 'fulfilled' | 'preferred'

export interface Product {
  id: string
  title: string
  price: number
  originalPrice?: number
  emoji: string
  gradient: string
  category: string
  shopType: ShopType
  shippedFrom: string
  sold: number
  rating: number
  discount?: number
  flash?: boolean
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  emoji: string
  gradient: string
  to: string
}

export interface Promo {
  id: string
  title: string
  subtitle: string
  emoji: string
  gradient: string
  to: string
}

export interface Service {
  id: string
  name: string
  emoji: string
  to: string
}

/* ---------------- 首页分类（对应截图 CATEGORIES 两行十列） ---------------- */

export const categories: Category[] = [
  {
    id: 'women',
    name: "Women's Apparel",
    emoji: '👗',
    children: [
      { id: 'women-tops', name: 'Tops' },
      { id: 'women-dresses', name: 'Dresses' },
      { id: 'women-traditional', name: 'Traditional Wear' },
      { id: 'women-socks', name: 'Socks & Tights' },
      { id: 'women-skirts', name: 'Skirts' },
    ],
  },
  { id: 'mobile', name: 'Mobile & Gadgets', emoji: '📱' },
  { id: 'computers', name: 'Computers & Peripherals', emoji: '🖥️' },
  { id: 'home-appliances', name: 'Home Appliances', emoji: '🫖' },
  { id: 'food', name: 'Food & Beverages', emoji: '🧺' },
  { id: 'kids-fashion', name: 'Kids Fashion', emoji: '👶' },
  { id: 'sports', name: 'Sports & Outdoors', emoji: '🏋️' },
  { id: 'cameras', name: 'Cameras & Drones', emoji: '📷' },
  { id: 'womens-bags', name: "Women's Bags", emoji: '👜' },
  { id: 'jewellery', name: 'Jewellery & Accessories', emoji: '📿' },
  { id: 'mens-wear', name: "Men's Wear", emoji: '🧥' },
  { id: 'home-living', name: 'Home & Living', emoji: '🛏️' },
  { id: 'beauty', name: 'Beauty & Personal Care', emoji: '💄' },
  { id: 'health', name: 'Health & Wellness', emoji: '❤️' },
  { id: 'toys', name: 'Toys, Kids & Babies', emoji: '🍼' },
  { id: 'video-games', name: 'Video Games', emoji: '🎮' },
  { id: 'hobbies', name: 'Hobbies & Books', emoji: '📚' },
  { id: 'pet', name: 'Pet Supplies', emoji: '🐶' },
  { id: 'mens-bags', name: "Men's Bags", emoji: '🎒' },
  { id: 'watches', name: 'Watches', emoji: '⌚' },
]

/* ---------------- 首页服务入口（对应截图 ServiceBar） ---------------- */

export const services: Service[] = [
  { id: 'fulfilled', name: 'Fulfilled by Shopee', emoji: '🚚', to: '/search?shopType=fulfilled' },
  { id: 'supermarket', name: 'Shopee Supermarket', emoji: '🛒', to: '/search?category=food' },
  { id: 'tech', name: 'Shopee Tech', emoji: '💻', to: '/search?category=computers' },
  { id: 'mall', name: 'Shopee Mall', emoji: '✅', to: '/search?shopType=mall' },
]

/* ---------------- 首页轮播 + 右侧促销卡 ---------------- */

export const banners: Banner[] = [
  {
    id: 'b1',
    title: '12.12 MARKET',
    subtitle: '年终大促 · 全场低至 5 折',
    emoji: '🎁',
    gradient: 'linear-gradient(135deg,#b91c1c,#f97316)',
    to: '/search',
  },
  {
    id: 'b2',
    title: 'BUY SHOPEE E-VOUCHER',
    subtitle: 'The perfect gift for everyone',
    emoji: '💳',
    gradient: 'linear-gradient(135deg,#f59e0b,#ea580c)',
    to: '/search',
  },
  {
    id: 'b3',
    title: 'MEGA SALE',
    subtitle: '限时秒杀 · 每日更新',
    emoji: '⚡',
    gradient: 'linear-gradient(135deg,#0ea5e9,#6366f1)',
    to: '/search?flash=1',
  },
]

export const promos: Promo[] = [
  {
    id: 'p1',
    title: '100% AUTHENTIC',
    subtitle: 'Shopee Mall 正品保障',
    emoji: '🛡️',
    gradient: 'linear-gradient(135deg,#dc2626,#f87171)',
    to: '/search?shopType=mall',
  },
  {
    id: 'p2',
    title: 'OVER 100K',
    subtitle: 'TRENDING FITS FROM ASIA',
    emoji: '👗',
    gradient: 'linear-gradient(135deg,#f472b6,#a855f7)',
    to: '/category/women',
  },
]

/* ---------------- 顶部热搜词 ---------------- */

export const hotKeywords: string[] = [
  'Apple Official Store iPhone',
  'Owala Water Bottle 24oz',
  'Couple Pillow',
  'Shoes For Women',
  'iPhone Earpods',
  'Powerbank 20000mah Fast Charging',
]

/* ---------------- 商品列表（首页秒杀 + 搜索/分类列表共用） ---------------- */

export const products: Product[] = [
  { id: 'p001', title: "Women's Seamless Ice Silk Panties", price: 1.96, originalPrice: 5.62, emoji: '🩲', gradient: 'linear-gradient(135deg,#fce7f3,#f9a8d4)', category: 'women', shopType: 'preferred', shippedFrom: 'Singapore', sold: 12000, rating: 4.8, discount: 64, flash: true },
  { id: 'p002', title: 'ONEWEAR 5/10/20pcs Colorful Underwear', price: 4.5, originalPrice: 6.62, emoji: '🧦', gradient: 'linear-gradient(135deg,#dbeafe,#93c5fd)', category: 'women', shopType: 'fulfilled', shippedFrom: 'Mainland China', sold: 8600, rating: 4.7, discount: 19, flash: true },
  { id: 'p003', title: 'Detachable Nursing Seamless Bra', price: 6.62, originalPrice: 12.12, emoji: '👙', gradient: 'linear-gradient(135deg,#fef3c7,#fcd34d)', category: 'women', shopType: 'mall', shippedFrom: 'Singapore', sold: 5400, rating: 4.9, discount: 49, flash: true },
  { id: 'p004', title: 'Soft Cotton Women Mid Waist Brief Panties', price: 1.99, originalPrice: 2.59, emoji: '🩲', gradient: 'linear-gradient(135deg,#e5e7eb,#9ca3af)', category: 'women', shopType: 'preferred', shippedFrom: 'Singapore', sold: 23000, rating: 4.6, discount: 33, flash: true },
  { id: 'p005', title: 'Seamless Panty Ice Silk No VPL', price: 1.8, originalPrice: 3.2, emoji: '🩱', gradient: 'linear-gradient(135deg,#cffafe,#67e8f9)', category: 'women', shopType: 'mall', shippedFrom: 'Mainland China', sold: 9800, rating: 4.7, discount: 44 },
  { id: 'p006', title: 'mixshop Ice Silk Panties Seamless Cool', price: 2.32, originalPrice: 3.32, emoji: '🧊', gradient: 'linear-gradient(135deg,#e0f2fe,#7dd3fc)', category: 'women', shopType: 'preferred', shippedFrom: 'Mainland China', sold: 15000, rating: 4.8, discount: 47 },
  { id: 'p007', title: 'Women Comfortable Seamless Underwear M-XXL', price: 4.56, originalPrice: 5.0, emoji: '👙', gradient: 'linear-gradient(135deg,#fce7f3,#f472b6)', category: 'women', shopType: 'fulfilled', shippedFrom: 'Korea', sold: 7200, rating: 4.6, discount: 9 },
  { id: 'p008', title: 'Front Opening Nursing Bra Seamless Jelly Soft', price: 5.44, originalPrice: 6.62, emoji: '🤱', gradient: 'linear-gradient(135deg,#dcfce7,#86efac)', category: 'women', shopType: 'mall', shippedFrom: 'Singapore', sold: 4300, rating: 4.9, discount: 15 },
  { id: 'p009', title: 'Soft Cotton Women Mid Waist Brief Ladies', price: 2.59, originalPrice: 4.89, emoji: '🩲', gradient: 'linear-gradient(135deg,#fee2e2,#fca5a5)', category: 'women', shopType: 'preferred', shippedFrom: 'Mainland China', sold: 11000, rating: 4.7, discount: 39 },
  { id: 'p010', title: 'Joe Sir Boxer Shorts Body Shaper Panty High Waist', price: 4.89, originalPrice: 11.5, emoji: '🩳', gradient: 'linear-gradient(135deg,#e0e7ff,#a5b4fc)', category: 'women', shopType: 'preferred', shippedFrom: 'Mainland China', sold: 6100, rating: 4.5, discount: 57 },
  { id: 'p011', title: 'TCL 55" 4K Ultra HD Smart TV C6KS', price: 778.0, originalPrice: 1200.0, emoji: '📺', gradient: 'linear-gradient(135deg,#1e293b,#475569)', category: 'computers', shopType: 'mall', shippedFrom: 'Singapore', sold: 320, rating: 4.9, discount: 69, flash: true },
  { id: 'p012', title: 'Roborock Qrevo Pro Robot Vacuum Cleaner', price: 1049.0, originalPrice: 1900.0, emoji: '🤖', gradient: 'linear-gradient(135deg,#f1f5f9,#cbd5e1)', category: 'home-appliances', shopType: 'mall', shippedFrom: 'Singapore', sold: 210, rating: 4.8, discount: 74, flash: true },
  { id: 'p013', title: 'Dreame L10s Pro Ultra Robot Vacuum', price: 699.0, originalPrice: 1300.0, emoji: '🧹', gradient: 'linear-gradient(135deg,#e2e8f0,#94a3b8)', category: 'home-appliances', shopType: 'mall', shippedFrom: 'Singapore', sold: 480, rating: 4.7, discount: 82, flash: true },
  { id: 'p014', title: 'Enfagrow A+ Stage 3 Children Milk Powder 2.4kg', price: 140.45, originalPrice: 158.0, emoji: '🥛', gradient: 'linear-gradient(135deg,#fef9c3,#fde047)', category: 'food', shopType: 'mall', shippedFrom: 'Singapore', sold: 1900, rating: 4.9, discount: 8, flash: true },
  { id: 'p015', title: 'Enfamil A+ Stage 4 Children Milk Powder 1.8kg', price: 318.9, originalPrice: 362.0, emoji: '🍼', gradient: 'linear-gradient(135deg,#dbeafe,#60a5fa)', category: 'food', shopType: 'mall', shippedFrom: 'Singapore', sold: 1300, rating: 4.8, discount: 12, flash: true },
  { id: 'p016', title: 'Wireless Bluetooth Earbuds Pro Noise Cancelling', price: 29.9, originalPrice: 89.0, emoji: '🎧', gradient: 'linear-gradient(135deg,#111827,#374151)', category: 'mobile', shopType: 'fulfilled', shippedFrom: 'Mainland China', sold: 26000, rating: 4.6, discount: 66 },
  { id: 'p017', title: '20000mAh Fast Charging Power Bank', price: 18.8, originalPrice: 45.0, emoji: '🔋', gradient: 'linear-gradient(135deg,#dcfce7,#4ade80)', category: 'mobile', shopType: 'preferred', shippedFrom: 'Mainland China', sold: 31000, rating: 4.7, discount: 58 },
  { id: 'p018', title: 'Men Casual Cotton T-Shirt Short Sleeve', price: 9.9, originalPrice: 22.0, emoji: '👕', gradient: 'linear-gradient(135deg,#fee2e2,#f87171)', category: 'mens-wear', shopType: 'preferred', shippedFrom: 'Mainland China', sold: 17000, rating: 4.5, discount: 55 },
]

export const shippedFromOptions = ['Singapore', 'Mainland China', 'Korea', 'Indonesia']

export const shopTypeOptions: { value: ShopType; label: string }[] = [
  { value: 'mall', label: 'Shopee Mall' },
  { value: 'fulfilled', label: 'Fulfilled by Shopee' },
  { value: 'preferred', label: 'Shopee Preferred' },
]

export function getProductById(id: string | undefined): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getCategoryById(id: string | undefined): Category | undefined {
  return categories.find((c) => c.id === id)
}
