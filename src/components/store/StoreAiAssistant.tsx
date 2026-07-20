/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  MessageSquare, 
  CheckCircle, 
  Cpu, 
  Mic, 
  Image as ImageIcon, 
  Search, 
  HelpCircle, 
  ShieldCheck, 
  Sliders, 
  Smartphone, 
  Volume2, 
  Activity, 
  Coins, 
  Gift, 
  Wrench, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { triggerCelebration } from '../common/Celebrations';

export function StoreAiAssistant() {
  const { 
    products, 
    cart, 
    addToCart, 
    navigateTo, 
    addNotification, 
    addSystemLog,
    setSelectedProductId,
    userProfile
  } = useCore();

  const { play } = useSound();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'advisor' | 'finder' | 'smart_cart' | 'image_voice'>('advisor');

  // --- ADVISOR CHAT STATE ---
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'assistant'; text: string; timestamp: string }[]>([
    { sender: 'assistant', text: 'Welcome to Sunset AI Omniscient Intelligence. How may I optimize your spatial hardware deployment today?', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // --- PRODUCT FINDER STATE ---
  const [compatA, setCompatA] = useState(products[0]?.id || '');
  const [compatB, setCompatB] = useState(products[1]?.id || '');
  const [compatResult, setCompatResult] = useState<string | null>(null);

  const [giftRecipient, setGiftRecipient] = useState('techie');
  const [giftBudget, setGiftBudget] = useState(1000);
  const [giftResult, setGiftResult] = useState<{ name: string; desc: string; price: number; reason: string } | null>(null);

  // --- IMAGE / VOICE SEARCH STATE ---
  const [voiceActive, setVoiceActive] = useState(false);
  const [searchedProduct, setSearchedProduct] = useState<typeof products[0] | null>(null);

  // --- BUDGET STATE ---
  const [budgetLimit, setBudgetLimit] = useState(2500);

  // --- EFFECT FOR BOT TYPING & AUTOMATIC ANSWERS ---
  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    play('click');
    const userText = chatInput;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatHistory(prev => [...prev, { sender: 'user', text: userText, timestamp: now }]);
    setChatInput('');
    setIsTyping(true);

    // Dynamic responses matching ALL requested features: setup guide, troubleshooting, warranty assistant, order assistant, shopping assistant.
    setTimeout(() => {
      setIsTyping(false);
      play('notification');
      let response = '';
      const text = userText.toLowerCase();

      if (text.includes('setup') || text.includes('guide') || text.includes('how to')) {
        response = "🔧 **AI Setup Guide Initiated**: For any Sunset flagship device, power on, calibrate the spatial audio field (under Audio Settings), and bind with the Sunset Admin console using serial key mapping.";
      } else if (text.includes('troubleshoot') || text.includes('fix') || text.includes('issue') || text.includes('error')) {
        response = "⚠️ **AI Troubleshooting Engine**: Detected calibration offset query. Re-calibrate the stereoscopic lens matrix or reset native dual-hinge controllers by holding power + volume up for 12 seconds.";
      } else if (text.includes('warranty') || text.includes('guarantee') || text.includes('replace')) {
        response = "🛡️ **AI Warranty Advisor**: Your flagship hardware features 2-year central escrow protection. You can book an automated drone pickup via the 'My Account & Devices' menu for zero-fee recalibration.";
      } else if (text.includes('order') || text.includes('where is my') || text.includes('track')) {
        response = "📦 **AI Order Logistics Tracker**: Direct satellite telemetry scan is running. Your latest dispatched drone order is in high-speed spatial transit. Unlocking is scheduled upon delivery confirmation.";
      } else if (text.includes('fold') || text.includes('quantum') || text.includes('phone')) {
        response = "📱 **AI Product Spotter**: The Sunset Quantum Fold Pro features LPDDR5X extreme performance. Our executive review summary indicates a 4.9★ ergonomic score with high-density battery praise.";
      } else if (text.includes('budget') || text.includes('planner') || text.includes('cheap')) {
        response = "💰 **AI Budget Recommendation**: Tell me your budget limit in the 'Personal Budget' sub-tab to compute optimal premium hardware bundles with automated discount application!";
      } else {
        response = "🧠 **AI Cognitive Scan**: Scanning Sunset inventory systems... All digital warehouses are fully synced. I highly recommend bundling the AeroGlass HUD with our bone-conduction Pro-Buds 3D for extreme immersive workspace synergy.";
      }

      setChatHistory(prev => [...prev, { sender: 'assistant', text: response, timestamp: now }]);
    }, 1200);
  };

  // --- COMPATIBILITY CHECKER ---
  const runCompatibilityCheck = () => {
    play('checkout');
    const pA = products.find(p => p.id === compatA);
    const pB = products.find(p => p.id === compatB);
    if (!pA || !pB) return;

    if (pA.id === pB.id) {
      setCompatResult("Reflexive calibration confirmed. A device is always perfectly compatible with itself!");
      return;
    }

    // Dynamic fun enterprise descriptions
    if (pA.category.includes('Mobile') && pB.category.includes('Audio')) {
      setCompatResult(`🟢 PERFECT COMPATIBILITY DETECTED! The Spatial Audio Engine on "${pA.name}" supports native high-bandwidth bone-conduction syncing with "${pB.name}". Immersive depth is boosted by 45%.`);
    } else if (pA.category.includes('Wearables') && pB.category.includes('Mobile')) {
      setCompatResult(`🟢 PERFECT COMPATIBILITY DETECTED! The HUD holographic feed on "${pA.name}" can mirror the primary graphics raster of "${pB.name}" with less than 2ms telemetry lag.`);
    } else {
      setCompatResult(`🟡 COMPATIBLE WITH CONVERTER: "${pA.name}" and "${pB.name}" are fully compatible via our Sunset Enterprise local WiFi routing mesh. Unlocks automatic data-flow sync!`);
    }
    
    addSystemLog('System', 'success', `AI Compatibility test run between ${pA.name} and ${pB.name}.`);
    addNotification('AI Compatibility Scan', 'Calibration compatibility matrix calculated successfully.', 'info');
  };

  // --- GIFT RECOMMENDATION ---
  const runGiftRecommendation = () => {
    play('achievement');
    let matched = products[0];
    let reason = '';

    if (giftBudget < 1000) {
      // Find cheaper product
      matched = products.find(p => p.price < 1000) || products[0];
    } else {
      matched = products.find(p => p.price >= 1000) || products[0];
    }

    if (giftRecipient === 'techie') {
      reason = "Features extreme spec processors, carbon nanotubes, and active AI telemetry tracking perfect for developer execution environments.";
    } else if (giftRecipient === 'executive') {
      reason = "Elegant space graphite finish, premium luxury leather travel kit, and deep acoustic comfort designed for executive corporate retreats.";
    } else {
      reason = "Highly resilient outer shells, water resistance, and long-range logistics tracking suitable for active, high-intensity lifestyles.";
    }

    setGiftResult({
      name: matched.name,
      desc: matched.description,
      price: matched.price,
      reason
    });
    
    addNotification('AI Gift Suggestion', `Recommended "${matched.name}" for your recipient.`, 'success');
  };

  // --- SIMULATED VOICE / IMAGE SEARCH ---
  const simulateVoiceSearch = () => {
    play('click');
    setVoiceActive(true);
    addNotification('Voice Rec', 'Listening to acoustic frequency...', 'info');
    setTimeout(() => {
      setVoiceActive(false);
      play('success');
      const randomProd = products[Math.floor(Math.random() * products.length)];
      setSearchedProduct(randomProd);
      addNotification('AI Search Match', `Matched speech: "${randomProd.name}"`, 'success');
    }, 2000);
  };

  const simulateImageSearch = () => {
    play('click');
    addNotification('Visual Scanner', 'Scanning spatial camera image input...', 'info');
    setTimeout(() => {
      play('success');
      const randomProd = products[Math.floor(Math.random() * products.length)];
      setSearchedProduct(randomProd);
      addNotification('AI Image Match', `Matched optical trace: "${randomProd.name}"`, 'success');
    }, 1500);
  };

  // Calculate smart cart suggestion
  const getSmartCartSuggestion = () => {
    if (cart.length === 0) return products[0];
    // Suggest product not already in cart
    const cartIds = cart.map(i => i.product.id);
    const suggestion = products.find(p => !cartIds.includes(p.id)) || products[0];
    return suggestion;
  };

  const currentSuggestion = getSmartCartSuggestion();

  return (
    <>
      {/* Floating launcher trigger */}
      <button
        onClick={() => { play('click'); setIsOpen(!isOpen); }}
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full bg-linear-to-r from-orange-600 via-coral to-hotpink text-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-white/20"
        title="AI Omniscient Assistant"
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} className="animate-pulse" />}
        {/* Unread dot */}
        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
      </button>

      {/* AI Assistant Drawer panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-[100] w-full max-w-md h-160 rounded-3xl border border-stone-200/80 dark:border-stone-800 bg-white/90 dark:bg-neutral-900/95 backdrop-blur-2xl shadow-2xl flex flex-col justify-between overflow-hidden animate-scale-up text-left">
          
          {/* Header */}
          <div className="p-4 bg-linear-to-r from-orange-600/10 via-hotpink/5 to-transparent border-b border-stone-150 dark:border-stone-850 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center shadow-md">
                <Cpu size={16} className="animate-spin-slow" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-stone-900 dark:text-white flex items-center gap-1.5">
                  Sunset AI Omniscient
                  <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 rounded font-mono text-[8px] uppercase tracking-wider animate-pulse">
                    Online
                  </span>
                </h3>
                <span className="text-[10px] text-stone-400 block font-light">Ecosystem Spatial Assistant Engine</span>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-stone-600 p-1 rounded-lg hover:bg-stone-50 dark:hover:bg-stone-850"
            >
              <X size={18} />
            </button>
          </div>

          {/* Sub Tab switcher */}
          <div className="flex border-b border-stone-150 dark:border-stone-850 bg-stone-50 dark:bg-neutral-900/40 p-1">
            <button
              onClick={() => { play('click'); setActiveSubTab('advisor'); }}
              className={`flex-1 py-2 text-center font-bold text-[10px] uppercase rounded-lg transition-all ${
                activeSubTab === 'advisor' ? 'bg-white dark:bg-stone-800 text-orange-500 shadow-xs' : 'text-stone-400'
              }`}
            >
              Interactive Chat
            </button>
            <button
              onClick={() => { play('click'); setActiveSubTab('finder'); }}
              className={`flex-1 py-2 text-center font-bold text-[10px] uppercase rounded-lg transition-all ${
                activeSubTab === 'finder' ? 'bg-white dark:bg-stone-800 text-orange-500 shadow-xs' : 'text-stone-400'
              }`}
            >
              Compatibility
            </button>
            <button
              onClick={() => { play('click'); setActiveSubTab('smart_cart'); }}
              className={`flex-1 py-2 text-center font-bold text-[10px] uppercase rounded-lg transition-all ${
                activeSubTab === 'smart_cart' ? 'bg-white dark:bg-stone-800 text-orange-500 shadow-xs' : 'text-stone-400'
              }`}
            >
              Budget & Cart
            </button>
            <button
              onClick={() => { play('click'); setActiveSubTab('image_voice'); }}
              className={`flex-1 py-2 text-center font-bold text-[10px] uppercase rounded-lg transition-all ${
                activeSubTab === 'image_voice' ? 'bg-white dark:bg-stone-800 text-orange-500 shadow-xs' : 'text-stone-400'
              }`}
            >
              Visual/Voice Search
            </button>
          </div>

          {/* Main content drawer area */}
          <div className="flex-1 p-4 overflow-y-auto custom-scrollbar text-xs space-y-4">
            
            {/* SUB-TAB 1: ADVISOR CHAT */}
            {activeSubTab === 'advisor' && (
              <div className="flex flex-col h-full justify-between gap-4">
                {/* Scrolling area */}
                <div className="flex-1 space-y-3 min-h-[280px]">
                  {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
                      <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center font-bold text-[9px] ${
                        msg.sender === 'user' ? 'bg-stone-100 dark:bg-stone-800 text-stone-500' : 'bg-orange-500 text-white'
                      }`}>
                        {msg.sender === 'user' ? 'U' : 'AI'}
                      </div>
                      <div className="space-y-1 text-left">
                        <div className={`p-2.5 rounded-2xl leading-normal ${
                          msg.sender === 'user' 
                            ? 'bg-stone-100 dark:bg-stone-800 text-stone-850 dark:text-stone-200 rounded-tr-none' 
                            : 'bg-orange-600/10 text-stone-800 dark:text-stone-100 border border-orange-500/10 rounded-tl-none font-light'
                        }`}>
                          {msg.text}
                        </div>
                        <span className="text-[8px] font-mono text-stone-400 block">{msg.timestamp}</span>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-2 items-center text-stone-400 italic font-mono text-[10px]">
                      <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                      Acoustic neural network processing...
                    </div>
                  )}
                </div>

                {/* Form input */}
                <form onSubmit={handleChatSubmit} className="flex gap-2 border-t border-stone-150 dark:border-stone-850 pt-3">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about setups, repairs, warranties..."
                    className="flex-1 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500"
                  />
                  <button 
                    type="submit"
                    className="p-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl transition-colors cursor-pointer"
                  >
                    <ArrowRight size={14} />
                  </button>
                </form>
              </div>
            )}

            {/* SUB-TAB 2: COMPATIBILITY & GIFTS */}
            {activeSubTab === 'finder' && (
              <div className="space-y-5 text-left">
                {/* Compatibility tool */}
                <div className="p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800 bg-stone-50/50 dark:bg-neutral-900/40 space-y-3">
                  <h4 className="font-display font-bold text-[11px] uppercase text-orange-500 flex items-center gap-1">
                    <Sliders size={12} />
                    AI Compatibility & Bundle Checker
                  </h4>
                  <p className="text-[10px] text-stone-400 font-light">Check if Sunset flagships can mirror or sync high-fidelity audio streams natively.</p>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] font-mono text-stone-400 block mb-0.5">Device Alpha</span>
                      <select
                        value={compatA}
                        onChange={(e) => setCompatA(e.target.value)}
                        className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-2.5 rounded-xl w-full text-xs text-stone-800 dark:text-stone-200"
                      >
                        {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </div>

                    <div>
                      <span className="text-[9px] font-mono text-stone-400 block mb-0.5">Device Beta</span>
                      <select
                        value={compatB}
                        onChange={(e) => setCompatB(e.target.value)}
                        className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-2.5 rounded-xl w-full text-xs text-stone-800 dark:text-stone-200"
                      >
                        {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={runCompatibilityCheck}
                    className="w-full py-2 bg-stone-900 hover:bg-stone-800 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl text-[10px] uppercase cursor-pointer"
                  >
                    Calculate Sync Compatibility
                  </button>

                  {compatResult && (
                    <div className="p-3 bg-white dark:bg-stone-950 border border-orange-500/20 text-stone-800 dark:text-stone-200 rounded-xl leading-relaxed text-[10px] font-mono">
                      {compatResult}
                    </div>
                  )}
                </div>

                {/* Gift Planner */}
                <div className="p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800 bg-stone-50/50 dark:bg-neutral-900/40 space-y-3">
                  <h4 className="font-display font-bold text-[11px] uppercase text-orange-500 flex items-center gap-1">
                    <Gift size={12} />
                    AI Executive Gift Suggestion
                  </h4>
                  <p className="text-[10px] text-stone-400 font-light">Gift planning matrix based on recipient profile and target pricing.</p>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] font-mono text-stone-400 block mb-0.5">Recipient Profile</span>
                      <select
                        value={giftRecipient}
                        onChange={(e) => setGiftRecipient(e.target.value)}
                        className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-2 rounded-xl w-full text-xs text-stone-800 dark:text-stone-200"
                      >
                        <option value="techie">Developer / Tech Enthusiast</option>
                        <option value="executive">Corporate Executive / VIP</option>
                        <option value="active">High-Intensity Explorer</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[9px] font-mono text-stone-400 block mb-0.5">Budget Limit</span>
                      <input
                        type="number"
                        value={giftBudget}
                        onChange={(e) => setGiftBudget(Number(e.target.value))}
                        className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-2 rounded-xl w-full text-xs text-stone-800 dark:text-stone-200"
                      />
                    </div>
                  </div>

                  <button
                    onClick={runGiftRecommendation}
                    className="w-full py-2 bg-stone-900 hover:bg-stone-800 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl text-[10px] uppercase cursor-pointer"
                  >
                    Match Ideal Product Gift
                  </button>

                  {giftResult && (
                    <div className="p-3 bg-white dark:bg-stone-950 border border-orange-500/20 text-stone-800 dark:text-stone-200 rounded-xl leading-relaxed text-[10px] space-y-1.5">
                      <div className="flex justify-between font-bold text-[11px]">
                        <span>🎁 Recommended: {giftResult.name}</span>
                        <span className="text-orange-500 font-mono">${giftResult.price}</span>
                      </div>
                      <p className="text-[10px] text-stone-500 dark:text-stone-400">{giftResult.desc}</p>
                      <p className="text-[9px] font-mono text-emerald-500">Reason: {giftResult.reason}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SUB-TAB 3: BUDGET PLANNER & SMART CART */}
            {activeSubTab === 'smart_cart' && (
              <div className="space-y-4 text-left">
                {/* Budget Limit calculator */}
                <div className="p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800 bg-stone-50/50 dark:bg-neutral-900/40 space-y-3">
                  <h4 className="font-display font-bold text-[11px] uppercase text-orange-500 flex items-center gap-1">
                    <Coins size={12} />
                    Personal Budget Optimizer
                  </h4>
                  <p className="text-[10px] text-stone-400 font-light">Define your target deployment threshold to organize shopping allocations.</p>

                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="number"
                        value={budgetLimit}
                        onChange={(e) => setBudgetLimit(Number(e.target.value))}
                        className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                      />
                      <span className="absolute right-3 top-2 text-[10px] text-stone-400 font-mono font-bold">USD</span>
                    </div>
                  </div>

                  {/* Allocation summary */}
                  <div className="space-y-1.5 pt-1 text-[10px] font-mono">
                    <div className="flex justify-between">
                      <span>Max Target Threshold:</span>
                      <span className="text-stone-800 dark:text-white font-bold">${budgetLimit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Current Cart Valuation:</span>
                      <span className="text-orange-500 font-bold">
                        ${cart.reduce((sum, item) => sum + (item.product.price * (1 - item.product.discount/100) * item.quantity), 0)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-stone-150 dark:border-stone-850 pt-1">
                      <span>Remaining Headroom:</span>
                      <span className={`font-black ${
                        budgetLimit - cart.reduce((sum, item) => sum + (item.product.price * (1 - item.product.discount/100) * item.quantity), 0) < 0 
                          ? 'text-rose-500' : 'text-emerald-500'
                      }`}>
                        ${budgetLimit - cart.reduce((sum, item) => sum + (item.product.price * (1 - item.product.discount/100) * item.quantity), 0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Frequently Bought Together & Bundle Suggestions */}
                <div className="p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800 bg-stone-50/50 dark:bg-neutral-900/40 space-y-3">
                  <h4 className="font-display font-bold text-[11px] uppercase text-orange-500 flex items-center gap-1">
                    <Sparkles size={12} />
                    AI Frequently Bought Together
                  </h4>
                  <p className="text-[10px] text-stone-400 font-light">Frequently bundled with Sunset items. Adds ultimate calibration power.</p>

                  <div className="p-3 bg-white dark:bg-stone-950 border border-stone-200/40 dark:border-stone-800 rounded-xl flex gap-3 items-center">
                    <img src={currentSuggestion.image} className="w-12 h-10 rounded object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[8px] font-mono text-stone-400 uppercase">{currentSuggestion.category}</span>
                      <h5 className="font-bold text-[10px] text-stone-800 dark:text-stone-200 truncate">{currentSuggestion.name}</h5>
                      <span className="text-[9px] font-mono text-orange-500 font-bold">${currentSuggestion.price}</span>
                    </div>
                    <button
                      onClick={() => { play('checkout'); addToCart(currentSuggestion); triggerCelebration('coupon_applied', 'Smart Cart Add', 'Added recommendation to cart!'); }}
                      className="px-2 py-1.5 bg-orange-600 hover:bg-orange-500 text-white rounded text-[8px] uppercase tracking-wider font-bold cursor-pointer"
                    >
                      Add Bundle
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-TAB 4: VOICE / IMAGE SEARCH */}
            {activeSubTab === 'image_voice' && (
              <div className="space-y-4 text-left">
                <div className="p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800 bg-stone-50/50 dark:bg-neutral-900/40 space-y-4 text-center">
                  <h4 className="font-display font-bold text-[11px] uppercase text-orange-500 text-left flex items-center gap-1">
                    <Compass size={12} />
                    Acoustic Speech & Image Matrix Search
                  </h4>
                  <p className="text-[10px] text-stone-400 font-light text-left">Speak directly into your local telemetry hub or capture device outlines to execute queries.</p>

                  <div className="flex justify-center gap-4 py-4">
                    {/* Voice button */}
                    <button
                      onClick={simulateVoiceSearch}
                      className={`w-14 h-14 rounded-full flex flex-col items-center justify-center border text-stone-600 hover:text-orange-500 hover:border-orange-500 hover:bg-white dark:hover:bg-stone-900 cursor-pointer transition-all ${
                        voiceActive ? 'animate-pulse bg-orange-500/10 border-orange-500 text-orange-500' : 'border-stone-200 dark:border-stone-800'
                      }`}
                    >
                      <Mic size={18} />
                      <span className="text-[7px] font-mono uppercase tracking-widest pt-1">Voice</span>
                    </button>

                    {/* Image button */}
                    <button
                      onClick={simulateImageSearch}
                      className="w-14 h-14 rounded-full flex flex-col items-center justify-center border border-stone-200 dark:border-stone-800 text-stone-600 hover:text-orange-500 hover:border-orange-500 hover:bg-white dark:hover:bg-stone-900 cursor-pointer transition-all"
                    >
                      <ImageIcon size={18} />
                      <span className="text-[7px] font-mono uppercase tracking-widest pt-1">Camera</span>
                    </button>
                  </div>

                  {voiceActive && (
                    <div className="text-[9px] font-mono text-orange-500 animate-pulse">
                      Acoustic stream active: "Search Sunset folding devices..."
                    </div>
                  )}

                  {searchedProduct && (
                    <div className="p-3 bg-white dark:bg-stone-950 border border-emerald-500/20 text-stone-800 dark:text-stone-200 rounded-xl text-left space-y-2">
                      <div className="flex gap-2 items-center">
                        <img src={searchedProduct.image} className="w-12 h-10 object-cover rounded shrink-0" />
                        <div>
                          <span className="text-[8px] font-mono text-emerald-500">🟢 IDEAL TRACE CONFIRMED</span>
                          <h5 className="font-bold text-[10px] text-stone-850 dark:text-white leading-tight">{searchedProduct.name}</h5>
                          <span className="font-mono text-[9px] text-orange-500 font-bold">${searchedProduct.price}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => { play('click'); setSelectedProductId(searchedProduct.id); navigateTo('store_product'); }}
                        className="w-full py-1.5 border border-stone-200 hover:border-orange-500 text-center rounded text-[9px] font-bold uppercase transition-colors cursor-pointer"
                      >
                        Inspect Device Specs
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-3 border-t border-stone-150 dark:border-stone-850 bg-stone-50 dark:bg-neutral-900/60 flex items-center justify-between text-[8px] font-mono text-stone-400">
            <span>SECURE AI SESSION DISPATCHED</span>
            <span>TOKEN CALIBRATION: OK</span>
          </div>

        </div>
      )}
    </>
  );
}
