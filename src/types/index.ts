/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ThemeMode = 'store' | 'dashboard';
export type LayoutMode = 'split' | 'store' | 'dashboard';

export type SoundType = 'success' | 'notification' | 'checkout' | 'achievement' | 'warning' | 'click' | 'hover';

export interface SoundPreferences {
  muted: boolean;
  volume: number; // 0.0 to 1.0
}

export type Role = 'customer' | 'admin' | 'warehouse_manager' | 'sales_rep' | 'analyst';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  module: 'Storefront' | 'Dashboard' | 'Warehouse' | 'CRM' | 'Analytics' | 'System';
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
}

export interface AppState {
  user: UserSession | null;
  theme: ThemeMode;
  layoutMode: LayoutMode;
  currentRoute: string;
  storeRoute: string;
  dashboardRoute: string;
  soundPreferences: SoundPreferences;
  notifications: AppNotification[];
  systemLogs: SystemLog[];
  cartCount: number;
}

export interface RouteConfig {
  id: string;
  path: string;
  label: string;
  layout: ThemeMode;
  rolesAllowed: Role[];
  icon: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  priceOffset: number;
  stock: number;
  specs: Record<string, string>;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  rating: number;
  stock: number;
  image: string;
  images: string[];
  specs: Record<string, string>;
  reviewsCount: number;
  discount: number; // e.g., 10 for 10%
  badge?: string; // e.g., "HOT DEAL", "NEW", "LIMITED"
  model3dAvailable?: boolean;
  isArchived?: boolean;
  brand: string;
  warrantyYears: number;
  deliveryDaysEstimate: number;
  variants?: ProductVariant[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedVariant?: string;
}

export interface OrderTimeline {
  status: string;
  title: string;
  description: string;
  timestamp: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  timeline: OrderTimeline[];
  shippingAddress: string;
  paymentMethod: string;
  trackingNumber?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  content: string;
  date: string;
  verified: boolean;
  approved: boolean;
  likes: number;
  photoUrl?: string;
  videoUrl?: string;
}

export interface Coupon {
  code: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minPurchase: number;
  isActive: boolean;
  expiresAt: string;
}

export interface PromoBanner {
  title: string;
  subtitle: string;
  bgGradient: string;
  ctaText: string;
  discountCode?: string;
  expiryHours: number;
}

export interface TicketMessage {
  sender: 'customer' | 'agent';
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  customerName: string;
  subject: string;
  status: 'open' | 'pending' | 'resolved';
  messages: TicketMessage[];
  lastUpdate: string;
}

export interface RegisteredDevice {
  id: string;
  productName: string;
  serialNumber: string;
  registrationDate: string;
  warrantyExpires: string;
}

export interface RepairBooking {
  id: string;
  deviceName: string;
  issue: string;
  preferredDate: string;
  status: 'pending' | 'scheduled' | 'completed' | 'cancelled';
}

export interface UserProfile {
  addresses: { id: string; label: string; line: string }[];
  paymentMethods: { id: string; brand: string; last4: string }[];
  rewardsPoints: number;
  referralCode: string;
  referralsCount: number;
  giftCards: { id: string; code: string; balance: number }[];
}
