/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Copy, 
  Trash2, 
  Settings, 
  ArrowLeftRight, 
  Sparkles, 
  Sliders, 
  Edit3, 
  Save, 
  X,
  Database
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/Cards';
import { Product } from '../../types';

export function DashboardProducts() {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    duplicateProduct, 
    deleteProduct, 
    bulkAdjustPrices, 
    bulkAdjustStock,
    addNotification,
    addSystemLog
  } = useCore();

  const { play } = useSound();

  // Create Product popup state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProd, setNewProd] = useState({
    name: '',
    category: 'Flagship Mobile',
    brand: 'SUNSET',
    price: 999,
    description: '',
    stock: 20,
    discount: 0,
    badge: 'NEW',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    specDisplay: '',
    specProcessor: '',
    specMemory: '',
    specStorage: ''
  });

  // Inline editing product ID
  const [inlineEditingId, setInlineEditingId] = useState<string | null>(null);
  const [inlinePrice, setInlinePrice] = useState<number>(0);
  const [inlineStock, setInlineStock] = useState<number>(0);

  // Bulk adjusting inputs
  const [bulkPricePct, setBulkPricePct] = useState<number>(10);
  const [bulkStockAmt, setBulkStockAmt] = useState<number>(5);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.description) return;
    
    // Assemble specs
    const specs: Record<string, string> = {};
    if (newProd.specDisplay) specs.Display = newProd.specDisplay;
    if (newProd.specProcessor) specs.Processor = newProd.specProcessor;
    if (newProd.specMemory) specs.Memory = newProd.specMemory;
    if (newProd.specStorage) specs.Storage = newProd.specStorage;

    const added: Omit<Product, 'id'> = {
      name: newProd.name,
      category: newProd.category,
      brand: newProd.brand,
      price: Number(newProd.price),
      description: newProd.description,
      rating: 5.0,
      reviewsCount: 1,
      stock: Number(newProd.stock),
      discount: Number(newProd.discount),
      badge: newProd.badge || undefined,
      image: newProd.image,
      images: [newProd.image],
      specs,
      warrantyYears: 2,
      deliveryDaysEstimate: 3,
      variants: []
    };

    addProduct(added);
    setShowAddForm(false);
    
    // Reset form
    setNewProd({
      name: '',
      category: 'Flagship Mobile',
      brand: 'SUNSET',
      price: 999,
      description: '',
      stock: 20,
      discount: 0,
      badge: 'NEW',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
      specDisplay: '',
      specProcessor: '',
      specMemory: '',
      specStorage: ''
    });
  };

  const handleInlineSave = (id: string) => {
    play('success');
    updateProduct(id, { price: inlinePrice, stock: inlineStock });
    addNotification('Inline Sync Complete', `Updated price ($${inlinePrice}) and stock (${inlineStock} units) on product.`, 'success');
    addSystemLog('Warehouse', 'success', `Inline update complete on product template ID: ${id}`);
    setInlineEditingId(null);
  };

  const handleStartInlineEdit = (p: Product) => {
    play('click');
    setInlineEditingId(p.id);
    setInlinePrice(p.price);
    setInlineStock(p.stock);
  };

  return (
    <div id="dashboard-products-viewport" className="space-y-8 animate-fade-in pb-12 text-left">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/50 dark:border-stone-850 pb-6">
        <div>
          <h1 className="font-display font-bold text-3xl text-stone-900 dark:text-white tracking-tight">Active Inventory Matrix</h1>
          <p className="text-xs text-stone-400 font-light mt-1">
            Complete inventory CRUD templates, inline adjusting, and global bulk price/stock calibration grids.
          </p>
        </div>

        <button
          onClick={() => { play('click'); setShowAddForm(!showAddForm); }}
          className="px-4 py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md shadow-orange-500/10"
        >
          <Plus size={15} />
          Create Product
        </button>
      </div>

      {/* CREATE PRODUCT FORM DIALOG SCREEN */}
      {showAddForm && (
        <div className="p-6 border border-stone-200 dark:border-stone-800 rounded-3xl bg-stone-50 dark:bg-stone-900/20 text-xs">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Package size={14} className="text-orange-500 animate-pulse" />
              Build New Product Specs
            </h3>
            <button onClick={() => setShowAddForm(false)} className="text-stone-400 hover:text-stone-600">
              <X size={16} />
            </button>
          </div>

          <form onSubmit={handleCreateSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Core details column */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Device Name</span>
                <input
                  placeholder="e.g., Sunset Obsidian Tablet..."
                  value={newProd.name}
                  onChange={(e) => setNewProd(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Category</span>
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd(prev => ({ ...prev, category: e.target.value }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                  >
                    <option value="Flagship Mobile">Flagship Mobile</option>
                    <option value="Augmented Wearables">Augmented Wearables</option>
                    <option value="Audio Transducers">Audio Transducers</option>
                    <option value="Display Synthesizers">Display Synthesizers</option>
                  </select>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Brand</span>
                  <select
                    value={newProd.brand}
                    onChange={(e) => setNewProd(prev => ({ ...prev, brand: e.target.value }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                  >
                    <option value="SUNSET">SUNSET</option>
                    <option value="HORIZON">HORIZON</option>
                    <option value="ZENITH">ZENITH</option>
                    <option value="APEX">APEX</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Specs Description</span>
                <textarea
                  placeholder="Acoustic features, material graphite finish..."
                  rows={3}
                  value={newProd.description}
                  onChange={(e) => setNewProd(prev => ({ ...prev, description: e.target.value }))}
                  className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full resize-none"
                  required
                />
              </div>
            </div>

            {/* Pricing / stock column */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Price ($)</span>
                  <input
                    type="number"
                    value={newProd.price}
                    onChange={(e) => setNewProd(prev => ({ ...prev, price: Number(e.target.value) }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                    required
                  />
                </div>

                <div>
                  <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Discount (%)</span>
                  <input
                    type="number"
                    value={newProd.discount}
                    onChange={(e) => setNewProd(prev => ({ ...prev, discount: Number(e.target.value) }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Initial Stock</span>
                  <input
                    type="number"
                    value={newProd.stock}
                    onChange={(e) => setNewProd(prev => ({ ...prev, stock: Number(e.target.value) }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                    required
                  />
                </div>

                <div>
                  <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Display Badge</span>
                  <input
                    placeholder="e.g., NEW RELEASE..."
                    value={newProd.badge}
                    onChange={(e) => setNewProd(prev => ({ ...prev, badge: e.target.value }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                  />
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Representative image url</span>
                <input
                  placeholder="https://images.unsplash.com/photo-..."
                  value={newProd.image}
                  onChange={(e) => setNewProd(prev => ({ ...prev, image: e.target.value }))}
                  className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                />
              </div>
            </div>

            {/* Custom specification column */}
            <div className="space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-stone-400 uppercase block font-bold">Custom Technical Spec sheet</span>
                
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Display specs..."
                    value={newProd.specDisplay}
                    onChange={(e) => setNewProd(prev => ({ ...prev, specDisplay: e.target.value }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-2 py-1 text-[10px] text-stone-850"
                  />
                  <input
                    placeholder="Processor specs..."
                    value={newProd.specProcessor}
                    onChange={(e) => setNewProd(prev => ({ ...prev, specProcessor: e.target.value }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-2 py-1 text-[10px] text-stone-850"
                  />
                  <input
                    placeholder="Memory specs..."
                    value={newProd.specMemory}
                    onChange={(e) => setNewProd(prev => ({ ...prev, specMemory: e.target.value }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-2 py-1 text-[10px] text-stone-850"
                  />
                  <input
                    placeholder="Storage specs..."
                    value={newProd.specStorage}
                    onChange={(e) => setNewProd(prev => ({ ...prev, specStorage: e.target.value }))}
                    className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-2 py-1 text-[10px] text-stone-850"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase cursor-pointer transition-colors"
              >
                Register Spec & Dispatch to Catalog
              </button>
            </div>

          </form>
        </div>
      )}

      {/* ========================================== */}
      {/* GLOBAL BULK ADJUSTMENT PANELS              */}
      {/* ========================================== */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Bulk Pricing Card */}
        <div className="p-5 rounded-3xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 text-left space-y-4">
          <div className="flex items-center gap-2">
            <Sliders size={15} className="text-orange-500 animate-spin-slow" />
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-stone-800 dark:text-white">Bulk Price Calibration</h3>
          </div>
          <p className="text-[11px] text-stone-400 font-light">
            Adjust prices globally across all database templates by a positive or negative percentage.
          </p>
          <div className="flex gap-2 text-xs">
            <div className="relative flex-1">
              <input
                type="number"
                value={bulkPricePct}
                onChange={(e) => setBulkPricePct(Number(e.target.value))}
                className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2.5 rounded-xl text-stone-800 dark:text-stone-200 w-full"
              />
              <span className="absolute right-3 top-2.5 font-mono font-bold text-stone-400">%</span>
            </div>
            <button
              onClick={() => { play('achievement'); bulkAdjustPrices(bulkPricePct); }}
              className="px-4 py-2.5 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl cursor-pointer"
            >
              Adjust Catalog
            </button>
          </div>
        </div>

        {/* Bulk Stock Card */}
        <div className="p-5 rounded-3xl border border-stone-200/50 dark:border-stone-850 bg-stone-50/50 dark:bg-neutral-900/10 text-left space-y-4">
          <div className="flex items-center gap-2">
            <Sliders size={15} className="text-orange-500" />
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-stone-800 dark:text-white">Bulk Stock Re-Calibration</h3>
          </div>
          <p className="text-[11px] text-stone-400 font-light">
            Calibrate central stock records. Increase/decrease active storage reserves globally.
          </p>
          <div className="flex gap-2 text-xs">
            <div className="relative flex-1">
              <input
                type="number"
                value={bulkStockAmt}
                onChange={(e) => setBulkStockAmt(Number(e.target.value))}
                className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2.5 rounded-xl text-stone-800 dark:text-stone-200 w-full"
              />
              <span className="absolute right-3 top-2.5 font-mono font-bold text-stone-400">Qty</span>
            </div>
            <button
              onClick={() => { play('achievement'); bulkAdjustStock(bulkStockAmt); }}
              className="px-4 py-2.5 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl cursor-pointer"
            >
              Adjust Stock
            </button>
          </div>
        </div>

      </section>

      {/* ========================================== */}
      {/* ACTIVE PRODUCTS LIST GRID                  */}
      {/* ========================================== */}
      <section className="space-y-4">
        <h3 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
          <Database size={14} className="text-orange-500" />
          Synchronized ERP Hardware list
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(prod => (
            <GlassCard key={prod.id} className="p-5 border-stone-200/60 dark:border-stone-850 relative group flex flex-col justify-between text-left">
              <div>
                <div className="flex gap-4 items-center pb-4 border-b border-stone-100 dark:border-stone-900 mb-4">
                  <img src={prod.image} className="w-16 h-12 rounded-lg object-cover shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[9px] font-mono text-stone-400 uppercase">{prod.category}</span>
                    <h4 className="text-xs font-bold text-stone-800 dark:text-white truncate">{prod.name}</h4>
                  </div>
                </div>

                {/* Specs inline adjusts or display */}
                {inlineEditingId === prod.id ? (
                  <div className="space-y-3 pt-2 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Adjust Price ($)</span>
                        <input
                          type="number"
                          value={inlinePrice}
                          onChange={(e) => setInlinePrice(Number(e.target.value))}
                          className="bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-850 px-2 py-1 rounded w-full"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Adjust Stock</span>
                        <input
                          type="number"
                          value={inlineStock}
                          onChange={(e) => setInlineStock(Number(e.target.value))}
                          className="bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-850 px-2 py-1 rounded w-full"
                        />
                      </div>
                    </div>

                    <div className="flex gap-1.5 pt-2">
                      <button
                        onClick={() => handleInlineSave(prod.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                      >
                        <Save size={11} />
                        Save
                      </button>
                      <button
                        onClick={() => setInlineEditingId(null)}
                        className="px-3 py-1.5 rounded-lg border border-stone-200 text-stone-400 font-bold text-[10px] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 text-[11px] font-mono">
                    <div className="flex justify-between">
                      <span className="text-stone-400 uppercase">Base Price</span>
                      <span className="font-bold text-stone-800 dark:text-stone-200">${prod.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400 uppercase">Campaign Disc</span>
                      <span className="font-bold text-hotpink">{prod.discount}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400 uppercase">Reserves Stock</span>
                      <span className={`font-bold ${prod.stock <= 5 ? 'text-amber-500' : 'text-emerald-500'}`}>{prod.stock} Units</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action operations buttons */}
              {inlineEditingId !== prod.id && (
                <div className="pt-4 mt-4 border-t border-stone-100 dark:border-stone-900 flex items-center justify-between gap-1">
                  <button
                    onClick={() => handleStartInlineEdit(prod)}
                    className="px-2.5 py-1.5 border border-stone-200 dark:border-stone-800 text-[10px] font-bold text-stone-600 dark:text-stone-400 hover:text-orange-500 rounded-lg cursor-pointer flex items-center gap-1"
                  >
                    <Edit3 size={11} />
                    Adjust
                  </button>
                  
                  <div className="flex gap-1">
                    <button
                      onClick={() => { play('click'); duplicateProduct(prod.id); }}
                      className="p-1.5 border border-stone-200 dark:border-stone-800 text-stone-400 hover:text-stone-600 rounded-lg cursor-pointer"
                      title="Duplicate template"
                    >
                      <Copy size={11} />
                    </button>
                    <button
                      onClick={() => { play('warning'); deleteProduct(prod.id); }}
                      className="p-1.5 border border-stone-200 dark:border-stone-800 text-stone-400 hover:text-rose-500 rounded-lg cursor-pointer"
                      title="Archive device"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </section>

    </div>
  );
}
