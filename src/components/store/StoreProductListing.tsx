/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Filter, 
  LayoutGrid, 
  List, 
  Search, 
  Mic, 
  Image, 
  CheckCircle, 
  ChevronDown, 
  Star, 
  RotateCcw, 
  Sliders, 
  Sparkles,
  Bookmark,
  Volume2,
  Heart
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/Cards';
import { Input } from '../ui/Input';

interface FilterState {
  brand: string[];
  category: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  onlyInStock: boolean;
  onlyDiscounted: boolean;
}

export function StoreProductListing() {
  const { 
    products, 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    addNotification, 
    addSystemLog,
    setSelectedProductId,
    navigateTo 
  } = useCore();

  const { hoverProps, play } = useSound();

  // Layout View: Grid vs List
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Core Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [aiSearchMode, setAiSearchMode] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [imageUploadActive, setImageUploadActive] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    brand: [],
    category: [],
    minPrice: 0,
    maxPrice: 4000,
    minRating: 0,
    onlyInStock: false,
    onlyDiscounted: false
  });

  const [sortKey, setSortKey] = useState<'rating' | 'price_asc' | 'price_desc' | 'name'>('rating');

  // Saved Filter Profiles
  const [savedFilters, setSavedFilters] = useState<{ name: string; state: FilterState }[]>([
    { name: 'Flagship Collection', state: { brand: ['SUNSET'], category: [], minPrice: 0, maxPrice: 4000, minRating: 4.5, onlyInStock: true, onlyDiscounted: false } }
  ]);
  const [newFilterName, setNewFilterName] = useState('');

  // Pagination states
  const [visibleCount, setVisibleCount] = useState(6);
  const [isInfiniteLoading, setIsInfiniteLoading] = useState(false);

  // Dynamic values extracted from products list
  const BRANDS = Array.from(new Set(products.map(p => p.brand)));
  const CATEGORIES = Array.from(new Set(products.map(p => p.category)));

  const handleBrandToggle = (brand: string) => {
    play('click');
    setFilters(prev => {
      const active = prev.brand.includes(brand);
      const nextBrand = active ? prev.brand.filter(b => b !== brand) : [...prev.brand, brand];
      return { ...prev, brand: nextBrand };
    });
  };

  const handleCategoryToggle = (cat: string) => {
    play('click');
    setFilters(prev => {
      const active = prev.category.includes(cat);
      const nextCategory = active ? prev.category.filter(c => c !== cat) : [...prev.category, cat];
      return { ...prev, category: nextCategory };
    });
  };

  const handleResetFilters = () => {
    play('warning');
    setFilters({
      brand: [],
      category: [],
      minPrice: 0,
      maxPrice: 4000,
      minRating: 0,
      onlyInStock: false,
      onlyDiscounted: false
    });
    setSearchQuery('');
    setAiSearchMode(false);
    addNotification('Filters Cleared', 'Catalog search filter parameters reset.', 'info');
  };

  const handleSaveFilterProfile = () => {
    if (!newFilterName.trim()) return;
    play('achievement');
    setSavedFilters(prev => [...prev, { name: newFilterName, state: { ...filters } }]);
    addNotification('Filter Saved', `Saved search profile: "${newFilterName}"`, 'success');
    addSystemLog('Storefront', 'success', `Saved filter profile ledger: ${newFilterName}`);
    setNewFilterName('');
  };

  const handleApplySavedFilter = (state: FilterState) => {
    play('success');
    setFilters(state);
    addNotification('Filter Applied', 'Loaded selected search profile parameters.', 'success');
  };

  // Simulate Voice Search
  const handleVoiceSearch = () => {
    if (voiceActive) return;
    play('notification');
    setVoiceActive(true);
    addNotification('Voice Recognition', 'Listening... Please speak details now.', 'info');

    setTimeout(() => {
      play('success');
      setSearchQuery('Quantum folding phone');
      setVoiceActive(false);
      addNotification('Voice Recognition', 'Captured: "Quantum folding phone"', 'success');
      addSystemLog('Storefront', 'success', 'Voice search recognition successful: "Quantum folding phone"');
    }, 2200);
  };

  // Simulate Image search
  const handleImageSearch = () => {
    play('notification');
    setImageUploadActive(true);
    addNotification('Image Search Engine', 'Analysing metadata matching electronics matrices...', 'info');

    setTimeout(() => {
      play('success');
      setSearchQuery('HUD Eyewear');
      setImageUploadActive(false);
      addNotification('Image Recognition', 'Identified Match: Horizon AeroGlass HUD Eyewear', 'success');
      addSystemLog('Storefront', 'success', 'Vector image search matched: "Horizon AeroGlass HUD Eyewear"');
    }, 2500);
  };

  // Infinite Scroll Trigger
  const handleLoadMore = () => {
    if (isInfiniteLoading) return;
    play('click');
    setIsInfiniteLoading(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 3);
      setIsInfiniteLoading(false);
      addNotification('Catalog Appended', 'Loaded additional flagship records.', 'info');
    }, 1200);
  };

  // Filter & Sort Logic
  const filteredProducts = products.filter(p => {
    // Search match
    const textToSearch = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
    
    // AI Natural Language Search adjustments
    if (aiSearchMode && searchQuery) {
      const terms = searchQuery.toLowerCase().split(' ');
      const matchScore = terms.reduce((score, t) => score + (textToSearch.includes(t) ? 1 : 0), 0);
      if (matchScore === 0) return false;
    } else if (searchQuery) {
      if (!textToSearch.includes(searchQuery.toLowerCase())) return false;
    }

    // Brand match
    if (filters.brand.length > 0 && !filters.brand.includes(p.brand)) return false;

    // Category match
    if (filters.category.length > 0 && !filters.category.includes(p.category)) return false;

    // Price range
    const discountedPrice = p.price * (1 - p.discount / 100);
    if (discountedPrice < filters.minPrice || discountedPrice > filters.maxPrice) return false;

    // Rating
    if (p.rating < filters.minRating) return false;

    // In Stock
    if (filters.onlyInStock && p.stock <= 0) return false;

    // Discounted
    if (filters.onlyDiscounted && p.discount <= 0) return false;

    return true;
  }).sort((a, b) => {
    const discountedA = a.price * (1 - a.discount / 100);
    const discountedB = b.price * (1 - b.discount / 100);

    if (sortKey === 'price_asc') return discountedA - discountedB;
    if (sortKey === 'price_desc') return discountedB - discountedA;
    if (sortKey === 'name') return a.name.localeCompare(b.name);
    return b.rating - a.rating; // default: high ratings
  });

  return (
    <div id="product-listing-viewport" className="space-y-8 animate-fade-in pb-12 text-left">
      
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200/50 dark:border-stone-850 pb-6">
        <div>
          <h1 className="font-display font-bold text-3xl text-stone-900 dark:text-white tracking-tight">Enterprise Device Catalog</h1>
          <p className="text-xs text-stone-400 font-light mt-1">
            Browse through our flagship collections configured with active haptic and holographic specifications.
          </p>
        </div>

        {/* View Mode & Sort */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-stone-100 dark:bg-stone-950 p-1 rounded-xl border border-stone-200/40 dark:border-stone-800">
            <button
              onClick={() => { play('click'); setViewMode('grid'); }}
              className={`p-2 rounded-lg cursor-pointer ${viewMode === 'grid' ? 'bg-white dark:bg-stone-900 text-orange-500 shadow-xs' : 'text-stone-400'}`}
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => { play('click'); setViewMode('list'); }}
              className={`p-2 rounded-lg cursor-pointer ${viewMode === 'list' ? 'bg-white dark:bg-stone-900 text-orange-500 shadow-xs' : 'text-stone-400'}`}
            >
              <List size={15} />
            </button>
          </div>

          <div className="relative">
            <select
              value={sortKey}
              onChange={(e) => { play('click'); setSortKey(e.target.value as any); }}
              className="appearance-none bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl px-4 py-2 text-xs font-semibold text-stone-700 dark:text-stone-300 pr-8 focus:outline-none focus:border-orange-500 cursor-pointer"
            >
              <option value="rating">Sort: Best Calibrated</option>
              <option value="price_asc">Sort: Price Low-High</option>
              <option value="price_desc">Sort: Price High-Low</option>
              <option value="name">Sort: Alphabetical</option>
            </select>
            <ChevronDown size={12} className="absolute right-3 top-3.5 text-stone-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Main search and content area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* ========================================== */}
        {/* LEFT FILTER SIDE PANEL                     */}
        {/* ========================================== */}
        <aside className="space-y-6 lg:sticky lg:top-24 h-fit">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders size={14} className="text-orange-500" />
              Specifications Filters
            </h3>
            <button 
              onClick={handleResetFilters}
              className="text-[10px] font-mono text-stone-400 hover:text-orange-500 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={10} />
              Reset All
            </button>
          </div>

          {/* BRANDS CHECKBOXES */}
          <div className="p-4 rounded-2xl border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/40 space-y-3">
            <h4 className="text-[11px] font-mono font-bold text-stone-600 dark:text-stone-300 uppercase tracking-widest">Enterprise Brands</h4>
            <div className="space-y-2">
              {BRANDS.map(brand => (
                <label key={brand} className="flex items-center gap-2.5 text-xs font-semibold text-stone-800 dark:text-stone-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.brand.includes(brand)}
                    onChange={() => handleBrandToggle(brand)}
                    className="rounded border-stone-300 text-orange-600 focus:ring-orange-500 cursor-pointer h-4 w-4"
                  />
                  <span className="font-mono">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* CATEGORIES CHECKBOXES */}
          <div className="p-4 rounded-2xl border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/40 space-y-3">
            <h4 className="text-[11px] font-mono font-bold text-stone-600 dark:text-stone-300 uppercase tracking-widest">Device Categories</h4>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center gap-2.5 text-xs font-semibold text-stone-800 dark:text-stone-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.category.includes(cat)}
                    onChange={() => handleCategoryToggle(cat)}
                    className="rounded border-stone-300 text-orange-600 focus:ring-orange-500 cursor-pointer h-4 w-4"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* PRICE RANGE INPUTS */}
          <div className="p-4 rounded-2xl border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/40 space-y-4">
            <h4 className="text-[11px] font-mono font-bold text-stone-600 dark:text-stone-300 uppercase tracking-widest">Pricing Thresholds</h4>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] font-mono font-semibold text-stone-700 dark:text-stone-300">Min ($)</span>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
                  className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-2 py-1 text-xs text-stone-800 dark:text-stone-200 rounded-lg w-full"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-semibold text-stone-700 dark:text-stone-300">Max ($)</span>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-2 py-1 text-xs text-stone-800 dark:text-stone-200 rounded-lg w-full"
                />
              </div>
            </div>
          </div>

          {/* OPTIONS CHECKBOXES */}
          <div className="p-4 rounded-2xl border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/40 space-y-3">
            <h4 className="text-[11px] font-mono font-bold text-stone-600 dark:text-stone-300 uppercase tracking-widest">Availability Constraints</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2.5 text-xs font-semibold text-stone-800 dark:text-stone-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.onlyInStock}
                  onChange={(e) => { play('click'); setFilters(prev => ({ ...prev, onlyInStock: e.target.checked })); }}
                  className="rounded border-stone-300 text-orange-600 focus:ring-orange-500 cursor-pointer h-4 w-4"
                />
                <span>Exclude Out-of-Stock</span>
              </label>
              <label className="flex items-center gap-2.5 text-xs font-semibold text-stone-800 dark:text-stone-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.onlyDiscounted}
                  onChange={(e) => { play('click'); setFilters(prev => ({ ...prev, onlyDiscounted: e.target.checked })); }}
                  className="rounded border-stone-300 text-orange-600 focus:ring-orange-500 cursor-pointer h-4 w-4"
                />
                <span>Active Campaign Discounts</span>
              </label>
            </div>
          </div>

          {/* SAVED PROFILES SECTION */}
          <div className="p-4 rounded-2xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/30 dark:bg-neutral-900/10 space-y-3">
            <h4 className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
              <Bookmark size={11} className="text-orange-500" />
              Saved Search Profiles
            </h4>
            <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar">
              {savedFilters.map((profile, i) => (
                <button
                  key={i}
                  onClick={() => handleApplySavedFilter(profile.state)}
                  className="w-full text-left px-2 py-1.5 rounded-lg text-xs font-mono font-medium hover:bg-orange-500/5 hover:text-orange-500 text-stone-500 dark:text-stone-400 cursor-pointer transition-colors block truncate"
                >
                  ● {profile.name}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-stone-100 dark:border-stone-850 flex gap-1.5">
              <input
                placeholder="Profile Name..."
                value={newFilterName}
                onChange={(e) => setNewFilterName(e.target.value)}
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-2 py-1 text-[10px] text-stone-800 dark:text-stone-200 rounded-lg w-full"
              />
              <button
                onClick={handleSaveFilterProfile}
                className="px-2 py-1 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-[10px] font-semibold cursor-pointer shrink-0"
              >
                Save
              </button>
            </div>
          </div>
        </aside>

        {/* ========================================== */}
        {/* PRODUCT GRID / CATALOG CONTENT             */}
        {/* ========================================== */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* SEARCH BAR W/ AI + VOICE + IMAGE TRIGGERS */}
          <div className="p-4 rounded-3xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-950 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 text-stone-500" size={16} />
              <input
                id="catalog-search-bar-input"
                placeholder={aiSearchMode ? "AI Search e.g., 'I want space graphite foldable smartphone with titanium accents'" : "Search specifications, SKUs, tech categories..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-4 py-3 pl-11 rounded-2xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full font-sans shadow-inner"
              />
            </div>

            <div className="flex gap-2 shrink-0 justify-end">
              {/* Voice search button */}
              <button
                onClick={handleVoiceSearch}
                className={`p-3 rounded-2xl border cursor-pointer relative ${
                  voiceActive 
                    ? 'border-hotpink/40 bg-hotpink/10 text-hotpink animate-pulse' 
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-stone-500 hover:text-stone-800'
                }`}
                title="Simulate Voice Search"
              >
                <Mic size={16} />
              </button>

              {/* Image search button */}
              <button
                onClick={handleImageSearch}
                className={`p-3 rounded-2xl border cursor-pointer relative ${
                  imageUploadActive 
                    ? 'border-orange-500/40 bg-orange-50/10 text-orange-500' 
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-stone-500 hover:text-stone-800'
                }`}
                title="Simulate Image Search Upload"
              >
                <Image size={16} />
              </button>

              {/* AI NLP Search mode selector toggle */}
              <button
                onClick={() => { play('click'); setAiSearchMode(!aiSearchMode); }}
                className={`px-4 rounded-2xl border font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer ${
                  aiSearchMode 
                    ? 'bg-linear-to-r from-orange-600 to-hotpink border-none text-white shadow-md shadow-orange-500/10' 
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-stone-400'
                }`}
              >
                <Sparkles size={11} />
                AI NLP Mode
              </button>
            </div>
          </div>

          {/* AI Search Mode Notification banner */}
          {aiSearchMode && searchQuery && (
            <div className="p-3 rounded-xl bg-orange-500/5 border border-orange-500/15 text-xs text-orange-600 dark:text-orange-400 flex items-center gap-2">
              <Sparkles size={12} className="animate-spin-slow" />
              <span>AI Search calibrated match filters. Showing results scoring high on: <strong>"{searchQuery}"</strong></span>
            </div>
          )}

          {/* Empty State checks */}
          {filteredProducts.length === 0 ? (
            <div className="p-12 border border-dashed border-stone-200 dark:border-stone-800 rounded-3xl text-center space-y-4">
              <div className="w-12 h-12 bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-400 rounded-xl flex items-center justify-center mx-auto">
                <Search size={20} />
              </div>
              <h3 className="font-display font-semibold text-base text-stone-800 dark:text-white">No Calibration Matches</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto font-light leading-relaxed">
                No active devices found aligning with these filter thresholds. Try resynchronizing or clearing parameter grids above.
              </p>
              <Button variant="secondary" size="sm" onClick={handleResetFilters}>Clear Filters</Button>
            </div>
          ) : (
            <>
              {/* CATALOG GRID */}
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                {filteredProducts.slice(0, visibleCount).map(prod => {
                  const discountedPrice = Math.round(prod.price * (1 - prod.discount / 100));
                  return (
                    <GlassCard
                      key={prod.id}
                      className={`p-5 border-stone-200/60 dark:border-stone-850 hover:-translate-y-1 hover:border-orange-500/30 dark:hover:border-orange-500/20 transition-all duration-300 relative group text-left ${
                        viewMode === 'list' ? 'flex flex-col sm:flex-row gap-6 items-center' : ''
                      }`}
                    >
                      {/* Image Frame */}
                      <div 
                        onClick={() => { setSelectedProductId(prod.id); navigateTo('store_product'); }}
                        className={`rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-950 border border-stone-200/40 dark:border-stone-800/40 relative cursor-pointer ${
                          viewMode === 'list' ? 'w-full sm:w-48 aspect-4/3 shrink-0' : 'aspect-4/3 mb-4'
                        }`}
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

                      {/* Details Box */}
                      <div className="flex-1 flex flex-col justify-between h-full">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start gap-1">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-stone-600 dark:text-stone-400 uppercase tracking-wider">{prod.category}</span>
                              <h3 
                                onClick={() => { setSelectedProductId(prod.id); navigateTo('store_product'); }}
                                className="font-display font-bold text-sm text-stone-800 dark:text-white hover:text-orange-500 cursor-pointer transition-colors line-clamp-1"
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
                            <span className="text-[10px] font-mono font-bold text-stone-600 dark:text-stone-350">({prod.reviewsCount} reviews)</span>
                          </div>

                          <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-normal line-clamp-2">
                            {prod.description}
                          </p>
                          
                          {/* Display core specification tags */}
                          <div className="flex flex-wrap gap-1 pt-1.5">
                            {Object.entries(prod.specs).slice(0, 2).map(([k, v], idx) => (
                              <span key={idx} className="px-2 py-0.5 rounded-md bg-stone-150 dark:bg-stone-900 text-[10px] font-mono font-bold text-stone-700 dark:text-stone-300 truncate max-w-40">
                                {k}: {v}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions line */}
                        <div className="pt-4 mt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between">
                          <div>
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono font-extrabold text-sm text-stone-900 dark:text-white">
                                ${discountedPrice}
                              </span>
                              {prod.discount > 0 && (
                                <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400 line-through">
                                  ${prod.price}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] font-mono text-stone-600 dark:text-stone-350 font-bold block">Stock: {prod.stock > 0 ? `${prod.stock} Units` : 'OUT OF STOCK'}</span>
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
                              disabled={prod.stock <= 0}
                              className={`px-3 py-1.5 rounded-lg font-semibold text-xs transition-all cursor-pointer ${
                                prod.stock <= 0 
                                  ? 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed dark:bg-stone-900 dark:border-stone-850 dark:text-stone-500' 
                                  : 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-white'
                              }`}
                            >
                              {prod.stock <= 0 ? 'Sold Out' : 'Add Cart'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>

              {/* PAGINATION / INFINITE SCROLL */}
              {visibleCount < filteredProducts.length && (
                <div className="pt-6 text-center">
                  <button
                    onClick={handleLoadMore}
                    disabled={isInfiniteLoading}
                    className="px-6 py-3 border border-stone-200 dark:border-stone-800 rounded-xl bg-white hover:bg-stone-50 dark:bg-stone-950 dark:hover:bg-stone-900 text-xs font-semibold text-stone-600 dark:text-stone-300 flex items-center gap-2 mx-auto cursor-pointer"
                  >
                    {isInfiniteLoading ? (
                      <>
                        <span className="h-3 w-3 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
                        Scanning Logs Buffer...
                      </>
                    ) : (
                      <>
                        Load More Flagships
                        <ChevronDown size={14} />
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </div>

    </div>
  );
}
