/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Star, 
  ShieldCheck, 
  Truck, 
  Rotate3d, 
  FileText, 
  Download, 
  Share2, 
  Heart, 
  ArrowLeftRight, 
  Check, 
  ChevronRight, 
  Clock, 
  Sparkles, 
  MessageSquare, 
  Camera, 
  Send,
  UserCheck
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/Cards';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function StoreProductDetails() {
  const { 
    products, 
    selectedProductId, 
    setSelectedProductId, 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    toggleCompare, 
    compareList, 
    reviews, 
    addReview, 
    addNotification, 
    addSystemLog,
    navigateTo 
  } = useCore();

  const { hoverProps, play } = useSound();

  // Find active product
  const activeProduct = products.find(p => p.id === selectedProductId) || products[0];

  // Gallery view
  const [activeImg, setActiveImg] = useState(activeProduct.image);
  const [zoomScale, setZoomScale] = useState(false);
  const [rotDegree, setRotDegree] = useState(0); // 360 viewer degree

  // Tab: specs, comparison, reviews, qa
  const [detailsTab, setDetailsTab] = useState<'specs' | 'history' | 'reviews' | 'qa'>('specs');

  // Customer options
  const [selectedVariant, setSelectedVariant] = useState(activeProduct.variants?.[0]?.id || '');
  const [addons, setAddons] = useState({ installation: false, insurance: false });

  // Review Form
  const [revAuthor, setRevAuthor] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revContent, setRevContent] = useState('');

  // Q&A list state
  const [qalist, setQalist] = useState<{ q: string; a: string; author: string }[]>([
    { q: 'Is the Space Graphite hinge covered under the 3-Year Escrow warranty?', a: 'Yes! All structural mechanical joints are covered for absolute zero repair fees under the Sunset Escrow program.', author: 'Arthur Dent' },
    { q: 'Can I connect these earbuds to multiple spatial devices simultaneously?', a: 'Indeed. Multi-stream connectivity handles up to 3 spatial audio channels with absolute zero delay.', author: 'Sanskriti Wadher' }
  ]);
  const [newQuestion, setNewQuestion] = useState('');

  // AR overlay state
  const [arActive, setArActive] = useState(false);

  // Sync image when product changes
  useEffect(() => {
    if (activeProduct) {
      setActiveImg(activeProduct.image);
      if (activeProduct.variants && activeProduct.variants.length > 0) {
        setSelectedVariant(activeProduct.variants[0].id);
      }
    }
  }, [selectedProductId, activeProduct]);

  // Simulate pricing data for recharts
  const PRICING_HISTORY = [
    { month: 'Jul 25', price: activeProduct.price + 150 },
    { month: 'Sep 25', price: activeProduct.price + 100 },
    { month: 'Nov 25', price: activeProduct.price + 50 },
    { month: 'Jan 26', price: activeProduct.price + 50 },
    { month: 'Mar 26', price: activeProduct.price },
    { month: 'May 26', price: activeProduct.price },
    { month: 'Jul 26', price: Math.round(activeProduct.price * (1 - activeProduct.discount / 100)) }
  ];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor || !revContent) return;
    addReview(activeProduct.id, revRating, revAuthor, revContent);
    setRevAuthor('');
    setRevContent('');
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    play('success');
    setQalist(prev => [...prev, { q: newQuestion, a: 'Scanning support ledger for solutions... Automated agent will dispatch replies shortly.', author: 'Guest Calibrator' }]);
    setNewQuestion('');
    addNotification('Question Submitted', 'Your question has been mapped to our product forum.', 'success');
  };

  const triggerArMock = () => {
    play('achievement');
    setArActive(true);
    addNotification('AR Preview Enabled', 'Acquiring camera matrix feed... Hold device to target anchor.', 'success');
    addSystemLog('Storefront', 'success', `AR Spatial session initialized for device ID: ${activeProduct.id}`);
  };

  // Extract reviews for product
  const productReviews = reviews.filter(r => r.productId === activeProduct.id && r.approved);

  // AI Review Summary generator
  const getAiSummaryText = () => {
    if (productReviews.length === 0) {
      return 'No verified reviews submitted to train the LLM summarizer.';
    }
    const sumVal = productReviews.reduce((sum, r) => sum + r.rating, 0);
    const avg = (sumVal / productReviews.length).toFixed(1);
    return `Synthesizing ${productReviews.length} verified calibration logs. Customers praise the high-grade industrial finish and precise haptic speed rate, reporting an average satisfaction coefficient of ${avg}/5.0. Bone conduction audio resonators are highly recommended at 500Hz frequencies.`;
  };

  const currentPrice = activeProduct.price * (1 - activeProduct.discount / 100);

  return (
    <div id="product-details-viewport" className="space-y-12 animate-fade-in pb-12 text-left">
      
      {/* Back to listings button */}
      <button
        onClick={() => navigateTo('store_home')}
        className="text-xs text-stone-500 hover:text-orange-500 flex items-center gap-1 cursor-pointer"
      >
        <ArrowLeftRight size={12} className="rotate-90" />
        Return to Showcase
      </button>

      {/* AR Mock Overlay */}
      {arActive && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col justify-between p-6">
          <div className="flex justify-between items-center text-white">
            <span className="font-mono text-xs text-orange-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Camera size={14} className="animate-pulse" />
              Active Spatial Projection (Simulation Mode)
            </span>
            <button 
              onClick={() => { play('click'); setArActive(false); }}
              className="text-white hover:text-stone-300 font-bold text-xs"
            >
              Exit projection
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center relative">
            <div className="absolute w-80 h-80 border border-dashed border-orange-500/40 rounded-full animate-spin-slow" />
            <div className="absolute w-64 h-64 border border-dashed border-hotpink/30 rounded-3xl" />
            <div className="text-center space-y-4 relative z-10 max-w-sm p-6 bg-stone-900/40 backdrop-blur-md rounded-2xl border border-white/10">
              <img src={activeProduct.image} alt={activeProduct.name} className="w-40 h-40 object-cover mx-auto rounded-xl shadow-2xl animate-bounce" />
              <h3 className="font-display font-semibold text-sm text-white">{activeProduct.name}</h3>
              <p className="text-[10px] text-stone-400 leading-relaxed">
                Projected virtual object inside local workspace viewport bounds. Click exit to dismantle projection.
              </p>
            </div>
          </div>

          <span className="text-[9px] font-mono text-stone-500 text-center">Camera anchor secured. Coordinate mapping certified via Sunset ERP.</span>
        </div>
      )}

      {/* Main product visual rows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE GALLERY & 360 ROTATE */}
        <div className="space-y-6">
          <GlassCard className="p-4 border-stone-200/60 dark:border-stone-850 bg-white/70 dark:bg-stone-950/40 backdrop-blur-md relative overflow-hidden">
            {/* Main view aspect box */}
            <div 
              onMouseEnter={() => setZoomScale(true)}
              onMouseLeave={() => setZoomScale(false)}
              className="aspect-4/3 rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-950 border border-stone-200/40 dark:border-stone-800/40 relative cursor-zoom-in"
            >
              <img 
                src={activeImg} 
                alt={activeProduct.name} 
                className={`w-full h-full object-cover transition-transform duration-300 ${zoomScale ? 'scale-125' : 'scale-100'}`} 
              />
              <span className="absolute bottom-3 left-3 bg-stone-900/80 text-white font-mono text-[9px] px-2 py-0.5 rounded uppercase">
                {zoomScale ? 'Spatial Zoom Active' : 'Hover image to Zoom'}
              </span>
            </div>

            {/* Thumbnail selector gallery list */}
            {activeProduct.images.length > 1 && (
              <div className="flex gap-2.5 mt-3 justify-center">
                {activeProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => { play('click'); setActiveImg(img); }}
                    className={`w-14 h-11 rounded-lg overflow-hidden border cursor-pointer ${
                      activeImg === img ? 'border-orange-500 ring-2 ring-orange-500/10' : 'border-stone-200 dark:border-stone-800'
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </GlassCard>

          {/* 360 VIEWER SIMULATION BAR */}
          {activeProduct.model3dAvailable && (
            <div className="p-5 rounded-2xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Rotate3d size={14} className="text-orange-500 animate-spin-slow" />
                  360-Degree Mechanical Rotator
                </span>
                <span className="font-mono text-[10px] text-orange-500 font-bold">{rotDegree}° Sweep</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={rotDegree}
                onChange={(e) => { play('hover'); setRotDegree(Number(e.target.value)); }}
                className="w-full accent-orange-600 bg-stone-200 dark:bg-stone-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-[9px] text-stone-500 leading-relaxed font-light text-center">
                Drag slider to rotate high-fidelity vector chassis matrix. Simulating actual mechanical joint tensions.
              </p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: CORE SUMMARY, CHOICES, CART ACTIONS */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="px-2.5 py-1 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-[9px] font-bold uppercase tracking-widest">{activeProduct.category}</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 dark:text-white leading-tight tracking-tight">{activeProduct.name}</h1>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill={i < Math.floor(activeProduct.rating) ? 'currentColor' : 'none'} className="stroke-current" />
                ))}
              </div>
              <span className="text-xs font-mono text-stone-400">({activeProduct.reviewsCount} verified reviews)</span>
              <div className="h-3 w-px bg-stone-200 dark:bg-stone-800" />
              <span className="text-xs text-stone-500 font-mono font-bold">SKU: {activeProduct.id.toUpperCase()}</span>
            </div>
          </div>

          <p className="text-stone-700 dark:text-stone-200 text-sm leading-relaxed font-normal">
            {activeProduct.description}
          </p>

          {/* Pricing parameters block */}
          <div className="p-4 rounded-2xl bg-stone-100 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-stone-700 dark:text-stone-300 uppercase tracking-widest font-bold">Enterprise Offering</span>
              <div className="flex items-baseline gap-2 pt-1">
                <span className="font-mono font-black text-2xl text-stone-900 dark:text-white">
                  ${Math.round(currentPrice)}
                </span>
                {activeProduct.discount > 0 && (
                  <span className="font-mono text-sm text-stone-500 dark:text-stone-400 line-through">
                    ${activeProduct.price}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 block font-bold pt-0.5">Stock Status: {activeProduct.stock} Units Checked</span>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-stone-700 dark:text-stone-300 font-mono block font-bold">Delivery Estimate</span>
              <span className="text-xs font-bold text-stone-850 dark:text-white block flex items-center justify-end gap-1 font-sans">
                <Truck size={12} className="text-orange-600 dark:text-orange-400" />
                {activeProduct.deliveryDaysEstimate} Business Days
              </span>
            </div>
          </div>

          {/* Variants selectors if available */}
          {activeProduct.variants && activeProduct.variants.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest text-left">Chassis Graphite Finishes</h4>
              <div className="grid grid-cols-2 gap-2">
                {activeProduct.variants.map(variant => (
                  <button
                    key={variant.id}
                    onClick={() => { play('click'); setSelectedVariant(variant.id); }}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      selectedVariant === variant.id 
                        ? 'border-orange-600 bg-orange-600/5 dark:bg-orange-600/10' 
                        : 'border-stone-200 dark:border-stone-850 text-stone-500 hover:border-stone-400'
                    }`}
                  >
                    <span className="text-xs font-semibold text-stone-800 dark:text-white block">{variant.name}</span>
                    <span className="text-[10px] font-mono text-orange-500 block pt-0.5">
                      {variant.priceOffset === 0 ? 'Standard Price' : `+$${variant.priceOffset}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Addons checkbox selectors */}
          <div className="space-y-2.5">
            <h4 className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest text-left">Add-on Coverages</h4>
            <div className="grid grid-cols-2 gap-3">
              <label className="p-3 rounded-xl border border-stone-200 dark:border-stone-850 flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addons.installation}
                  onChange={(e) => { play('click'); setAddons(prev => ({ ...prev, installation: e.target.checked })); }}
                  className="rounded border-stone-300 text-orange-600 focus:ring-orange-500 cursor-pointer h-4 w-4 mt-0.5"
                />
                <div>
                  <span className="text-xs font-semibold text-stone-800 dark:text-white block">Calibration Tech</span>
                  <span className="text-[9px] font-mono text-stone-400 block pt-0.5">+$99 (Drone-guided setup)</span>
                </div>
              </label>

              <label className="p-3 rounded-xl border border-stone-200 dark:border-stone-850 flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addons.insurance}
                  onChange={(e) => { play('click'); setAddons(prev => ({ ...prev, insurance: e.target.checked })); }}
                  className="rounded border-stone-300 text-orange-600 focus:ring-orange-500 cursor-pointer h-4 w-4 mt-0.5"
                />
                <div>
                  <span className="text-xs font-semibold text-stone-800 dark:text-white block">Sunset Damage Shield</span>
                  <span className="text-[9px] font-mono text-stone-400 block pt-0.5">+$149 (Complete replacement)</span>
                </div>
              </label>
            </div>
          </div>

          {/* Core Checkout Cart trigger buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => { 
                play('success'); 
                const offset = activeProduct.variants?.find(v => v.id === selectedVariant)?.priceOffset || 0;
                const prodWithOffset = { ...activeProduct, price: activeProduct.price + offset };
                addToCart(prodWithOffset, 1, selectedVariant || undefined); 
              }}
              className="flex-1 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm tracking-tight transition-all text-center cursor-pointer shadow-lg shadow-orange-500/10 animate-pulse"
            >
              Dispatch to Shopping Basket
            </button>

            <button
              onClick={() => toggleWishlist(activeProduct.id)}
              className={`p-3.5 rounded-2xl border cursor-pointer ${
                wishlist.includes(activeProduct.id)
                  ? 'border-hotpink/40 bg-hotpink/10 text-hotpink shadow-inner'
                  : 'border-stone-200 dark:border-stone-800 text-stone-400 hover:text-stone-600'
              }`}
              title="Add to wishlist"
            >
              <Heart size={16} fill={wishlist.includes(activeProduct.id) ? 'currentColor' : 'none'} />
            </button>

            <button
              onClick={() => toggleCompare(activeProduct.id)}
              className={`p-3.5 rounded-2xl border cursor-pointer ${
                compareList.includes(activeProduct.id)
                  ? 'border-orange-500/40 bg-orange-50/10 text-orange-600 dark:text-orange-400 shadow-inner'
                  : 'border-stone-200 dark:border-stone-800 text-stone-400 hover:text-stone-600'
              }`}
              title="Compare specs board"
            >
              <ArrowLeftRight size={16} />
            </button>
          </div>

          <Button 
            variant="secondary" 
            size="sm" 
            className="w-full text-xs font-mono py-2.5"
            onClick={triggerArMock}
          >
            Launch Holographic AR Projection
          </Button>
        </div>

      </div>

      {/* ========================================== */}
      {/* EXTENSIVE LOWER DETAILS BLOCK WITH TABS    */}
      {/* ========================================== */}
      <section className="space-y-6">
        <div className="flex border-b border-stone-300 dark:border-stone-800 gap-2 overflow-x-auto">
          {['specs', 'history', 'reviews', 'qa'].map(tab => (
            <button
              key={tab}
              onClick={() => { play('click'); setDetailsTab(tab as any); }}
              className={`px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
                detailsTab === tab 
                  ? 'border-orange-600 text-orange-600 dark:text-orange-400' 
                  : 'border-transparent text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              {tab === 'specs' && 'Product Specifications'}
              {tab === 'history' && 'Market Price Trends'}
              {tab === 'reviews' && 'Calibrators Reviews'}
              {tab === 'qa' && 'Community Forum Q&A'}
            </button>
          ))}
        </div>

        {/* TAB 1: PRODUCT SPECS SHEET */}
        {detailsTab === 'specs' && (
          <div className="p-6 rounded-3xl border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/40 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              {Object.entries(activeProduct.specs).map(([key, val], idx) => (
                <div key={idx} className="flex justify-between items-center pb-3 border-b border-stone-200 dark:border-stone-800">
                  <span className="font-mono text-stone-600 dark:text-stone-300 font-bold uppercase">{key}</span>
                  <span className="font-sans font-semibold text-stone-800 dark:text-stone-100 text-right">{val}</span>
                </div>
              ))}
            </div>

            {/* DOWNLOAD COMPATIBILITY MANUALS */}
            <div className="pt-4 border-t border-stone-150 dark:border-stone-900 flex flex-wrap gap-4 justify-between items-center">
              <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
                <FileText size={12} className="text-orange-500 animate-pulse" />
                Durable Firmware Documentation Mapped
              </span>
              <div className="flex gap-2">
                <button 
                  onClick={() => { play('click'); addNotification('Download Initiated', 'Firmware specifications manual dispatched to client.', 'success'); }}
                  className="px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 font-medium text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  <Download size={10} />
                  Firmware.PDF (12.4 MB)
                </button>
                <button 
                  onClick={() => { play('click'); addNotification('Download Initiated', 'Warranty registration contract dispatched to client.', 'success'); }}
                  className="px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 font-medium text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  <Download size={10} />
                  Warranty_Escrow.PDF (2.8 MB)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RECHARTS PRICE HISTORY */}
        {detailsTab === 'history' && (
          <div className="p-6 rounded-3xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/30 dark:bg-neutral-900/10 space-y-4">
            <h3 className="font-display font-semibold text-sm text-stone-800 dark:text-white flex items-center gap-2">
              <Clock size={14} className="text-orange-500" />
              12-Month Market Escrow Trace Tracker
            </h3>
            <p className="text-[11px] text-stone-400 font-light leading-relaxed">
              Analyzes actual transactions across central distribution node arrays. Demonstrates price adjustments driven by active promotional coupons.
            </p>

            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={PRICING_HISTORY}>
                  <XAxis dataKey="month" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip contentStyle={{ background: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px', fontSize: '11px', color: '#fff' }} />
                  <Line type="monotone" dataKey="price" stroke="#ea580c" strokeWidth={2} dot={{ fill: '#ea580c', strokeWidth: 1 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* TAB 3: CUSTOMER REVIEWS W/ REVIEWS SUMMARY */}
        {detailsTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* AI Summarizer block */}
            <div className="lg:col-span-1 p-5 rounded-2xl border border-orange-500 bg-orange-500/10 space-y-4 text-left">
              <div className="flex items-center gap-2 text-orange-800 dark:text-orange-300 font-display font-black text-xs uppercase tracking-wider">
                <Sparkles size={14} className="animate-spin-slow" />
                AI Real-Time Reviews Summarizer
              </div>
              <p className="text-xs text-stone-800 dark:text-stone-200 font-medium leading-relaxed">
                {getAiSummaryText()}
              </p>
              <span className="text-[10px] font-mono text-stone-700 dark:text-stone-400 block pt-1 font-bold">LLM synthesis compiled from active verified logs.</span>
            </div>

            {/* Reviews display and input */}
            <div className="lg:col-span-2 space-y-6">
              {/* Submission block */}
              <div className="p-5 border border-stone-150 dark:border-stone-850 rounded-2xl bg-white dark:bg-stone-900/10">
                <h4 className="font-display font-semibold text-xs text-stone-800 dark:text-white uppercase tracking-wider mb-4">Write verified review</h4>
                
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mb-1">Calibrator Name</span>
                      <input
                        placeholder="Elena Rostova..."
                        value={revAuthor}
                        onChange={(e) => setRevAuthor(e.target.value)}
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full"
                        required
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mb-1">Acoustic Rating</span>
                      <select
                        value={revRating}
                        onChange={(e) => setRevRating(Number(e.target.value))}
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full"
                      >
                        <option value="5">5 Stars (Excellent Calibration)</option>
                        <option value="4">4 Stars (Highly Performant)</option>
                        <option value="3">3 Stars (Average Amplitude)</option>
                        <option value="2">2 Stars (Sub-Optimal Specs)</option>
                        <option value="1">1 Star (Mechanical Failure)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mb-1">Calibrator Feedback Log</span>
                    <textarea
                      placeholder="Input feedback specifications..."
                      rows={3}
                      value={revContent}
                      onChange={(e) => setRevContent(e.target.value)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold text-xs rounded-xl hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    Submit review
                  </button>
                </form>
              </div>

              {/* Verified list reviews */}
              <div className="space-y-4">
                {productReviews.length === 0 ? (
                  <div className="text-center py-6 text-stone-400 text-xs font-light">No displays submitted. Write the first one!</div>
                ) : (
                  productReviews.map(rev => (
                    <div key={rev.id} className="p-4 rounded-xl border border-stone-150 dark:border-stone-850 bg-stone-50/50 dark:bg-stone-900/10 space-y-2 text-left relative">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-stone-800 dark:text-white flex items-center gap-1">
                            <UserCheck size={11} className="text-emerald-500 animate-pulse" />
                            {rev.author}
                          </span>
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-500 font-mono font-bold uppercase px-1.5 py-0.5 rounded">Verified</span>
                        </div>
                        <span className="text-[9px] font-mono text-stone-400">{rev.date}</span>
                      </div>

                      <div className="flex text-amber-500 gap-0.5">
                        {[...Array(rev.rating)].map((_, i) => <Star key={i} size={9} fill="currentColor" />)}
                      </div>

                      <p className="text-xs text-stone-600 dark:text-stone-300 font-light leading-relaxed">
                        "{rev.content}"
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: Q&A FORUM */}
        {detailsTab === 'qa' && (
          <div className="p-6 rounded-3xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/30 dark:bg-neutral-900/10 space-y-6">
            
            {/* QA form */}
            <form onSubmit={handleAddQuestion} className="flex gap-2 text-xs">
              <input
                placeholder="Ask active community about this device specs..."
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2.5 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full"
                required
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-bold flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <Send size={12} />
                Ask
              </button>
            </form>

            {/* QA displays list */}
            <div className="space-y-4 max-h-80 overflow-y-auto custom-scrollbar">
              {qalist.map((qa, i) => (
                <div key={i} className="p-4 rounded-xl border border-stone-150 dark:border-stone-850 bg-white dark:bg-stone-900/20 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-400 flex items-center justify-center font-mono font-bold text-[10px] shrink-0">Q</span>
                    <div>
                      <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">{qa.q}</p>
                      <span className="text-[8px] font-mono text-stone-400">Asked by: {qa.author}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pl-8 border-l border-stone-100 dark:border-stone-850">
                    <span className="w-5 h-5 rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center font-mono font-bold text-[10px] shrink-0">A</span>
                    <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed italic">
                      {qa.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

    </div>
  );
}
