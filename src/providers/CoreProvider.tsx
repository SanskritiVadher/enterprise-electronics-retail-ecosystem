/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { 
  AppState, 
  UserSession, 
  ThemeMode, 
  LayoutMode,
  SoundPreferences, 
  AppNotification, 
  SystemLog, 
  Role, 
  RouteConfig,
  Product,
  Order,
  Review,
  Coupon,
  PromoBanner,
  SupportTicket,
  CartItem,
  RegisteredDevice,
  RepairBooking,
  UserProfile
} from '../types';
import { soundEngine } from '../lib/soundEngine';
import { ROUTES, getRouteById } from '../lib/router';

export interface CoreContextType extends AppState {
  setUser: (user: UserSession | null) => void;
  setTheme: (theme: ThemeMode) => void;
  navigateTo: (routeId: string) => void;
  updateSoundPreferences: (prefs: Partial<SoundPreferences>) => void;
  addNotification: (title: string, message: string, type?: AppNotification['type']) => void;
  dismissNotification: (id: string) => void;
  addSystemLog: (module: SystemLog['module'], level: SystemLog['level'], message: string) => void;
  incrementCart: () => void;
  resetCart: () => void;

  // Products CRUD & Bulk
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  duplicateProduct: (id: string) => void;
  deleteProduct: (id: string) => void;
  bulkAdjustPrices: (percent: number) => void;
  bulkAdjustStock: (amount: number) => void;

  // Cart Management
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, variantId?: string) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateCartQty: (productId: string, quantity: number, variantId?: string) => void;
  checkoutCart: (shippingAddress: string, paymentMethod: string) => void;

  // Order Fulfillment pipeline
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  updateOrderStatus: (id: string, status: Order['status']) => void;

  // Reviews
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  addReview: (productId: string, rating: number, author: string, content: string) => void;
  approveReview: (reviewId: string) => void;

  // Coupons
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  activeCoupon: Coupon | null;
  applyCouponCode: (code: string) => boolean;

  // Support
  supportTickets: SupportTicket[];
  createTicket: (subject: string, message: string) => void;
  addTicketMessage: (ticketId: string, text: string, sender: 'customer' | 'agent') => void;

  // Customer account modules
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  compareList: string[];
  toggleCompare: (id: string) => void;
  browsingHistory: string[];
  addToHistory: (id: string) => void;
  registeredDevices: RegisteredDevice[];
  registerDevice: (productName: string, serial: string) => void;
  repairBookings: RepairBooking[];
  bookRepair: (deviceName: string, issue: string, preferredDate: string) => void;
  userProfile: UserProfile;

  // Demo presentation engine
  demoActive: boolean;
  setDemoActive: (active: boolean) => void;
  demoStats: { visitors: number; ordersToday: number; totalRevenue: number };

  // Current Active Banners
  promoBanner: PromoBanner;
  setPromoBanner: (banner: PromoBanner) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;

  // Split-screen Layout Mode setters
  setLayoutMode: (mode: LayoutMode) => void;
  setStoreRoute: (routeId: string) => void;
  setDashboardRoute: (routeId: string) => void;
}

const CoreContext = createContext<CoreContextType | undefined>(undefined);

const DEFAULT_USERS: Record<Role, UserSession> = {
  customer: { id: 'usr-1', name: 'Sanskriti Wadher', email: 'wadhersanskriti@gmail.com', role: 'customer' },
  admin: { id: 'usr-2', name: 'Alexander Sterling', email: 'sterling@enterprise.com', role: 'admin' },
  warehouse_manager: { id: 'usr-3', name: 'Marcus Vance', email: 'vance@enterprise.com', role: 'warehouse_manager' },
  sales_rep: { id: 'usr-4', name: 'Elena Rostova', email: 'rostova@enterprise.com', role: 'sales_rep' },
  analyst: { id: 'usr-5', name: 'Kenji Sato', email: 'sato@enterprise.com', role: 'analyst' },
};

