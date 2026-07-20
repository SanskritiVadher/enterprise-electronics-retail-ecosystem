/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Clock, 
  ShoppingBag, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  Tv, 
  Heart, 
  HelpCircle, 
  MessageSquare, 
  Send, 
  User, 
  Star, 
  TrendingUp, 
  BadgePercent,
  CheckCircle,
  X
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/Cards';

export function StoreHome() {
  const { 
    products, 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    promoBanner, 
    navigateTo, 
    addNotification, 
    addSystemLog,
    userProfile,
    setSelectedProductId
  } = useCore();

  const { hoverProps, play } = useSound();

  // Banner carousel state
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);
  const [countdown, setCountdown] = useState({ hours: 8, minutes: 45, seconds: 12 });

  // Newsletter
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // AI Assistant Drawer
  const [showAiAssistant, setShowAiAssistant] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiChat, setAiChat] = useState<{ sender: 'user' | 'assistant'; text: string; time: string }[]>([
    { sender: 'assistant', text: 'Welcome to Sunset Customer Intelligence. I am your spatial shopping advisor. What enterprise electronics device are you calibrating today?', time: '09:00' }
  ]);

  // Video state
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  // Category hover states
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Ticking countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // Loop it
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    play('achievement');
    setSubscribed(true);
    userProfile.rewardsPoints += 100; // Credit points
    addNotification('Rewards Program', 'Subscribed to circular! +100 Loyalty Points credited to userProfile.', 'success');
    addSystemLog('Storefront', 'success', `Newsletter enrollment: ${email} registered. Unlocked WELCOME100 coupon.`);
    setEmail('');
  };

  const handleAiSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    play('click');
    const userMsg = aiInput;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAiChat(prev => [...prev, { sender: 'user', text: userMsg, time }]);
    setAiInput('');

    // AI Simulated Reply
    setTimeout(() => {
      play('notification');
      let botResponse = 'Calibrating frequency specs... ';
      const lower = userMsg.toLowerCase();
      if (lower.includes('fold') || lower.includes('phone') || lower.includes('quantum')) {
        botResponse += 'The Quantum Fold Phone Pro is our crown jewel. Features dual-hinge folding mechanics and full-width 120Hz displays. Would you like me to queue it inside your comparison dashboard?';
      } else if (lower.includes('buds') || lower.includes('audio') || lower.includes('ear')) {
        botResponse += 'The Pro-Buds 3D feature state-of-the-art bone conduction transducers. Optimal audio clarity is achieved by setting the active acoustic balance to 500Hz.';
      } else if (lower.includes('glass') || lower.includes('wear') || lower.includes('eyewear')) {
        botResponse += 'Our AeroGlass HUD Eyewear is equipped with a Stereoscopic 2K per-eye micro-LED HUD, ideal for field technicians or ERP workspace telemetry. You can redeem the FLASH50 coupon on it right now!';
      } else if (lower.includes('discount') || lower.includes('coupon') || lower.includes('deal')) {
        botResponse += 'Active promotion codes: FLASH50 (50% off AeroGlass) and SUNSET10 (10% catalog-wide). Enter these in your checkout cart panel!';
      } else {
        botResponse += 'I am scanning the active inventory ledgers. All flagship devices are fully stocked and synced across central distribution warehouses.';
      }
      setAiChat(prev => [...prev, { sender: 'assistant', text: botResponse, time }]);
    }, 1200);
  };

  const CATEGORIES = [
    { name: 'Flagship Mobile', count: '1 Device', icon: 'Smartphone', desc: 'Fusing space-grade folding graphene with ultra-high processing speeds.' },
    { name: 'Augmented Wearables', count: '1 Device', icon: 'Eye', desc: 'Eye-safe heads-up holographic projections with spatial IR tracking.' },
    { name: 'Audio Transducers', count: '1 Device', icon: 'Volume2', desc: 'Active wave cancellation with haptic bone conduction transducers.' },
    { name: 'Display Synthesizers', count: '1 Device', icon: 'Monitor', desc: 'Liquid-crystal projection domes that create real-time desktop UI.' }
  ];

  const TESTIMONIALS = [
    { name: 'Sanskriti Wadher', role: 'Lead UI Auditor', content: 'The visual balance, typography, and acoustic feedback of these devices are masterful. Navigating Sunset products is a multi-sensorial delight.', rating: 5 },
    { name: 'Marcus Vance', role: 'IoT Logistics Director', content: 'Our delivery cycles dropped by 40% since syncing warehouse terminals with Horizon HUD AeroGlass eyewear. Unbelievably performant.', rating: 5 },
    { name: 'Elena Rostova', role: 'SaaS Developer', content: 'Sunset Quantum Pro is my primary workspace tool. The dual-hinge screen folding feels like absolute engineering art.', rating: 5 }
  ];

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div id="customer-home-viewport" className="space-y-16 animate-fade-in pb-12">
      
      {/* ========================================== */}
      {/* LUXURY HERO SECTION WITH VECTOR ANNOTATIONS */}
      {/* ========================================== */}
      <section 
        id="luxury-animated-hero"
        className="relative rounded-3xl overflow-hidden border border-stone-200/60 dark:border-stone-800/80 bg-linear-to-tr from-stone-50 via-stone-100/50 to-orange-50/20 dark:from-neutral-950 dark:via-neutral-900/60 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(234,88,12,0.06),transparent_45%)]" />
        
        {/* Left Side text */}
        <div className="flex-1 space-y-6 relative z-10 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-mono font-bold uppercase tracking-wider animate-pulse">
            <Sparkles size={12} />
            Ecosystem Version 1.0.4 - Premium Launch
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-stone-900 dark:text-white leading-[1.1] tracking-tight">
            Where Spatial Science Meets <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-hotpink">Enterprise Luxury</span>
          </h1>

          <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed font-normal max-w-lg">
            Immersive electronics forged from aerospace space graphite, carbon nanotubes, and programmatic audio synthesizers. Hand-calibrated for executive performance.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Button 
              variant="primary" 
              size="lg" 
              onClick={() => { play('click'); navigateTo('store_product'); }}
              className="group cursor-pointer flex items-center gap-2 shadow-lg shadow-orange-500/10"
              {...hoverProps}
            >
              Calibrate Flagship Device
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <button
              onClick={() => { play('click'); setIsPlayingVideo(!isPlayingVideo); }}
              className="px-5 py-3 rounded-xl border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 font-medium text-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Tv size={14} className={isPlayingVideo ? 'animate-pulse text-hotpink' : ''} />
              {isPlayingVideo ? 'Close Concept Video' : 'Casting Concept Video'}
            </button>
          </div>
        </div>

        {/* Right Side visual (Interactive 3D-like glass card) */}
        <div className="flex-1 w-full flex justify-center relative z-10">
          <div className="relative group w-full max-w-sm">
            {/* Ambient glows */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-orange-600 to-hotpink opacity-20 blur-xl group-hover:opacity-30 transition-all duration-700" />
            
            <GlassCard className="relative p-6 border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900 rounded-3xl shadow-xl hover:-translate-y-1.5 transition-all duration-500">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 mb-4 bg-stone-100 dark:bg-stone-950 border border-stone-200/40 dark:border-stone-800/60">
                {isPlayingVideo ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/95">
                    <div className="text-center p-4 space-y-3">
                      <span className="inline-flex h-3 w-3 rounded-full bg-hotpink animate-ping mr-2" />
                      <span className="font-mono text-[10px] text-stone-300 block uppercase font-bold">Streaming Ambient Concept Render</span>
                      <p className="text-[11px] text-stone-200 font-normal italic">"Aerospace Graphite Extrusions & Frequency Resonators..."</p>
                      <button onClick={() => setIsPlayingVideo(false)} className="text-xs text-orange-400 hover:underline font-bold">Close</button>
                    </div>
                  </div>
                ) : (
                  <img 
                    src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400" 
                    alt="Quantum Fold Phone"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}
                <div className="absolute top-2 right-2 bg-stone-900/90 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md border border-white/20 uppercase">
                  ACTIVE 3D AR
                </div>
              </div>

              <div className="space-y-3 text-left">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display font-bold text-base text-stone-900 dark:text-white">Sunset Quantum Fold Pro</h3>
                    <p className="text-[10px] font-mono font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest">Flagship Dual-Hinge Mobile</p>
                  </div>
                  <span className="font-mono font-black text-lg text-stone-900 dark:text-white">$1,899</span>
                </div>
                <p className="text-xs text-stone-700 dark:text-stone-300 font-normal leading-relaxed">
                  Configured with real-time audio synthetic sub-processors and spatial waveguide projection.
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-stone-200 dark:border-stone-800">
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-bold">
                    <ShieldCheck size={12} className="text-emerald-500" />
                    3-Year Enterprise Escrow Warranty
                  </span>
                  <button 
                    onClick={() => { play('success'); addToCart(products[0]); }}
                    className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Add Cart
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* TODAY'S DEALS / COUNTDOWN TIMERS           */}
      {/* ========================================== */}
      <section id="campaign-banner-countdown" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/50 dark:border-stone-800 pb-4">
          <div className="text-left">
            <h2 className="font-display font-bold text-2xl text-stone-900 dark:text-white tracking-tight flex items-center gap-2">
              <BadgePercent className="text-orange-500 animate-pulse" />
              Today's Live Promoted Offers
            </h2>
            <p className="text-xs text-stone-700 dark:text-stone-300 font-normal">
              Real-time campaign discount registers active across client instances.
            </p>
          </div>

          {/* TIMER */}
          <div className="inline-flex items-center gap-2 bg-stone-100 dark:bg-stone-950 border border-stone-200/60 dark:border-stone-850 px-4 py-2 rounded-2xl">
            <Clock size={14} className="text-orange-500 animate-spin-slow" />
            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">LOCKDOWN EXPIRES:</span>
            <div className="flex items-center gap-1 font-mono text-xs font-bold text-stone-900 dark:text-orange-400">
              <span className="bg-white dark:bg-stone-900 px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-800">{pad(countdown.hours)}</span>
              <span>:</span>
              <span className="bg-white dark:bg-stone-900 px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-800">{pad(countdown.minutes)}</span>
              <span>:</span>
              <span className="bg-white dark:bg-stone-900 px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-800 text-hotpink">{pad(countdown.seconds)}</span>
            </div>
          </div>
        </div>

        {/* CAMPAIGN BANNER CARD */}
        <div className={`p-6 sm:p-8 rounded-3xl ${promoBanner.bgGradient} text-white border border-white/10 relative overflow-hidden text-left shadow-lg`}>
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/20 font-mono text-[9px] font-bold uppercase tracking-widest">PROMOTION DISPATCH</span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">{promoBanner.title}</h3>
            <p className="text-white/80 text-xs sm:text-sm font-light max-w-xl">{promoBanner.subtitle}</p>
            <div className="flex items-center gap-3 pt-2">
              <button 
                onClick={() => { play('achievement'); addNotification('Coupon Unlocked', 'Applied code "FLASH50" to active cart context.', 'success'); }}
                className="px-4 py-2.5 rounded-xl bg-white text-stone-900 font-semibold text-xs hover:bg-stone-100 transition-colors cursor-pointer"
              >
                {promoBanner.ctaText}
              </button>
              <span className="font-mono text-xs text-white/50">Code: <strong className="text-white bg-white/10 px-1.5 py-0.5 rounded uppercase font-bold">{promoBanner.discountCode}</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* INTERACTIVE CATEGORY EXPLORER */}
      {/* ========================================== */}
      <section id="category-explorer" className="space-y-6">
        <div className="text-left">
          <h2 className="font-display font-bold text-2xl text-stone-900 dark:text-white tracking-tight">
            Interactive Category Calibration
          </h2>
          <p className="text-xs text-stone-700 dark:text-stone-300 font-normal">
            Hover over categories to test custom programmatic acoustic resonance frequencies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              onMouseEnter={() => { play('hover'); setActiveCategory(cat.name); }}
              onMouseLeave={() => setActiveCategory(null)}
              className={`p-5 rounded-2xl border text-left cursor-pointer transition-all ${
                activeCategory === cat.name 
                  ? 'border-orange-500/40 bg-orange-50/10 dark:bg-orange-500/5 -translate-y-1 shadow-md shadow-orange-500/5' 
                  : 'border-stone-200/50 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/20'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2.5 rounded-xl border ${
                  activeCategory === cat.name
                    ? 'bg-orange-600 border-orange-500 text-white shadow-md'
                    : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-850 text-stone-500'
                }`}>
                  <ShoppingBag size={16} />
                </div>
                <span className="font-mono text-[9px] text-stone-400 font-bold uppercase">{cat.count}</span>
              </div>
              <h3 className="font-display font-semibold text-sm text-stone-800 dark:text-white mb-1.5">{cat.name}</h3>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-normal">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* TODAY'S FLASH SALES GRID                   */}
      {/* ========================================== */}
      <section id="trending-products" className="space-y-6">
        <div className="text-left flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-2xl text-stone-900 dark:text-white tracking-tight flex items-center gap-2">
              <TrendingUp className="text-orange-500" />
              Trending Flash Sales
            </h2>
            <p className="text-xs text-stone-700 dark:text-stone-300 font-normal">
              High-fidelity administrative stock rates synced with active logistics warehouses.
            </p>
          </div>
          <button 
            onClick={() => navigateTo('store_product')}
            className="text-xs text-orange-600 dark:text-orange-400 hover:underline cursor-pointer flex items-center gap-1"
          >
            Explore Catalog
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 3).map(prod => (
            <GlassCard 
              key={prod.id}
              className="p-5 border-stone-200/60 dark:border-stone-850 hover:border-orange-500/30 dark:hover:border-orange-500/20 hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Image aspect-ratio frame */}
                <div 
                  onClick={() => { setSelectedProductId(prod.id); navigateTo('store_product'); }}
                  className="rounded-xl overflow-hidden aspect-4/3 bg-stone-100 dark:bg-stone-950 mb-4 border border-stone-200/40 dark:border-stone-800/40 relative cursor-pointer"
                >
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                  {prod.badge && (
                    <span className="absolute top-2.5 left-2.5 bg-orange-600 border border-orange-500 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md uppercase">
                      {prod.badge}
                    </span>
                  )}
                  {prod.discount > 0 && (
                    <span className="absolute top-2.5 right-2.5 bg-hotpink text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md uppercase">
                      -{prod.discount}%
                    </span>
                  )}
                </div>

                <div className="text-left space-y-2.5">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-stone-600 dark:text-stone-400 uppercase tracking-wider">{prod.category}</span>
                      <h3 
                        onClick={() => { setSelectedProductId(prod.id); navigateTo('store_product'); }}
                        className="font-display font-semibold text-sm text-stone-800 dark:text-white hover:text-orange-500 cursor-pointer transition-colors line-clamp-1"
                      >
                        {prod.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} fill={i < Math.floor(prod.rating) ? 'currentColor' : 'none'} className="stroke-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-stone-400">({prod.reviewsCount} calibrators)</span>
                  </div>

                  <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-normal line-clamp-2">
                    {prod.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-100 dark:border-stone-850 flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono font-bold text-sm text-stone-900 dark:text-white">
                      ${Math.round(prod.price * (1 - prod.discount / 100))}
                    </span>
                    {prod.discount > 0 && (
                      <span className="font-mono text-[10px] text-stone-400 line-through">
                        ${prod.price}
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] font-mono text-stone-400 block">Stock: {prod.stock > 0 ? `${prod.stock} Units` : 'LOW STOCK'}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => toggleWishlist(prod.id)}
                    className={`p-2 rounded-lg border cursor-pointer ${
                      wishlist.includes(prod.id)
                        ? 'border-hotpink/30 bg-hotpink/10 text-hotpink'
                        : 'border-stone-200 dark:border-stone-800 text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    <Heart size={12} fill={wishlist.includes(prod.id) ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => { play('success'); addToCart(prod); }}
                    className="px-3 py-1.5 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-semibold text-xs hover:bg-stone-800 dark:hover:bg-white transition-all cursor-pointer"
                  >
                    Add Cart
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* TESTIMONIALS & NEWSLETTER                  */}
      {/* ========================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Newsletter Signup (rewards chimes) */}
        <div className="p-8 rounded-3xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 text-left flex flex-col justify-between relative">
          <div className="space-y-4">
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-[9px] font-bold uppercase tracking-wider">ANNUAL REGISTRY</span>
            <h3 className="font-display font-bold text-xl text-stone-900 dark:text-white tracking-tight">Enroll Customer circular</h3>
            <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
              Register your executive terminal address below to secure 100 Loyalty Points chimes instantly and unlock special circular updates on spatial displays.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-3">
                <CheckCircle size={18} />
                <div className="text-left">
                  <h4 className="text-xs font-bold font-mono">Registry Complete! +100 Rewards Credited</h4>
                  <p className="text-[10px] opacity-80">Use code <strong className="font-bold">WELCOME100</strong> during checkout checkout.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 pt-2">
                <input
                  type="email"
                  placeholder="name@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full"
                  required
                />
                <Button type="submit" variant="primary" size="sm">
                  Enroll Trace
                </Button>
              </form>
            )}
          </div>
          <span className="text-[9px] font-mono text-stone-400 block pt-4">© Sunset Security Protocols Enforced.</span>
        </div>

        {/* Testimonials */}
        <div className="p-8 rounded-3xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 text-left flex flex-col justify-between">
          <div className="space-y-4">
            <span className="px-2 py-0.5 rounded bg-pink-500/10 text-pink-500 font-mono text-[9px] font-bold uppercase tracking-wider">VERIFIED CALIBRATORS</span>
            <h3 className="font-display font-bold text-xl text-stone-900 dark:text-white tracking-tight">Executive Testimonials</h3>
            
            <div className="space-y-4 max-h-52 overflow-y-auto custom-scrollbar">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="p-4 rounded-xl border border-stone-100 dark:border-stone-850 bg-white dark:bg-stone-900/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-stone-800 dark:text-white">{t.name}</h4>
                      <p className="text-[9px] font-mono text-stone-400 uppercase">{t.role}</p>
                    </div>
                    <div className="flex text-amber-500 gap-0.5">
                      {[...Array(t.rating)].map((_, idx) => <Star key={idx} size={10} fill="currentColor" />)}
                    </div>
                  </div>
                  <p className="text-xs text-stone-700 dark:text-stone-300 font-normal italic leading-relaxed">
                    "{t.content}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* FLOATING AI SHOPPING ASSISTANT COMPONENT    */}
      {/* ========================================== */}
      <div id="ai-assistant-integration" className="fixed bottom-6 right-6 z-40">
        {!showAiAssistant ? (
          <button
            onClick={() => { play('achievement'); setShowAiAssistant(true); }}
            {...hoverProps}
            className="w-14 h-14 rounded-full bg-linear-to-r from-orange-600 via-coral to-hotpink text-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 cursor-pointer relative"
            title="Open AI Shopping Advisor (V1)"
          >
            <MessageSquare size={24} />
            <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full animate-pulse" />
          </button>
        ) : (
          <div className="w-80 sm:w-96 bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-112 animate-in slide-in-from-bottom-6">
            {/* AI Assistant Title Header */}
            <div className="bg-linear-to-r from-stone-900 to-stone-950 p-4 border-b border-stone-800 text-white flex justify-between items-center text-left">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white font-mono font-bold text-xs">
                  AI
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xs leading-none">Spatial Shopping Advisor</h3>
                  <span className="text-[9px] font-mono text-orange-500 block">SUNSET INTELLIGENCE ENGINE v1</span>
                </div>
              </div>
              <button 
                onClick={() => { play('click'); setShowAiAssistant(false); }}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 custom-scrollbar text-xs">
              {aiChat.map((msg, i) => (
                <div key={i} className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto text-left'}`}>
                  <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] ${
                    msg.sender === 'user' ? 'bg-orange-600/10 text-orange-500 font-bold' : 'bg-stone-100 dark:bg-stone-900 text-stone-500'
                  }`}>
                    {msg.sender === 'user' ? 'U' : 'AI'}
                  </div>
                  <div className="space-y-1">
                    <div className={`p-2.5 rounded-2xl ${
                      msg.sender === 'user' 
                        ? 'bg-orange-600 text-white rounded-tr-none text-left' 
                        : 'bg-stone-100 dark:bg-stone-900 text-stone-800 dark:text-stone-200 rounded-tl-none text-left'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[8px] font-mono text-stone-400 block text-right">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 border-t border-stone-100 dark:border-stone-850 flex flex-wrap gap-1.5 bg-stone-50/50 dark:bg-stone-900/10">
              {['About Quantum Fold Pro', 'Show Wearables Specs', 'Active Coupon Codes'].map((txt, idx) => (
                <button
                  key={idx}
                  onClick={() => { play('click'); setAiInput(txt); }}
                  className="px-2 py-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-[10px] text-stone-600 dark:text-stone-400 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-colors cursor-pointer"
                >
                  {txt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleAiSend} className="p-3 border-t border-stone-100 dark:border-stone-850 flex gap-2">
              <input
                id="ai-assistant-chat-input"
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask our spatial shopping advisor..."
                className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full"
              />
              <button 
                type="submit"
                className="p-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white transition-colors cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>

    </div>
  );
}