// Initial Mock Electronics Catalog
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Sunset Quantum Fold Phone Pro',
    category: 'Flagship Mobile',
    brand: 'SUNSET',
    price: 1899,
    description: 'The pinnacle of handheld engineering. Fusing space graphite dual-hinge folding design, 120Hz liquid dynamics, and custom 48.0 kHz native sound spatial engines.',
    rating: 4.8,
    reviewsCount: 124,
    stock: 42,
    discount: 10,
    badge: 'FLAGSHIP',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    ],
    specs: {
      Display: '7.8" Foldable Dynamic AMOLED 2X, 120Hz',
      Processor: 'Quantum Core Gen 5 Extreme',
      Memory: '16GB LPDDR5X',
      Storage: '512GB UFS 4.1',
      Battery: '5000 mAh Dual-Cell High-Density'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 2,
    model3dAvailable: true,
    variants: [
      { id: 'v1-1', name: 'Carbon Graphite (512GB)', priceOffset: 0, stock: 25, specs: { Storage: '512GB' } },
      { id: 'v1-2', name: 'Satin Titanium (1TB)', priceOffset: 300, stock: 17, specs: { Storage: '1TB' } }
    ]
  },
  {
    id: 'prod-2',
    name: 'Horizon AeroGlass HUD Eyewear',
    category: 'Augmented Wearables',
    brand: 'HORIZON',
    price: 899,
    description: 'Immersive augmented visual HUD glasses projecting floating 3D browser viewports and telemetry dashboards with absolute zero optic strain.',
    rating: 4.6,
    reviewsCount: 48,
    stock: 15,
    discount: 0,
    badge: 'NEW RELEASE',
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600'
    ],
    specs: {
      Optics: 'Waveguide Holographic micro-LED, 4000 nits',
      Resolution: '2K Per Eye Stereoscopic Display',
      Sensor: 'Spatial IMU, Quad Infra-Red Hand Tracking',
      Acoustic: 'Bone Conduction Spatial Transducers'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 3,
    model3dAvailable: true
  },
  {
    id: 'prod-3',
    name: 'Sunset Binaural Pro-Buds 3D',
    category: 'Audio Transducers',
    brand: 'SUNSET',
    price: 299,
    description: 'Active noise cancelling earphones leveraging mathematical wave cancelation algorithms and carbon-nanotube resonance diaphragms.',
    rating: 4.9,
    reviewsCount: 236,
    stock: 120,
    discount: 15,
    badge: 'BEST SELLER',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600'
    ],
    specs: {
      Drivers: '11mm Liquid-Polymer Carbon Nanotube',
      Frequency: '4Hz - 45kHz Professional Grade',
      ANC: 'Adaptive AI hybrid feed-forward up to -48dB',
      Connectivity: 'Bluetooth 5.4 Ultra-Low-Latency LE'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 1
  },
  {
    id: 'prod-4',
    name: 'Zenith Holographic Desktop Dome',
    category: 'Display Synthesizers',
    brand: 'ZENITH',
    price: 2499,
    description: 'A masterpiece workstation display. Casts high-definition floating three-dimensional holographic layouts, diagrams, and administrative telemetry grids right above your desk.',
    rating: 4.7,
    reviewsCount: 19,
    stock: 8,
    discount: 5,
    badge: 'LIMITED EDITION',
    image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=600'
    ],
    specs: {
      Projector: 'Gaseous Laser Hologram Synthesizer',
      FrameRate: '90Hz Spatial Tracking Refresh',
      Interface: 'Haptic Touch air gestures with ultrasonic haptic feedback'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 5,
    model3dAvailable: true
  },
  {
    id: 'prod-5',
    name: 'Apex Titan Workspace Studio',
    category: 'Enterprise Hardware',
    brand: 'APEX',
    price: 3499,
    description: 'An expansive dual-display designer desk module combining folding micro-LED touch matrices, fluid gesture bars, and high-frequency tactile input pads.',
    rating: 4.9,
    reviewsCount: 32,
    stock: 5,
    discount: 0,
    badge: 'ENTERPRISE ONLY',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&q=80&w=600'
    ],
    specs: {
      Display: 'Main 32" Fluid micro-LED + Base 16" Touch interface',
      Processor: 'Dual Xenon AI Neural Matrix Accelerator',
      Chassis: 'Mill-grade Anodized Space Magnesium Alloys'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 7
  },
  {
    id: 'prod-6',
    name: 'Horizon BioSens Neuro-Ring',
    category: 'Augmented Wearables',
    brand: 'HORIZON',
    price: 349,
    description: 'Sleek smart band in ring form. Reads autonomic metrics, neural focus thresholds, and oxygen flow rates directly from capillary layers.',
    rating: 4.5,
    reviewsCount: 22,
    stock: 35,
    discount: 0,
    badge: 'NEW TREND',
    image: 'https://images.unsplash.com/photo-1613409049955-22418c763aa3?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1613409049955-22418c763aa3?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Material: 'Medical Graphene Composite',
      Battery: '7-Day Solid State Battery Core',
      Waterproof: 'ATM 10 Submersion Protection'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-7',
    name: 'Sunset Prism Fold Lite',
    category: 'Flagship Mobile',
    brand: 'SUNSET',
    price: 1299,
    description: 'Ultra-thin horizontal-fold phone utilizing dynamic color-shifting light-diffraction backplates and high-performance dual-lens imaging stacks.',
    rating: 4.7,
    reviewsCount: 37,
    stock: 22,
    discount: 15,
    badge: 'PROMO ACTIVE',
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Display: '6.7" Dynamic OLED 90Hz Display',
      Processor: 'Quantum Core Gen 4 Silicon',
      Storage: '256GB High Speed'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-8',
    name: 'Apex Drone Guard Air',
    category: 'Smart Home IoT',
    brand: 'APEX',
    price: 799,
    description: 'Autonomous indoor security quadcopter. Sweeps physical rooms silently with LiDAR sensors to create dynamic 3D safety logs in active storage.',
    rating: 4.4,
    reviewsCount: 15,
    stock: 14,
    discount: 0,
    badge: 'LIMITED COPIES',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Sensor: 'Solid-State LiDAR Range Mapper',
      FlightTime: '45-minute continuous hovering cycle',
      Integrations: 'Home HUD Hub synced directly'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 4
  },
  {
    id: 'prod-9',
    name: 'Zenith Quantum Core Drive',
    category: 'Enterprise Hardware',
    brand: 'ZENITH',
    price: 499,
    description: 'Portable supercomputer storage module implementing active solid-state cryo-cooling buffers and biometric enterprise validation protocols.',
    rating: 4.9,
    reviewsCount: 8,
    stock: 18,
    discount: 0,
    badge: 'RECOMMENDED',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Capacity: '8TB Non-Volatile Memory Array',
      Speed: 'Up to 12.5 GB/s concurrent routing bandwidth',
      Security: 'Active AES-GCM 1024-bit physical engine'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-10',
    name: 'Horizon Atmos Air Purifier',
    category: 'Smart Home IoT',
    brand: 'HORIZON',
    price: 599,
    description: 'Whisper-quiet air purification column integrating dynamic carbon-ion filtration blocks and physical particulate counter tracking screens.',
    rating: 4.6,
    reviewsCount: 33,
    stock: 25,
    discount: 10,
    badge: 'ECO CHOICE',
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Filtration: 'HEPA 14 Bio-Static Shielding',
      NoiseLevel: 'Ultra Silent 18dB in night loop',
      IoTRegistry: 'Sunset SmartHome Node compatible'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-11',
    name: 'Sunset SoundBar 360 Beam',
    category: 'Audio Transducers',
    brand: 'SUNSET',
    price: 699,
    description: 'Sleek acoustic cylindrical bar. Directs customizable sound waves off architecture bounds to create immersive 3D spatial environments.',
    rating: 4.8,
    reviewsCount: 61,
    stock: 40,
    discount: 5,
    badge: 'POPULAR',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600'],
    specs: {
      PowerOutput: '450 Watts Pure Acoustic Stream',
      Transducers: '8x Neodymium array with custom sub-resonator',
      Calibration: 'Auto Space mapping room diagnostic'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-12',
    name: 'Zenith LightField Pro-Wall',
    category: 'Display Synthesizers',
    brand: 'ZENITH',
    price: 4999,
    description: 'Architectural display modules. Seamless glass frames stack into huge high-density screens with realistic depth field projection.',
    rating: 4.9,
    reviewsCount: 5,
    stock: 3,
    discount: 0,
    badge: 'VIP PRODUCT',
    image: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&q=80&w=600'],
    specs: {
      DisplayType: 'Micro-LED LightField Synthesis',
      Brightness: '8000 nits Peak Calibration range',
      BezelWidth: '0.05 mm zero-gap mounting grid'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 10
  },
  {
    id: 'prod-13',
    name: 'Apex KeyPad Haptic Pro',
    category: 'Enterprise Hardware',
    brand: 'APEX',
    price: 399,
    description: 'Fully custom mechanical split key interface featuring dynamic physical haptic modules and individual programmable OLED macro screens.',
    rating: 4.7,
    reviewsCount: 42,
    stock: 30,
    discount: 0,
    badge: 'DESIGNER PICK',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Switches: 'Magnetic Induction analogue custom linear caps',
      Structure: 'Milled Aerospace Carbon frame base',
      Latency: '0.125 ms native USB polling rate'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-14',
    name: 'Horizon Pulse Health Band',
    category: 'Augmented Wearables',
    brand: 'HORIZON',
    price: 249,
    description: 'Advanced fitness monitor band projecting active color-coded bio-stat screens onto your skin using a skin-safe micro-projector.',
    rating: 4.3,
    reviewsCount: 29,
    stock: 65,
    discount: 15,
    badge: 'ACTIVE GEAR',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Sensor: 'Spectral Photoplethysmography sensor array',
      Projection: 'Safe laser pico HUD skin lens',
      Battery: '12 Days under standard operational cycle'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 1
  },
  {
    id: 'prod-15',
    name: 'Sunset Solar Charge Tile',
    category: 'Smart Home IoT',
    brand: 'SUNSET',
    price: 150,
    description: 'Ultra-thin workspace tile with high-efficiency photovoltaic receptors, converting ambient LED light into safe magnetic desk power.',
    rating: 4.6,
    reviewsCount: 12,
    stock: 80,
    discount: 0,
    badge: 'EFFICIENT',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600'],
    specs: {
      PowerEfficiency: '28.4% high-index photovoltaic conversion',
      Output: '45W continuous wireless power field',
      Structure: 'Impact-resistant Tempered Graphene glass'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-16',
    name: 'Apex Focus Visor VR',
    category: 'Augmented Wearables',
    brand: 'APEX',
    price: 1499,
    description: 'Premium virtual reality helm integrating 8K visual lenses and high-resolution spatial tracking to create an isolated personal focus workspace.',
    rating: 4.8,
    reviewsCount: 16,
    stock: 9,
    discount: 0,
    badge: 'PREMIUM TECH',
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Optics: 'Dual 4K micro-OLED high-definition lenses',
      RefreshRate: '144Hz high-speed visual stream',
      Weight: '280g carbon fiber lightweight body'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-17',
    name: 'Zenith Wave Sound System',
    category: 'Audio Transducers',
    brand: 'ZENITH',
    price: 2999,
    description: 'Breathtaking standing speakers cast in specialized dense acoustic stone, ensuring absolute isolation and rich, resonance-free bass.',
    rating: 4.9,
    reviewsCount: 11,
    stock: 4,
    discount: 0,
    badge: 'COLLECTOR ITEM',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600'],
    specs: {
      ResponseRange: '12Hz - 55kHz reference grade signal',
      Cabinet: 'Composite granite acoustic vibration isolation',
      Inputs: 'Fiber Optic digital stream + Analogue balanced XLR'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 6
  },
  {
    id: 'prod-18',
    name: 'Horizon Lumina Panel Pro',
    category: 'Smart Home IoT',
    brand: 'HORIZON',
    price: 199,
    description: 'Sleek hexagonal panels featuring circadian frequency calibration, shifting room hues to support productive and deep relaxation cycles.',
    rating: 4.5,
    reviewsCount: 54,
    stock: 90,
    discount: 0,
    badge: 'TOP SELLER',
    image: 'https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&q=80&w=600'],
    specs: {
      LuminousFlux: '1200 lumens per individual panel',
      Colors: '16.7 Million spectrum shades + full White gamut',
      Control: 'Direct Wi-Fi / Sunset IoT automation synced'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-19',
    name: 'Sunset Edge Compute Node',
    category: 'Enterprise Hardware',
    brand: 'SUNSET',
    price: 1199,
    description: 'Local edge compute unit designed for home security and private smart-contract data networks, featuring active hardware firewalls.',
    rating: 4.8,
    reviewsCount: 14,
    stock: 12,
    discount: 5,
    badge: 'SECURITY ESSENTIAL',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Processor: '64-Core secure encryption hardware engine',
      RAM: '32GB Error-Correcting Code DDR5 memory',
      Storage: '2TB enterprise self-encrypting SSD'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-20',
    name: 'Apex Cyber Security Key',
    category: 'Enterprise Hardware',
    brand: 'APEX',
    price: 129,
    description: 'Extremely durable hardware key featuring active on-board cryptographic validation and integrated biometric fingerprint scanner.',
    rating: 4.7,
    reviewsCount: 104,
    stock: 150,
    discount: 0,
    badge: 'BEST SECURITY',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600'],
    specs: {
      SecurityStandard: 'FIDO2 certified physical hardware validator',
      Scanner: 'Active thermal fingerprint scanner array',
      Chassis: 'Military Grade Titanium hermetic shell'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 1
  },
  {
    id: 'prod-21',
    name: 'Zenith Liquid Chill Rig',
    category: 'Enterprise Hardware',
    brand: 'ZENITH',
    price: 899,
    description: 'Intelligent computer coolant loop. Features dynamic fluid temperature tracking and micro-pump calibration for completely silent computing.',
    rating: 4.6,
    reviewsCount: 19,
    stock: 20,
    discount: 0,
    badge: 'CHILL COPIES',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=600'],
    specs: {
      CoolantCapacity: '1.2 Liters high-thermal-index formulation',
      Sensor: 'Precision flow meter + dual micro thermistors',
      Fans: '3x Silent electromagnetic levitation fans'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-22',
    name: 'Horizon Vision Cam 8K',
    category: 'Smart Home IoT',
    brand: 'HORIZON',
    price: 449,
    description: 'Comprehensive home monitor camera. Captures full 8K panoramas and builds active physical room maps for advanced spatial security.',
    rating: 4.5,
    reviewsCount: 28,
    stock: 45,
    discount: 10,
    badge: '8K STREAM',
    image: 'https://images.unsplash.com/photo-1552055265-86ab82a8e620?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1552055265-86ab82a8e620?auto=format&fit=crop&q=80&w=600'],
    specs: {
      SensorResolution: '8K active pixels with dynamic wide focus',
      NightVision: 'High-power infrared laser range projection',
      Encryption: 'End-to-End secure streaming'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-23',
    name: 'Sunset Hydra-Charge Stand',
    category: 'Smart Home IoT',
    brand: 'SUNSET',
    price: 119,
    description: 'Elegant magnetic charging stand that fuels your phone, watch, and buds simultaneously while cooling them with internal micro-fans.',
    rating: 4.7,
    reviewsCount: 93,
    stock: 75,
    discount: 0,
    badge: 'CONVENIENT',
    image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=600'],
    specs: {
      ChargeRating: '15W wireless phone field + 5W watch + 5W buds',
      Cooling: 'Integrated silent mag-lev airflow fan',
      Weight: '450g heavy solid zinc weighted stability base'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 1
  },
  {
    id: 'prod-24',
    name: 'Apex NeuroHeadset Focus',
    category: 'Augmented Wearables',
    brand: 'APEX',
    price: 599,
    description: 'High-fidelity brain sensing headband. Uses active EEG sensors to monitor focus and help guide deep productive flow-states.',
    rating: 4.8,
    reviewsCount: 31,
    stock: 16,
    discount: 0,
    badge: 'BIO-INTELLIGENT',
    image: 'https://images.unsplash.com/photo-1617791160505-6f006e121980?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1617791160505-6f006e121980?auto=format&fit=crop&q=80&w=600'],
    specs: {
      EEGChannels: '16x Gold-plated bio-sensing node rings',
      Connectivity: 'Bluetooth 5.3 Low-energy encryption profile',
      AppIntegrations: 'Direct spatial sound sync'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-25',
    name: 'Zenith Spatial Pods Air',
    category: 'Audio Transducers',
    brand: 'ZENITH',
    price: 199,
    description: 'Comfortable air-conduction audio pods, projecting clear spatial sound directly into your ears while keeping you aware of your environment.',
    rating: 4.4,
    reviewsCount: 42,
    stock: 85,
    discount: 0,
    badge: 'FITNESS FAVORITE',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600'],
    specs: {
      AcousticType: 'Air-conduction spatial sound projector',
      WaterResistance: 'IP67 dust and sweat-proof enclosure',
      BatteryTotal: '36 Hours complete with custom charge module'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-26',
    name: 'Horizon AeroTab Fold',
    category: 'Flagship Mobile',
    brand: 'HORIZON',
    price: 1599,
    description: 'Expansive foldable designer tablet. Opens twice into a paper-thin widescreen canvas, perfect for schematics and illustration.',
    rating: 4.8,
    reviewsCount: 14,
    stock: 7,
    discount: 5,
    badge: 'DESIGNER BEST',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600'],
    specs: {
      DisplaySize: '12.4" Triple-folding dynamic fluid screen',
      Resolution: '3K Ultra wide display with active stylus',
      MemoryCapacity: '24GB high-bandwidth RAM stream'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 4
  },
  {
    id: 'prod-27',
    name: 'Sunset TrackPad Fluid Haptic',
    category: 'Enterprise Hardware',
    brand: 'SUNSET',
    price: 189,
    description: 'Sleek glass trackpad mimicking mechanical physical textures and materials perfectly through active magnetic haptic feedback engines.',
    rating: 4.6,
    reviewsCount: 22,
    stock: 50,
    discount: 0,
    badge: 'ELEGANT WORK',
    image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Surface: 'Chemically etched acid-matte satin glass sheet',
      Feedback: 'Linear electromagnetic force-actuator core',
      Connectivity: 'Bluetooth LE + secure USB-C connection'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-28',
    name: 'Apex Graphene Sleeve Cover',
    category: 'Smart Home IoT',
    brand: 'APEX',
    price: 79,
    description: 'Ultra-light laptop sleeve woven with graphene fibers, ensuring superior thermal protection and extreme physical impact shield.',
    rating: 4.5,
    reviewsCount: 78,
    stock: 120,
    discount: 10,
    badge: 'PROTECTIVE',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600'],
    specs: {
      Material: 'Graphene composite ballistics nylon blend',
      ThermalRating: 'Withstands up to 250 degrees celsius ambient',
      Weight: 'Only 145 grams zero-bulk footprint'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-29',
    name: 'Zenith Quantum Desktop Node',
    category: 'Enterprise Hardware',
    brand: 'ZENITH',
    price: 5999,
    description: 'Personal computational powerhouse, combining local neural processing arrays and liquid-helium tubes for unparalleled compiling speed.',
    rating: 5.0,
    reviewsCount: 2,
    stock: 2,
    discount: 0,
    badge: 'CROWN JEWEL',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=600'],
    specs: {
      ProcessorType: '128-Core Cryo Quantum-Core accelerator',
      SystemMemory: '128GB Unified HBM3 RAM at 4.2TB/s',
      SecurityChassis: 'Integrated automated security lock mechanism'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 7
  },
  {
    id: 'prod-30',
    name: 'Horizon Smart Glass Cup',
    category: 'Smart Home IoT',
    brand: 'HORIZON',
    price: 99,
    description: 'Elegant titanium cup syncing with active health profiles. Tracks hydration levels and matches ideal hot/cold liquid profiles.',
    rating: 4.4,
    reviewsCount: 65,
    stock: 200,
    discount: 0,
    badge: 'DAILY ESSENTIAL',
    image: 'https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&q=80&w=600'],
    specs: {
      CapacitySize: '450 ml double-wall vacuum insulated',
      BatteryLife: '14 Days standard on micro solar charge',
      Sensing: 'Fluid volumetric + temperature tracking index'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-31',
    name: 'Zenith Catalyst Mechanical Keyboard',
    category: 'Computer Accessories',
    brand: 'ZENITH',
    price: 249,
    description: 'Aircraft-grade aluminum mechanical keyboard with hot-swappable magnetic linear switches and customized dampening foam layers for acoustic bliss.',
    rating: 4.9,
    reviewsCount: 142,
    stock: 45,
    discount: 5,
    badge: 'PRO ACCESSORY',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600'],
    specs: {
      SwitchType: 'Zenith Magnetic Linear Switches',
      Keycaps: 'Double-shot PBT Cherry Profile',
      Connectivity: 'Ultra-low latency 2.4Ghz + Bluetooth 5.1 + Type-C',
      BatteryLife: 'Up to 200 hours RGB disabled'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-32',
    name: 'Horizon Lumina Mirrorless Camera',
    category: 'Optics & Imaging',
    brand: 'HORIZON',
    price: 2499,
    description: 'Flagship full-frame mirrorless camera equipped with a high-density back-illuminated sensor, 5-axis IBIS, and real-time AI subject tracking.',
    rating: 4.8,
    reviewsCount: 34,
    stock: 12,
    discount: 0,
    badge: 'CINEMATIC',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600'],
    specs: {
      SensorType: '45.7MP Full-Frame Back-Illuminated CMOS',
      VideoResolution: '8K UHD at 60fps 10-bit Raw internal',
      Autofocus: '993-point phase detection hybrid autofocus system',
      Stabilization: 'Up to 6.5 stops in-body image stabilization'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 4
  },
  {
    id: 'prod-33',
    name: 'Aero Spectra 4K Creator Monitor',
    category: 'Displays',
    brand: 'AERO',
    price: 899,
    description: 'Professional color-grading 32-inch monitor featuring dynamic Quantum-Dot illumination, 100% Adobe RGB spectrum, and dual Thunderbolt 4 hubs.',
    rating: 4.7,
    reviewsCount: 56,
    stock: 22,
    discount: 10,
    badge: 'CREATOR EDITION',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600'],
    specs: {
      DisplaySize: '32-inch Quantum-Dot IPS Panel',
      Resolution: '3840 x 2160 pixels Ultra HD 4K',
      Brightness: 'HDR 1000 nits peak luminance',
      ColorAccuracy: 'Delta E < 1.0 color uniformity standard'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-34',
    name: 'Apex VoltGraphene Power Bank',
    category: 'Power Accessories',
    brand: 'APEX',
    price: 129,
    description: 'Revolutionary graphene-composite battery pack delivering 140W bi-directional power. Fully charges itself in just 35 minutes.',
    rating: 4.6,
    reviewsCount: 115,
    stock: 140,
    discount: 0,
    badge: 'FAST CHARGE',
    image: 'https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?auto=format&fit=crop&q=80&w=600'],
    specs: {
      CapacitySize: '25,000 mAh Graphene-Composite Cell Array',
      MaxOutput: 'Single port 140W Power Delivery 3.1 standard',
      InputPort: 'Supports up to 100W power fast recharge',
      Dimensions: 'Compact pocketable high-density structure'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-35',
    name: 'Apex MeshGuard WiFi 7 System',
    category: 'Network Systems',
    brand: 'APEX',
    price: 349,
    description: 'Multi-node high-security mesh network router system running next-gen WiFi 7 protocols, blanket covering 6,000 sq ft in high-speed low-ping air.',
    rating: 4.5,
    reviewsCount: 42,
    stock: 18,
    discount: 15,
    badge: 'ULTRA SPEED',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600'],
    specs: {
      StandardType: 'WiFi 7 Tri-Band BE19000 speeds setup',
      CoverageArea: 'Up to 6000 square feet with 3 included nodes',
      SecurityType: 'WPA3 Enterprise level encrypted firewall protection',
      EthernetPorts: 'Each node hosts dual 10Gbps high-bandwidth ports'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-36',
    name: 'Sunset Cinema-OLED TV 4K',
    category: 'Televisions',
    brand: 'SUNSET',
    price: 1999,
    description: 'Immersive OLED television leveraging real-time quantum pixel scaling, deep-infinite black levels, and native 144Hz ultra esports mode.',
    rating: 4.9,
    reviewsCount: 88,
    stock: 8,
    discount: 10,
    badge: 'LIMITED EDITION',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600'],
    specs: {
      ScreenSize: '65-inch Self-illuminating OLED matrix',
      RefreshRate: 'True 144Hz with AMD FreeSync Premium Pro support',
      Acoustics: '80W 4.2.2 Channel spatial surround sound panel',
      Platform: 'SunsetOS custom hub with dynamic workspace mirrors'
    },
    warrantyYears: 3,
    deliveryDaysEstimate: 5
  },
  {
    id: 'prod-37',
    name: 'Horizon RiftVR Spatial Headset',
    category: 'VR Headsets',
    brand: 'HORIZON',
    price: 1199,
    description: 'Ultra-light high-fidelity virtual reality headset, with dual micro-OLED displays, active spatial audio, and high-frequency hand tracking.',
    rating: 4.6,
    reviewsCount: 29,
    stock: 14,
    discount: 0,
    badge: 'NEXT-GEN VR',
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=600'],
    specs: {
      DisplayTech: 'Dual micro-OLED 4K resolution displays per eye',
      RefreshRate: 'Super smooth 90Hz to 120Hz dynamic adaptive range',
      TrackingSystem: '6-DoF inside-out spatial camera tracking sensor',
      Controls: 'Includes dual ergonomic tactile force-feedback sticks'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 3
  },
  {
    id: 'prod-38',
    name: 'Zenith Quantum Precision Mouse',
    category: 'Computer Accessories',
    brand: 'ZENITH',
    price: 149,
    description: 'Ergonomic ultra-light gaming mouse. Housing an advanced 30,000 DPI optical sensor, optical switches, and carbon-fiber exoskeleton chassis.',
    rating: 4.8,
    reviewsCount: 165,
    stock: 80,
    discount: 15,
    badge: 'PRO CHOICE',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=600'],
    specs: {
      SensorType: 'Apex-Precision 30K High-Speed Optical Sensor',
      WeightSpecs: 'Extreme lightweight carbon body - only 49 grams',
      SwitchesType: 'Ultra-crisp 90M Click Optical Micro Switches',
      PollingRate: 'True 8000Hz ultra-polling wireless receiver connection'
    },
    warrantyYears: 2,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-39',
    name: 'Apex SpeedRacer NVMe SSD 4TB',
    category: 'Storage Devices',
    brand: 'APEX',
    price: 189,
    description: 'Next-gen PCIe Gen 5 SSD offering breathtaking read speeds up to 14,500 MB/s, protected by custom thick-grooved thermal fins.',
    rating: 4.7,
    reviewsCount: 74,
    stock: 90,
    discount: 5,
    badge: 'SUPER SPEED',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=600'],
    specs: {
      InterfaceType: 'PCIe Gen 5 x4 NVMe M.2 2280 form factor',
      ReadWriteSpeeds: 'Up to 14,500MB/s Read & 12,000MB/s Sequential Write',
      HeatDissipation: 'Includes premium finned heat-sink aluminum block',
      WriteEndurance: '3000 TBW solid enterprise grade long-term write cycle'
    },
    warrantyYears: 5,
    deliveryDaysEstimate: 2
  },
  {
    id: 'prod-40',
    name: 'Sunset Smart Hub Spatial Speaker',
    category: 'Smart Home IoT',
    brand: 'SUNSET',
    price: 199,
    description: 'Advanced spatial home speaker syncing as an IoT orchestrator. Fusing dual 20W subwoofers and native AI spatial voice calibrations.',
    rating: 4.5,
    reviewsCount: 92,
    stock: 110,
    discount: 0,
    badge: 'HOME INSPIRED',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600'],
    specs: {
      AudioDrivers: 'Dual 20W active woofers + dual high frequency tweeters',
      VoiceAssistant: 'Integrated on-board neural voice assistant system',
      SmartHubTech: 'Hosts onboard Zigbee + Thread router hardware node',
      Connectivity: 'WiFi 6e dual band + high latency Bluetooth 5.3'
    },
    warrantyYears: 1,
    deliveryDaysEstimate: 2
  }
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    author: 'Elena Rostova',
    rating: 5,
    content: 'The structural finish is breathtaking. No delay, instant mechanical fold response, and the acoustic response makes operating feel ultra premium.',
    date: '2026-07-18',
    verified: true,
    approved: true,
    likes: 24,
    photoUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    author: 'Kenji Sato',
    rating: 4,
    content: 'Extremely high bandwidth. Speeds inside our local ERP clusters are unmatched. The bone-conduction secondary channels are useful.',
    date: '2026-07-15',
    verified: true,
    approved: true,
    likes: 8
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    author: 'Marcus Vance',
    rating: 5,
    content: 'Changed how we coordinate logistics. The HUD maps overlays are accurate within centimeters. Absolute asset for warehouse indexing.',
    date: '2026-07-10',
    verified: true,
    approved: true,
    likes: 15
  },
  {
    id: 'rev-4',
    productId: 'prod-1',
    author: 'Arthur Dent',
    rating: 1,
    content: 'Folded it once and it got sucked into a local spacetime wormhole. Highly unstable space graphite!',
    date: '2026-07-19',
    verified: false,
    approved: false, // Pending moderation!
    likes: 0
  }
];

const INITIAL_COUPONS: Coupon[] = [
  { code: 'SUNSET10', discountType: 'percent', discountValue: 10, minPurchase: 100, isActive: true, expiresAt: '2027-01-01' },
  { code: 'FLASH50', discountType: 'percent', discountValue: 50, minPurchase: 500, isActive: true, expiresAt: '2026-12-31' },
  { code: 'ENTERPRISE', discountType: 'fixed', discountValue: 200, minPurchase: 1000, isActive: true, expiresAt: '2027-07-20' }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-3482',
    customerName: 'Sanskriti Wadher',
    email: 'wadhersanskriti@gmail.com',
    items: [
      { productId: 'prod-3', name: 'Sunset Binaural Pro-Buds 3D', price: 299, quantity: 1, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=150' }
    ],
    total: 299,
    date: '2026-07-20 08:30',
    status: 'shipped',
    shippingAddress: '742 Platinum Boulevard, Tech District, SF',
    paymentMethod: 'Sunset Pay Vault (Ending *9042)',
    trackingNumber: 'SNST-9032-XPL',
    timeline: [
      { status: 'pending', title: 'Order Submitted', description: 'Encrypted transaction verified in ledger.', timestamp: '2026-07-20 08:30' },
      { status: 'confirmed', title: 'Payment Confirmed', description: 'Smart contract escrow validated successfully.', timestamp: '2026-07-20 08:32' },
      { status: 'packed', title: 'Device Prepared', description: 'Device verified, packaged inside acoustic-sealed shock shield.', timestamp: '2026-07-20 08:45' },
      { status: 'shipped', title: 'Dispatched Logistics', description: 'Handed to Hyperion Air Drone for rapid routing.', timestamp: '2026-07-20 09:12' }
    ]
  },
  {
    id: 'ord-3481',
    customerName: 'Aria Sterling',
    email: 'aria@sterling.io',
    items: [
      { productId: 'prod-1', name: 'Sunset Quantum Fold Phone Pro', price: 1899, quantity: 1, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=150' },
      { productId: 'prod-2', name: 'Horizon AeroGlass HUD Eyewear', price: 899, quantity: 1, image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=150' }
    ],
    total: 2798,
    date: '2026-07-19 14:15',
    status: 'delivered',
    shippingAddress: 'Penthouse A, Silicon Tower, NY',
    paymentMethod: 'Ether-Escrow Wallet',
    trackingNumber: 'SNST-5421-ARR',
    timeline: [
      { status: 'pending', title: 'Order Submitted', description: 'Escrow buffer established.', timestamp: '2026-07-19 14:15' },
      { status: 'confirmed', title: 'Order Confirmed', description: 'Allocated devices at central storage rack [A9].', timestamp: '2026-07-19 14:18' },
      { status: 'packed', title: 'Carton Prepared', description: 'Thermal-sealed and quality approved.', timestamp: '2026-07-19 14:40' },
      { status: 'shipped', title: 'Dispatched Logistics', description: 'Transited through Hyperion Air Express.', timestamp: '2026-07-19 15:00' },
      { status: 'delivered', title: 'Delivery Completed', description: 'Delivered to secure locker. Secure signature recorded.', timestamp: '2026-07-19 16:45' }
    ]
  }
];

const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-8012',
    customerName: 'Sanskriti Wadher',
    subject: 'Requesting Bone Conduction Calibration Tips',
    status: 'open',
    lastUpdate: '2026-07-20 09:10',
    messages: [
      { sender: 'customer', text: 'Hello! I love my Pro-Buds 3D, but I wanted to know how to adjust the sub-frequency bone conduction transducers for richer bass response. Thank you!', timestamp: '2026-07-20 09:05' },
      { sender: 'agent', text: 'Hi Sanskriti! To calibrate the Bone Conduction levels, navigate to the Sound Settings panel inside your Customer Profile, and drag the "Acoustic Frequency" slider to 500Hz which boosts haptic resonators. Let me know if that works!', timestamp: '2026-07-20 09:10' }
    ]
  }
];

const INITIAL_DEVICES: RegisteredDevice[] = [
  { id: 'dev-r1', productName: 'Sunset Binaural Pro-Buds 3D', serialNumber: 'SN-BUDS-3D-4091A', registrationDate: '2026-07-12', warrantyExpires: '2027-07-12' }
];

export function CoreProvider({ children }: { children: React.ReactNode }) {
  // Sound & routing
  const [soundPrefs, setSoundPrefs] = useState<SoundPreferences>(() => {
    try {
      const stored = localStorage.getItem('premium_sound_prefs');
      return stored ? JSON.parse(stored) : { muted: false, volume: 0.5 };
    } catch {
      return { muted: false, volume: 0.5 };
    }
  });

  const [user, setUserState] = useState<UserSession | null>(() => {
    try {
      const stored = localStorage.getItem('premium_user_session');
      return stored ? JSON.parse(stored) : DEFAULT_USERS.customer; // Default to customer storefront!
    } catch {
      return DEFAULT_USERS.customer;
    }
  });

  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    try {
      const stored = localStorage.getItem('premium_current_route');
      return stored || 'store_home';
    } catch {
      return 'store_home';
    }
  });

  const [layoutMode, setLayoutModeState] = useState<LayoutMode>(() => {
    try {
      const stored = localStorage.getItem('premium_layout_mode');
      return (stored as LayoutMode) || 'split';
    } catch {
      return 'split';
    }
  });

  const [storeRoute, setStoreRouteState] = useState<string>(() => {
    try {
      const stored = localStorage.getItem('premium_store_route');
      return stored || 'store_home';
    } catch {
      return 'store_home';
    }
  });

  const [dashboardRoute, setDashboardRouteState] = useState<string>(() => {
    try {
      const stored = localStorage.getItem('premium_dashboard_route');
      return stored || 'dashboard_home';
    } catch {
      return 'dashboard_home';
    }
  });

  const [theme, setThemeState] = useState<ThemeMode>('store');
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([]);
  const [cartCount, setCartCount] = useState<number>(0);

  // Core Commerce States (with synchronized reactivity)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem('db_products');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length >= 40) {
          return parsed;
        }
      }
      return INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem('db_orders');
      return stored ? JSON.parse(stored) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const stored = localStorage.getItem('db_reviews');
      return stored ? JSON.parse(stored) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    try {
      const stored = localStorage.getItem('db_coupons');
      return stored ? JSON.parse(stored) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });

  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => {
    try {
      const stored = localStorage.getItem('db_tickets');
      return stored ? JSON.parse(stored) : INITIAL_TICKETS;
    } catch {
      return INITIAL_TICKETS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('db_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('db_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [compareList, setCompareList] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('db_compare');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [browsingHistory, setBrowsingHistory] = useState<string[]>([]);
  const [registeredDevices, setRegisteredDevices] = useState<RegisteredDevice[]>(INITIAL_DEVICES);
  const [repairBookings, setRepairBookings] = useState<RepairBooking[]>([]);
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [promoBanner, setPromoBanner] = useState<PromoBanner>({
    title: 'METAVERSE HUD LAUNCH CAMPAIGN',
    subtitle: 'Unlock 50% discount on AeroGlass Wearables. Limited units synced with logistics.',
    bgGradient: 'bg-gradient-to-r from-orange-600 via-coral to-hotpink',
    ctaText: 'Redeem FLASH50 Coupon',
    discountCode: 'FLASH50',
    expiryHours: 8
  });

  // User Profile details
  const [userProfile, setUserProfile] = useState<UserProfile>({
    addresses: [
      { id: 'addr-1', label: 'Primary Lab', line: '742 Platinum Boulevard, Tech District, SF' },
      { id: 'addr-2', label: 'Vanguard Headquarters', line: 'Floor 102, Sterling Tower, NY' }
    ],
    paymentMethods: [
      { id: 'pay-1', brand: 'Visa', last4: '9042' },
      { id: 'pay-2', brand: 'Mastercard', last4: '5280' }
    ],
    rewardsPoints: 850,
    referralCode: 'SUNSET-WADHER-850',
    referralsCount: 4,
    giftCards: [
      { id: 'gc-1', code: 'GIFT-9032', balance: 150 }
    ]
  });

  // Presentation Demo State
  const [demoActive, setDemoActive] = useState<boolean>(false);
  const [demoStats, setDemoStats] = useState({
    visitors: 142,
    ordersToday: 24,
    totalRevenue: 48920
  });

  const demoIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Sound Engine synchronization
  useEffect(() => {
    soundEngine.setPreferences(soundPrefs);
    try {
      localStorage.setItem('premium_sound_prefs', JSON.stringify(soundPrefs));
    } catch {}
  }, [soundPrefs]);

  // Sync to Storage on alterations
  useEffect(() => {
    try {
      localStorage.setItem('db_products', JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('db_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('db_reviews', JSON.stringify(reviews));
    } catch {}
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem('db_coupons', JSON.stringify(coupons));
    } catch {}
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem('db_tickets', JSON.stringify(supportTickets));
    } catch {}
  }, [supportTickets]);

  useEffect(() => {
    try {
      localStorage.setItem('db_cart', JSON.stringify(cart));
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('db_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('db_compare', JSON.stringify(compareList));
    } catch {}
  }, [compareList]);

  // Routing synchronization
  useEffect(() => {
    try {
      localStorage.setItem('premium_current_route', currentRoute);
    } catch {}
    const activeRoute = getRouteById(currentRoute);
    if (activeRoute && layoutMode !== 'split') {
      setThemeState(activeRoute.layout);
    }
  }, [currentRoute, layoutMode]);

  useEffect(() => {
    try {
      localStorage.setItem('premium_layout_mode', layoutMode);
    } catch {}
    if (layoutMode !== 'split') {
      setThemeState(layoutMode);
    }
  }, [layoutMode]);

  useEffect(() => {
    try {
      localStorage.setItem('premium_store_route', storeRoute);
    } catch {}
  }, [storeRoute]);

  useEffect(() => {
    try {
      localStorage.setItem('premium_dashboard_route', dashboardRoute);
    } catch {}
  }, [dashboardRoute]);

  // Sync user profile state
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('premium_user_session', JSON.stringify(user));
      } else {
        localStorage.removeItem('premium_user_session');
      }
    } catch {}
  }, [user]);

  // Demo traffic cycle
  useEffect(() => {
    if (demoActive) {
      addSystemLog('System', 'success', 'Demo Mode initiated. Commencing synthetic presentation stream.');
      addNotification('Demo Active', 'Real-time corporate metrics triggered.', 'success');
      soundEngine.play('achievement');

      demoIntervalRef.current = setInterval(() => {
        // Boost visitors slightly
        setDemoStats(prev => ({
          ...prev,
          visitors: prev.visitors + Math.floor(Math.random() * 4) + 1
        }));

        // Trigger random event
        const dice = Math.random();
        if (dice < 0.35) {
          // Synthetic Sale!
          const customerNames = ['Aria Sterling', 'Marcus Vance', 'Elena Rostova', 'Kenji Sato', 'David Lightman', 'Sarah Connor'];
          const randomCust = customerNames[Math.floor(Math.random() * customerNames.length)];
          const randomProd = products[Math.floor(Math.random() * products.length)];
          const quantity = Math.floor(Math.random() * 2) + 1;
          const orderTotal = Math.floor(randomProd.price * quantity * (1 - randomProd.discount / 100));

          const newOrder: Order = {
            id: `ord-${Math.floor(Math.random() * 9000) + 1000}`,
            customerName: randomCust,
            email: `${randomCust.toLowerCase().replace(' ', '')}@demo-stream.io`,
            items: [{
              productId: randomProd.id,
              name: randomProd.name,
              price: randomProd.price,
              quantity,
              image: randomProd.image
            }],
            total: orderTotal,
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            status: 'pending',
            shippingAddress: '404 Simulation Plaza, Hyperion Cloud',
            paymentMethod: 'Pre-Authorized Demo Pay',
            timeline: [
              { status: 'pending', title: 'Order Submitted', description: 'Real-time demonstration ledger capture.', timestamp: new Date().toLocaleTimeString() }
            ]
          };

          setOrders(prev => [newOrder, ...prev]);
          setDemoStats(prev => ({
            ...prev,
            ordersToday: prev.ordersToday + 1,
            totalRevenue: prev.totalRevenue + orderTotal
          }));

          // Deduct stock
          setProducts(prev => prev.map(p => {
            if (p.id === randomProd.id) {
              const adjustedStock = Math.max(0, p.stock - quantity);
              if (adjustedStock <= 5) {
                addSystemLog('Warehouse', 'warn', `IoT stock warning: "${p.name}" low inventory.`);
              }
              return { ...p, stock: adjustedStock };
            }
            return p;
          }));

          addSystemLog('Storefront', 'success', `Demo purchase: ${randomCust} checked out ${quantity}x ${randomProd.name} ($${orderTotal})`);
          addNotification('Live Purchase', `${randomCust} purchased ${randomProd.name}!`, 'success');
          soundEngine.play('checkout');

        } else if (dice < 0.55) {
          // New review submission
          const randomProd = products[Math.floor(Math.random() * products.length)];
          const reviewers = ['Hiro Protagonist', 'Rachel Nexus', 'Roy Batty', 'Pris Stratton'];
          const reviewer = reviewers[Math.floor(Math.random() * reviewers.length)];
          const ratings = [4, 5, 5];
          const rating = ratings[Math.floor(Math.random() * ratings.length)];
          const comments = [
            'Absolutely fantastic! The haptic speed is stellar.',
            'Surpassed specifications. Extremely fluid soundscapes.',
            'Stunning industrial styling. Complements my desk perfectly.',
            'Premium tactile click rate is exceptionally rewarding.'
          ];
          const comment = comments[Math.floor(Math.random() * comments.length)];

          const newReview: Review = {
            id: `rev-${Date.now()}`,
            productId: randomProd.id,
            author: reviewer,
            rating,
            content: comment,
            date: new Date().toISOString().substring(0, 10),
            verified: true,
            approved: false, // Requires admin moderation!
            likes: 0
          };

          setReviews(prev => [newReview, ...prev]);
          addSystemLog('CRM', 'info', `Review pending moderation: ${reviewer} on ${randomProd.name}`);
          addNotification('Review Submitted', `New review pending on ${randomProd.name}`, 'info');

        } else if (dice < 0.70) {
          // New Support message
          const randomCust = 'David Lightman';
          const randomTkt = supportTickets[0];
          if (randomTkt) {
            const botReplies = [
              'Please adjust spatial focus inside device registry.',
              'Ensure haptic wave is calibrated on 500Hz frequencies.',
              'Verified: firmware update successfully dispatched to hardware.'
            ];
            const msg = botReplies[Math.floor(Math.random() * botReplies.length)];
            
            setSupportTickets(prev => prev.map(t => {
              if (t.id === randomTkt.id) {
                return {
                  ...t,
                  status: 'pending',
                  lastUpdate: new Date().toISOString().replace('T', ' ').substring(0, 16),
                  messages: [...t.messages, { sender: 'customer', text: msg, timestamp: new Date().toLocaleTimeString() }]
                };
              }
              return t;
            }));
            
            addSystemLog('CRM', 'warn', `Incoming support request from ${randomCust}.`);
            addNotification('Support Ticket', `New message on ticket ${randomTkt.id}`, 'warning');
          }
        }
      }, 7000); // Trigger every 7 seconds
    } else {
      if (demoIntervalRef.current) {
        clearInterval(demoIntervalRef.current);
        addSystemLog('System', 'info', 'Demo presentation metrics deactivated.');
      }
    }

    return () => {
      if (demoIntervalRef.current) clearInterval(demoIntervalRef.current);
    };
  }, [demoActive, products, supportTickets]);

  const setUser = (newUser: UserSession | null) => {
    setUserState(newUser);
    if (newUser) {
      addSystemLog('System', 'success', `Session user changed to ${newUser.name} with role [${newUser.role.toUpperCase()}]`);
      addNotification('Security Event', `Authenticated as ${newUser.name}`, 'success');
    } else {
      addSystemLog('System', 'warn', 'Active session terminated.');
    }
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    addSystemLog('System', 'info', `UI layout toggled to [${newTheme.toUpperCase()}]`);
  };

  const setLayoutMode = (mode: LayoutMode) => {
    setLayoutModeState(mode);
    addSystemLog('System', 'info', `Workspace layout configured to [${mode.toUpperCase()}]`);
  };

  const setStoreRoute = (routeId: string) => {
    setStoreRouteState(routeId);
  };

  const setDashboardRoute = (routeId: string) => {
    setDashboardRouteState(routeId);
  };

  const navigateTo = (routeId: string) => {
    const targetRoute = getRouteById(routeId);
    if (!targetRoute) {
      addSystemLog('System', 'error', `Navigation failed: Route ID [${routeId}] is not defined.`);
      return;
    }

    // Role-Based Access Control checks
    if (targetRoute.rolesAllowed.length > 0) {
      const userRole = user?.role || 'customer';
      if (!targetRoute.rolesAllowed.includes(userRole as Role)) {
        soundEngine.play('warning');
        addSystemLog('System', 'warn', `Access Denied for route [${targetRoute.label}]. User lacks permissions.`);
        addNotification('Access Denied', `Role [${userRole.toUpperCase()}] lacks permissions for ${targetRoute.label}`, 'error');
        return;
      }
    }

    soundEngine.play('click');
    if (targetRoute.layout === 'store') {
      setStoreRouteState(routeId);
    } else if (targetRoute.layout === 'dashboard') {
      setDashboardRouteState(routeId);
    }
    setCurrentRoute(routeId);
    addSystemLog('System', 'info', `Navigated to ${targetRoute.label}`);
  };

  const updateSoundPreferences = (prefs: Partial<SoundPreferences>) => {
    setSoundPrefs(prev => ({ ...prev, ...prefs }));
  };

  const addNotification = (title: string, message: string, type: AppNotification['type'] = 'info') => {
    const id = `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newNotif: AppNotification = {
      id,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString(),
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 30));
    soundEngine.play(type === 'error' ? 'warning' : 'notification');
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addSystemLog = (module: SystemLog['module'], level: SystemLog['level'], message: string) => {
    const id = `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newLog: SystemLog = {
      id,
      module,
      level,
      message,
      timestamp: new Date().toLocaleTimeString(),
    };
    setSystemLogs(prev => [newLog, ...prev].slice(0, 100));
  };

  const incrementCart = () => {
    soundEngine.play('success');
    addNotification('Shopping Cart', 'Added new high-fidelity device to cart.', 'success');
  };

  const resetCart = () => {
    setCart([]);
    soundEngine.play('checkout');
    addSystemLog('Storefront', 'success', 'Cart successfully emptied.');
  };

  // --- PRODUCTS MANAGEMENT ---
  const addProduct = (prodData: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...prodData,
      id: `prod-${Date.now()}`,
    };
    setProducts(prev => [newProd, ...prev]);
    addSystemLog('Warehouse', 'success', `Product created: ${newProd.name} under ${newProd.category}`);
    addNotification('Inventory Appended', `${newProd.name} added to catalog`, 'success');
    soundEngine.play('success');
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(prev => prev.map(p => (p.id === id ? { ...p, ...updatedFields } : p)));
    addSystemLog('Warehouse', 'success', `Product ${id} details synchronized across storefront.`);
  };

  const duplicateProduct = (id: string) => {
    const original = products.find(p => p.id === id);
    if (!original) return;
    const clone: Product = {
      ...original,
      id: `prod-clone-${Date.now()}`,
      name: `${original.name} (Copy)`
    };
    setProducts(prev => [clone, ...prev]);
    addSystemLog('Warehouse', 'info', `Duplicated item product template ${id}.`);
    addNotification('Product Duplicated', `Created duplicate copy of ${original.name}`, 'info');
    soundEngine.play('click');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    addSystemLog('Warehouse', 'warn', `Archived product ID: ${id}`);
    addNotification('Product Archived', 'Product archived from active database.', 'warning');
    soundEngine.play('warning');
  };

  const bulkAdjustPrices = (percent: number) => {
    setProducts(prev => prev.map(p => ({
      ...p,
      price: Math.max(1, Math.round(p.price * (1 + percent / 100)))
    })));
    addSystemLog('Analytics', 'success', `Bulk adjusted pricing catalog across enterprise by ${percent}%.`);
    addNotification('Pricing Synchronized', `Bulk pricing adjusted by ${percent}%`, 'success');
    soundEngine.play('achievement');
  };

  const bulkAdjustStock = (amount: number) => {
    setProducts(prev => prev.map(p => ({
      ...p,
      stock: Math.max(0, p.stock + amount)
    })));
    addSystemLog('Warehouse', 'success', `Bulk inventory adjustment of ${amount} units complete.`);
    addNotification('Stock Sync Complete', `Adjusted all stock items by ${amount} units`, 'success');
    soundEngine.play('achievement');
  };

  // --- CART MANAGEMENT ---
  const addToCart = (product: Product, quantity = 1, variantId?: string) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.selectedVariant === variantId);
      if (existingIdx > -1) {
        const nextCart = [...prev];
        nextCart[existingIdx].quantity += quantity;
        return nextCart;
      }
      return [...prev, { product, quantity, selectedVariant: variantId }];
    });
    addSystemLog('Storefront', 'success', `Item ${product.name} added to cart basket.`);
    addNotification('Shopping Cart', `Added ${product.name} to basket.`, 'success');
    soundEngine.play('success');
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.selectedVariant === variantId)));
    addSystemLog('Storefront', 'info', `Item ${productId} removed from basket.`);
    soundEngine.play('click');
  };

  const updateCartQty = (productId: string, quantity: number, variantId?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedVariant === variantId) {
        return { ...item, quantity };
      }
      return item;
    }));
    soundEngine.play('click');
  };

  const checkoutCart = (shippingAddress: string, paymentMethod: string) => {
    if (cart.length === 0) return;

    const subTotal = cart.reduce((sum, item) => {
      const price = item.product.price * (1 - item.product.discount / 100);
      return sum + (price * item.quantity);
    }, 0);

    const discountAmount = activeCoupon ? (activeCoupon.discountType === 'percent' ? subTotal * (activeCoupon.discountValue / 100) : activeCoupon.discountValue) : 0;
    const finalTotal = Math.max(0, subTotal - discountAmount);

    const newOrder: Order = {
      id: `ord-${Math.floor(Math.random() * 9000) + 1000}`,
      customerName: user?.name || 'Sanskriti Wadher',
      email: user?.email || 'wadhersanskriti@gmail.com',
      items: cart.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price * (1 - item.product.discount / 100),
        quantity: item.quantity,
        image: item.product.image,
        selectedVariant: item.selectedVariant
      })),
      total: Math.round(finalTotal),
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'pending',
      shippingAddress,
      paymentMethod,
      trackingNumber: `SNST-${Math.floor(Math.random() * 900000) + 100000}-EXP`,
      timeline: [
        { status: 'pending', title: 'Order Placed', description: 'Transaction escrow launched successfully.', timestamp: new Date().toLocaleTimeString() }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    
    // Adjust inventory stock levels
    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(ci => ci.product.id === p.id);
      if (cartItem) {
        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
      }
      return p;
    }));

    // Reset shopping states
    setCart([]);
    setActiveCoupon(null);
    soundEngine.play('checkout');

    // Trigger celebration notifications
    addNotification('Order Confirmed!', `Successfully processed secure escrow. Order ID: ${newOrder.id}`, 'success');
    addSystemLog('Storefront', 'success', `Processed secure payment for Order: ${newOrder.id}. Sum: $${newOrder.total}`);
    navigateTo('store_home'); // Redirect back with animations
  };

  // --- ORDERS STAGES ---
  const updateOrderStatus = (id: string, status: Order['status']) => {
    const statusMap: Record<Order['status'], { title: string; desc: string }> = {
      pending: { title: 'Order Received', desc: 'Secure blockchain ledger mapped.' },
      confirmed: { title: 'Payment Confirmed', desc: 'Financial transaction verified.' },
      packed: { title: 'Thermal-Packed', desc: 'Device quality approved and hermetically sealed.' },
      shipped: { title: 'Dispatched Logistics', desc: 'Drone transiting air coordinates.' },
      delivered: { title: 'Package Delivered', desc: 'Acoustic security locks released upon touch.' },
      cancelled: { title: 'Order Cancelled', desc: 'Transaction terms aborted.' },
      refunded: { title: 'Fund Escrow Released', desc: 'Payment returned to origin credit.' }
    };

    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        const nextTimeline = [...o.timeline, {
          status,
          title: statusMap[status].title,
          description: statusMap[status].desc,
          timestamp: new Date().toLocaleTimeString()
        }];
        return { ...o, status, timeline: nextTimeline };
      }
      return o;
    }));

    addSystemLog('Dashboard', 'success', `Order [${id}] advanced status state to: ${status.toUpperCase()}`);
    addNotification('Logistics Update', `Order ${id} is now ${status.toUpperCase()}`, 'info');
    soundEngine.play(status === 'delivered' ? 'achievement' : 'notification');
  };

  // --- REVIEWS MODERATION ---
  const addReview = (productId: string, rating: number, author: string, content: string) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId,
      author,
      rating,
      content,
      date: new Date().toISOString().substring(0, 10),
      verified: true,
      approved: false, // Must be approved by Admin in Dashboard CRM/Reviews!
      likes: 0
    };
    setReviews(prev => [newRev, ...prev]);
    addSystemLog('Storefront', 'info', `Review submitted on product ${productId} by ${author}. Needs administrative approval.`);
    addNotification('Review Received', 'Review sent to moderation ledger.', 'info');
    soundEngine.play('success');
  };

  const approveReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => (r.id === reviewId ? { ...r, approved: true } : r)));
    addSystemLog('Dashboard', 'success', `Approved Review ID: ${reviewId} for storefront display.`);
    addNotification('Review Approved', 'Review is now visible to customers.', 'success');
    soundEngine.play('success');
  };

  // --- COUPONS ---
  const addCoupon = (coupon: Coupon) => {
    setCoupons(prev => [coupon, ...prev]);
    addSystemLog('Analytics', 'success', `Created coupon discount promotion code: ${coupon.code}`);
    addNotification('Promo Created', `Coupon code ${coupon.code} is active!`, 'success');
    soundEngine.play('achievement');
  };

  const applyCouponCode = (code: string): boolean => {
    const match = coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.isActive);
    if (match) {
      setActiveCoupon(match);
      addNotification('Coupon Applied', `Code ${match.code} unlocked. Saved successfully!`, 'success');
      soundEngine.play('achievement');
      return true;
    }
    soundEngine.play('warning');
    addNotification('Invalid Code', 'Coupon code not registered or inactive.', 'error');
    return false;
  };

  // --- SUPPORT TICKETS ---
  const createTicket = (subject: string, message: string) => {
    const newTkt: SupportTicket = {
      id: `tkt-${Math.floor(Math.random() * 9000) + 1000}`,
      customerName: user?.name || 'Sanskriti Wadher',
      subject,
      status: 'open',
      lastUpdate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      messages: [{ sender: 'customer', text: message, timestamp: new Date().toLocaleTimeString() }]
    };
    setSupportTickets(prev => [newTkt, ...prev]);
    addSystemLog('CRM', 'warn', `New support ticket created: ${newTkt.id} - ${subject}`);
    addNotification('Ticket Submitted', `Created ticket ${newTkt.id}. We are reviewing.`, 'success');
    soundEngine.play('success');
  };

  const addTicketMessage = (ticketId: string, text: string, sender: 'customer' | 'agent') => {
    setSupportTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: sender === 'customer' ? 'open' : 'pending',
          lastUpdate: new Date().toISOString().replace('T', ' ').substring(0, 16),
          messages: [...t.messages, { sender, text, timestamp: new Date().toLocaleTimeString() }]
        };
      }
      return t;
    }));
    addSystemLog('CRM', 'info', `Message added on ticket ${ticketId} by [${sender.toUpperCase()}]`);
    soundEngine.play('notification');
  };

  // --- CUSTOMER EXTRAS ---
  const toggleWishlist = (id: string) => {
    setWishlist(prev => {
      const active = prev.includes(id);
      if (active) {
        addNotification('Wishlist', 'Item removed from wishlist.', 'info');
        return prev.filter(x => x !== id);
      } else {
        addNotification('Wishlist Burst!', 'Item appended to wishlist ledger.', 'success');
        soundEngine.play('achievement');
        return [...prev, id];
      }
    });
  };

  const toggleCompare = (id: string) => {
    setCompareList(prev => {
      const active = prev.includes(id);
      if (active) {
        addNotification('Comparison Board', 'Item removed from compare board.', 'info');
        return prev.filter(x => x !== id);
      } else {
        if (prev.length >= 3) {
          addNotification('Compare Limit', 'Maximum 3 products allowed on compare board.', 'warning');
          soundEngine.play('warning');
          return prev;
        }
        addNotification('Comparison Board', 'Product queued on comparison board.', 'success');
        soundEngine.play('click');
        return [...prev, id];
      }
    });
  };

  const addToHistory = (id: string) => {
    setBrowsingHistory(prev => {
      const next = prev.filter(x => x !== id);
      return [id, ...next].slice(0, 10);
    });
  };

  const registerDevice = (productName: string, serial: string) => {
    const reg: RegisteredDevice = {
      id: `dev-${Date.now()}`,
      productName,
      serialNumber: serial,
      registrationDate: new Date().toISOString().substring(0, 10),
      warrantyExpires: new Date(Date.now() + 31536000000).toISOString().substring(0, 10) // 1 year
    };
    setRegisteredDevices(prev => [reg, ...prev]);
    addNotification('Device Registered', 'Successfully recorded hardware serial.', 'success');
    addSystemLog('System', 'success', `Registered hardware serial: ${serial} for item ${productName}.`);
    soundEngine.play('success');
  };

  const bookRepair = (deviceName: string, issue: string, preferredDate: string) => {
    const rep: RepairBooking = {
      id: `rep-${Math.floor(Math.random() * 9000) + 1000}`,
      deviceName,
      issue,
      preferredDate,
      status: 'pending'
    };
    setRepairBookings(prev => [rep, ...prev]);
    addNotification('Repair Confirmed', 'Logistics schedule booked for drone pickup.', 'success');
    addSystemLog('Warehouse', 'warn', `Repair booking logged: ${rep.id} for device: ${deviceName}`);
    soundEngine.play('success');
  };

  return (
    <CoreContext.Provider
      value={{
        // Original states
        user,
        theme,
        currentRoute,
        soundPreferences: soundPrefs,
        notifications,
        systemLogs,
        cartCount,
        setUser,
        setTheme,
        navigateTo,
        updateSoundPreferences,
        addNotification,
        dismissNotification,
        addSystemLog,
        incrementCart,
        resetCart,

        // Commerce expanded state
        products,
        setProducts,
        addProduct,
        updateProduct,
        duplicateProduct,
        deleteProduct,
        bulkAdjustPrices,
        bulkAdjustStock,

        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        checkoutCart,

        orders,
        setOrders,
        updateOrderStatus,

        reviews,
        setReviews,
        addReview,
        approveReview,

        coupons,
        addCoupon,
        activeCoupon,
        applyCouponCode,

        supportTickets,
        createTicket,
        addTicketMessage,

        wishlist,
        toggleWishlist,
        compareList,
        toggleCompare,
        browsingHistory,
        addToHistory,
        registeredDevices,
        registerDevice,
        repairBookings,
        bookRepair,
        userProfile,

        demoActive,
        setDemoActive,
        demoStats,

        promoBanner,
        setPromoBanner,
        selectedProductId,
        setSelectedProductId,

        // Split-screen Layout Mode values and setters
        layoutMode,
        storeRoute,
        dashboardRoute,
        setLayoutMode,
        setStoreRoute,
        setDashboardRoute
      }}
    >
      {children}
    </CoreContext.Provider>
  );
}

export function useCore() {
  const context = useContext(CoreContext);
  if (!context) {
    throw new Error('useCore must be used within a CoreProvider');
  }
  return context;
}
