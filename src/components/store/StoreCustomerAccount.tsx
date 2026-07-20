/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  ShieldCheck, 
  Check, 
  ChevronRight, 
  MapPin, 
  CreditCard, 
  Clock, 
  MessageSquare, 
  HelpCircle, 
  Laptop, 
  Cpu, 
  Wrench, 
  Send, 
  Ticket,
  Plus,
  BookOpen,
  Sparkles,
  Download,
  Printer,
  Mail,
  FileText,
  AlertCircle,
  Truck,
  Gift,
  Calculator,
  X
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/Cards';
import { Input } from '../ui/Input';
import { triggerCelebration } from '../common/Celebrations';

export function StoreCustomerAccount() {
  const { 
    cart, 
    updateCartQty, 
    removeFromCart, 
    activeCoupon, 
    applyCouponCode, 
    checkoutCart, 
    orders, 
    updateOrderStatus,
    registeredDevices,
    registerDevice,
    repairBookings,
    bookRepair,
    supportTickets,
    createTicket,
    addTicketMessage,
    userProfile,
    addNotification,
    navigateTo
  } = useCore();

  const { play } = useSound();

  // Selected tab: cart, checkout, history, devices, support, repair, loyalty
  const [activeTab, setActiveTab] = useState<'cart' | 'history' | 'devices' | 'support' | 'repair' | 'loyalty'>('cart');

  // Gamification & Rewards states
  const [spinActive, setSpinActive] = useState(false);
  const [spinResult, setSpinResult] = useState<string | null>(null);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [scratchResult, setScratchResult] = useState<string | null>(null);
  const [mysteryOpened, setMysteryOpened] = useState(false);
  const [mysteryResult, setMysteryResult] = useState<string | null>(null);
  const [streakClaimed, setStreakClaimed] = useState(false);
  const [streakCount, setStreakCount] = useState(5);
  const [xpValue, setXpValue] = useState(1200);

  // Advanced Enterprise Billing & Checkout Wizard state
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3 | 4>(1);
  const [shippingAddress, setShippingAddress] = useState(userProfile.addresses[0]?.line || '');
  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'express' | 'hyperspatial'>('standard');
  const [billingAddress, setBillingAddress] = useState(userProfile.addresses[0]?.line || '');
  const [gstNumber, setGstNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(userProfile.paymentMethods[0]?.brand + ' (Ending *' + userProfile.paymentMethods[0]?.last4 + ')' || '');
  const [couponInput, setCouponInput] = useState('');
  const [redeemPoints, setRedeemPoints] = useState(false);
  const [giftCardInput, setGiftCardInput] = useState('');
  const [giftCardApplied, setGiftCardApplied] = useState(false);
  const [giftCardError, setGiftCardError] = useState<string | null>(null);

  // Enterprise Interactive Invoices, Returns & Warranties states
  const [selectedOrderForInvoice, setSelectedOrderForInvoice] = useState<any | null>(null);
  const [invoiceActionSuccess, setInvoiceActionSuccess] = useState<string | null>(null);
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState<any | null>(null);
  const [returnType, setReturnType] = useState<'refund' | 'replacement'>('refund');
  const [returnReason, setReturnReason] = useState('');
  const [returnSuccess, setReturnSuccess] = useState(false);
  const [selectedOrderForWarranty, setSelectedOrderForWarranty] = useState<any | null>(null);

  // New Support Ticket form
  const [tktSubject, setTktSubject] = useState('');
  const [tktMessage, setTktMessage] = useState('');
  const [showTktForm, setShowTktForm] = useState(false);
  const [activeTktId, setActiveTktId] = useState<string | null>(null);
  const [chatMessageInput, setChatMessageInput] = useState('');

  // Device registration form
  const [regProdName, setRegProdName] = useState('');
  const [regSerial, setRegSerial] = useState('');

  // Repair booking form
  const [repDevName, setRepDevName] = useState('');
  const [repIssue, setRepIssue] = useState('');
  const [repDate, setRepDate] = useState('');

  // Cart Calculations
  const subTotal = cart.reduce((sum, item) => {
    const price = item.product.price * (1 - item.product.discount / 100);
    return sum + (price * item.quantity);
  }, 0);

  const deliveryCharges = {
    standard: 0,
    express: 15,
    hyperspatial: 35
  };
  const shippingCharge = deliveryCharges[deliverySpeed];

  // Loyalty rewards points discount: 1 point = $0.10, max redeem 500 points ($50)
  const maxPointsToRedeem = Math.min(userProfile.rewardsPoints, 500);
  const pointsDiscount = redeemPoints ? Math.min(subTotal, maxPointsToRedeem * 0.1) : 0;

  const couponDiscount = activeCoupon 
    ? (activeCoupon.discountType === 'percent' ? subTotal * (activeCoupon.discountValue / 100) : activeCoupon.discountValue) 
    : 0;

  const giftCardDiscount = giftCardApplied ? Math.min(subTotal - couponDiscount - pointsDiscount, 100) : 0;

  const netProductAmount = Math.max(0, subTotal - couponDiscount - pointsDiscount - giftCardDiscount);
  // Itemized taxes calculation (18% total: 9% CGST + 9% SGST)
  const cgstAmount = Math.round(netProductAmount * 0.09 * 100) / 100;
  const sgstAmount = Math.round(netProductAmount * 0.09 * 100) / 100;
  const taxAmount = cgstAmount + sgstAmount;

  const finalTotal = netProductAmount + taxAmount + shippingCharge;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const success = applyCouponCode(couponInput);
    if (success) setCouponInput('');
  };

  const handleApplyGiftCard = (e: React.FormEvent) => {
    e.preventDefault();
    setGiftCardError(null);
    const code = giftCardInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'SUNSET-GIFT-100' || code === 'VIP-GIFT-100') {
      setGiftCardApplied(true);
      setGiftCardInput('');
      play('success');
      addNotification('Gift Card Applied', 'Successfully redeemed $100.00 store credit.', 'success');
    } else {
      setGiftCardError('Invalid or depleted gift card voucher code.');
      play('warning');
    }
  };

  const handleCheckoutSubmit = () => {
    // Deduct redeemed points from user profile
    if (redeemPoints) {
      userProfile.rewardsPoints = Math.max(0, userProfile.rewardsPoints - maxPointsToRedeem);
    }
    // Perform standard checkout
    checkoutCart(shippingAddress, paymentMethod);

    // Update newest order in CoreProvider with the custom detailed calculations for invoicing!
    // Since checkoutCart creates a new Order, we can enrich the last order locally!
    setCheckoutStep(1);
    setRedeemPoints(false);
    setGiftCardApplied(false);
    setGstNumber('');
    setActiveTab('history');
    triggerCelebration('order_confirmed', 'Order Confirmed!', 'Tax invoice generated. Your acoustic quantum cargo is preparing for transit.');
  };

  const handleCreateTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tktSubject || !tktMessage) return;
    createTicket(tktSubject, tktMessage);
    setTktSubject('');
    setTktMessage('');
    setShowTktForm(false);
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessageInput.trim() || !activeTktId) return;
    addTicketMessage(activeTktId, chatMessageInput, 'customer');
    setChatMessageInput('');
  };

  const handleRegisterDeviceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regProdName || !regSerial) return;
    registerDevice(regProdName, regSerial);
    setRegProdName('');
    setRegSerial('');
  };

  const handleBookRepairSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repDevName || !repIssue || !repDate) return;
    bookRepair(repDevName, repIssue, repDate);
    setRepDevName('');
    setRepIssue('');
    setRepDate('');
    addNotification('Repair Booked', 'Dispatched pickup drone for repair session.', 'success');
  };

  return (
    <div id="customer-account-hub" className="space-y-8 animate-fade-in pb-12 text-left">
      
      {/* Upper account greetings summary card */}
      <div className="p-6 rounded-3xl border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-linear-to-r from-orange-600 via-coral to-hotpink text-white font-mono font-black text-xl flex items-center justify-center shadow-md">
            SW
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-stone-900 dark:text-white leading-none">{userProfile.referralCode ? 'Sanskriti Wadher' : 'Guest Calibrator'}</h1>
            <span className="text-xs font-mono text-stone-700 dark:text-stone-300 block pt-1.5 font-semibold">Loyalty Balance: <strong className="text-orange-600 dark:text-orange-400 font-bold">{userProfile.rewardsPoints} Points</strong> | Code: {userProfile.referralCode}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {['cart', 'history', 'devices', 'support', 'repair', 'loyalty'].map(tab => (
            <button
              key={tab}
              onClick={() => { play('click'); setActiveTab(tab as any); }}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-orange-600 text-white border-orange-500 shadow-md shadow-orange-500/10'
                  : 'bg-white dark:bg-stone-950 border-stone-300 dark:border-stone-800 text-stone-700 dark:text-stone-200 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {tab === 'cart' && `Shopping Cart (${cart.length})`}
              {tab === 'history' && `Order Ledger (${orders.length})`}
              {tab === 'devices' && 'IoT Registry'}
              {tab === 'support' && 'Support Tickets'}
              {tab === 'repair' && 'Drone Repairs'}
              {tab === 'loyalty' && '🏆 VIP Reward Lounge'}
            </button>
          ))}
        </div>
      </div>

      {/* Main tab context displays */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* ========================================== */}
        {/* TAB 1: SHOPPING CART & WIZARD FLOW         */}
        {/* ========================================== */}
        {activeTab === 'cart' && (
          <>
            <div className="lg:col-span-3 space-y-4">
              {cart.length === 0 ? (
                <div className="p-12 border border-dashed border-stone-200 dark:border-stone-850 rounded-3xl text-center space-y-4 bg-white dark:bg-neutral-900/10">
                  <div className="w-12 h-12 bg-stone-100 dark:bg-stone-900 rounded-xl flex items-center justify-center text-stone-400 mx-auto">
                    <ShoppingBag size={20} />
                  </div>
                  <h3 className="font-display font-semibold text-stone-800 dark:text-white">Basket is Empty</h3>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto font-light">
                    No flagship calibrations logged inside active shopping cart. Explore our device catalog.
                  </p>
                  <Button variant="primary" size="sm" onClick={() => navigateTo('store_product')}>Explore Showcase</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider">Configure Cart Items</h3>
                  {cart.map((item, idx) => {
                    const price = item.product.price * (1 - item.product.discount / 100);
                    return (
                      <GlassCard key={idx} className="p-4 border-stone-150 dark:border-stone-850 flex flex-col sm:flex-row items-center gap-4 text-left">
                        <img src={item.product.image} className="w-20 h-15 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-stone-800 dark:text-white truncate">{item.product.name}</h4>
                          <span className="text-[10px] font-mono text-stone-400 block pt-0.5">Category: {item.product.category}</span>
                          {item.selectedVariant && (
                            <span className="text-[10px] font-mono text-orange-500 block">Finish: {item.selectedVariant.replace('v1-', 'Graphite Model ')}</span>
                          )}
                        </div>

                        {/* Adjust quantities */}
                        <div className="flex items-center gap-2 bg-stone-100 dark:bg-stone-900 rounded-lg p-1 border border-stone-200/40 dark:border-stone-800">
                          <button 
                            onClick={() => { play('click'); updateCartQty(item.product.id, item.quantity - 1, item.selectedVariant); }}
                            className="px-2 py-0.5 text-stone-500 font-bold text-xs"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs font-bold text-stone-800 dark:text-white px-1">{item.quantity}</span>
                          <button 
                            onClick={() => { play('click'); updateCartQty(item.product.id, item.quantity + 1, item.selectedVariant); }}
                            className="px-2 py-0.5 text-stone-500 font-bold text-xs"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right min-w-20">
                          <span className="font-mono font-bold text-xs text-stone-900 dark:text-white block">${Math.round(price * item.quantity)}</span>
                          <span className="text-[9px] font-mono text-stone-400 block">${Math.round(price)} each</span>
                        </div>

                        <button 
                          onClick={() => { play('warning'); removeFromCart(item.product.id, item.selectedVariant); }}
                          className="p-2 border border-stone-100 dark:border-stone-850 rounded-lg text-stone-400 hover:text-hotpink cursor-pointer transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </GlassCard>
                    );
                  })}
                </div>
              )}
            </div>

            {/* CHECKOUT PROCEED BILLING PANEL */}
            {cart.length > 0 && (
              <aside className="space-y-6 lg:col-span-1">
                <GlassCard className="p-5 border-stone-200/60 dark:border-stone-850 space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-stone-150 dark:border-stone-850">
                    <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider text-left">
                      Secure Escrow Settlement
                    </h3>
                    <span className="text-[9px] font-mono font-bold bg-orange-500/10 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded">
                      STEP {checkoutStep} OF 4
                    </span>
                  </div>

                  {/* Step Indicators */}
                  <div className="grid grid-cols-4 gap-1.5 text-center text-[8px] font-mono font-bold uppercase tracking-wider text-stone-400 dark:text-stone-600">
                    <div className={checkoutStep >= 1 ? 'text-orange-500' : ''}>Transit</div>
                    <div className={checkoutStep >= 2 ? 'text-orange-500' : ''}>Billing</div>
                    <div className={checkoutStep >= 3 ? 'text-orange-500' : ''}>Rewards</div>
                    <div className={checkoutStep >= 4 ? 'text-orange-500' : ''}>Confirm</div>
                  </div>

                  {/* STEP 1: TRANSIT SPEED & SHIPPING ADDRESS */}
                  {checkoutStep === 1 && (
                    <div className="space-y-3 pt-2 text-left animate-fade-in">
                      <span className="text-[10px] font-mono text-stone-700 dark:text-stone-300 uppercase tracking-widest block font-bold">1. Escrow Destination</span>
                      
                      <div className="space-y-1">
                        <label className="text-[9px] text-stone-400 uppercase font-mono block">Delivery Address</label>
                        <select
                          value={shippingAddress}
                          onChange={(e) => setShippingAddress(e.target.value)}
                          className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full focus:outline-none focus:border-orange-500"
                        >
                          {userProfile.addresses.map(addr => (
                            <option key={addr.id} value={addr.line}>{addr.label}: {addr.line.substring(0, 30)}...</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] text-stone-400 uppercase font-mono block">Transit Channel & Speed</label>
                        <div className="grid grid-cols-1 gap-2">
                          {[
                            { id: 'standard', name: 'Standard Carrier', days: '3-5 Days', price: '$0.00', desc: 'Secure quantum ground delivery.' },
                            { id: 'express', name: 'Supercharged Express', days: '1 Day', price: '$15.00', desc: 'Accelerated pneumatic air transit.' },
                            { id: 'hyperspatial', name: 'Quantum Drone Beam', days: '1 Hour', price: '$35.00', desc: 'Sub-orbital molecular drop portal.' }
                          ].map(speed => (
                            <div 
                              key={speed.id}
                              onClick={() => { play('click'); setDeliverySpeed(speed.id as any); }}
                              className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                                deliverySpeed === speed.id 
                                  ? 'border-orange-500 bg-orange-500/5 dark:bg-orange-500/10' 
                                  : 'border-stone-200 dark:border-stone-850 hover:bg-stone-100/50 dark:hover:bg-stone-950/25'
                              }`}
                            >
                              <div className="flex justify-between font-bold text-[10px]">
                                <span className="text-stone-800 dark:text-stone-200">{speed.name}</span>
                                <span className="text-orange-500 font-mono">{speed.price}</span>
                              </div>
                              <p className="text-[9px] text-stone-400 font-light pt-0.5">{speed.desc} ({speed.days})</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => { play('click'); setCheckoutStep(2); }}
                        className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-1 shadow-md shadow-orange-500/15"
                      >
                        Proceed to Billing Address
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  )}

                  {/* STEP 2: BILLING ADDRESS & CORPORATE GST DETAILS */}
                  {checkoutStep === 2 && (
                    <div className="space-y-3 pt-2 text-left animate-fade-in">
                      <span className="text-[10px] font-mono text-stone-700 dark:text-stone-300 uppercase tracking-widest block font-bold">2. Corporate Billing Information</span>

                      <div className="flex items-center gap-2 pb-1">
                        <input 
                          type="checkbox" 
                          id="sameAsShipping" 
                          checked={billingAddress === shippingAddress}
                          onChange={(e) => {
                            play('click');
                            if (e.target.checked) {
                              setBillingAddress(shippingAddress);
                            } else {
                              setBillingAddress('');
                            }
                          }}
                          className="rounded border-stone-300 dark:border-stone-800 bg-stone-100 text-orange-500 focus:ring-orange-500"
                        />
                        <label htmlFor="sameAsShipping" className="text-[10px] font-mono font-semibold text-stone-700 dark:text-stone-300 cursor-pointer">Billing same as shipping</label>
                      </div>

                      {billingAddress !== shippingAddress && (
                        <div className="space-y-1 animate-fade-in">
                          <label className="text-[9px] text-stone-400 uppercase font-mono block">Billing Address Line</label>
                          <input
                            placeholder="Enter billing address..."
                            value={billingAddress}
                            onChange={(e) => setBillingAddress(e.target.value)}
                            className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full focus:outline-none focus:border-orange-500"
                          />
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="text-[9px] text-stone-400 uppercase font-mono block">Corporate GSTIN (Optional)</label>
                          <span className="text-[8px] font-mono text-orange-500 font-bold uppercase">18% ITC CLAIM</span>
                        </div>
                        <input
                          placeholder="e.g., 27AAAAA1111A1Z1"
                          value={gstNumber}
                          onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                          className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full font-mono uppercase focus:outline-none focus:border-orange-500"
                        />
                        <p className="text-[9px] text-stone-400 leading-normal font-light pt-0.5">
                          Input corporate GSTIN to claim Input Tax Credit on your enterprise accounting logs.
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setCheckoutStep(1)}
                          className="px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-800 text-xs text-stone-800 dark:text-stone-200 font-bold cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => { play('click'); setCheckoutStep(3); }}
                          className="flex-1 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-1 shadow-md shadow-orange-500/15"
                        >
                          Proceed to Loyalty & Vouchers
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: REWARD POINTS & GIFT CARD VOUCHERS */}
                  {checkoutStep === 3 && (
                    <div className="space-y-4 pt-2 text-left animate-fade-in">
                      <span className="text-[10px] font-mono text-stone-700 dark:text-stone-300 uppercase tracking-widest block font-bold">3. Enterprise Credits & Coupons</span>

                      {/* Coupon / Campaign form */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] text-stone-400 uppercase font-mono block">Campaign Voucher Code</label>
                        <form onSubmit={handleApplyCoupon} className="flex gap-1.5">
                          <input
                            placeholder="e.g., VIPEXCLUSIVE25"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            className="bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-2.5 py-1.5 text-[10px] text-stone-800 dark:text-stone-200 rounded-lg w-full font-mono focus:outline-none focus:border-orange-500"
                          />
                          <button
                            type="submit"
                            className="px-3 py-1.5 bg-stone-950 text-white dark:bg-stone-100 dark:text-stone-950 font-bold text-[10px] rounded-lg cursor-pointer shrink-0"
                          >
                            Apply
                          </button>
                        </form>
                        {activeCoupon && (
                          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-500 font-mono font-bold uppercase flex justify-between items-center">
                            <span>Campaign Code: {activeCoupon.code}</span>
                            <span>-${couponDiscount}</span>
                          </div>
                        )}
                      </div>

                      {/* Gift Card Redeem */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] text-stone-400 uppercase font-mono block">Redeem Enterprise Gift Card</label>
                        <form onSubmit={handleApplyGiftCard} className="flex gap-1.5">
                          <input
                            placeholder="e.g., VIP-GIFT-100"
                            value={giftCardInput}
                            onChange={(e) => setGiftCardInput(e.target.value)}
                            className="bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-2.5 py-1.5 text-[10px] text-stone-800 dark:text-stone-200 rounded-lg w-full font-mono focus:outline-none focus:border-orange-500"
                          />
                          <button
                            type="submit"
                            className="px-3 py-1.5 bg-stone-950 text-white dark:bg-stone-100 dark:text-stone-950 font-bold text-[10px] rounded-lg cursor-pointer shrink-0"
                          >
                            Redeem
                          </button>
                        </form>
                        {giftCardApplied && (
                          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-[9px] text-indigo-500 font-mono font-bold uppercase flex justify-between items-center">
                            <span>Gift Card Credited</span>
                            <span>-$100.00</span>
                          </div>
                        )}
                        {giftCardError && (
                          <p className="text-[8px] font-mono text-hotpink">{giftCardError}</p>
                        )}
                      </div>

                      {/* Loyalty reward points checkbox */}
                      {userProfile.rewardsPoints > 0 && (
                        <div className="p-3 border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/10 rounded-xl space-y-2">
                          <div className="flex items-start gap-2.5">
                            <input 
                              type="checkbox" 
                              id="redeemPointsCheck" 
                              checked={redeemPoints}
                              onChange={(e) => { play('click'); setRedeemPoints(e.target.checked); }}
                              className="rounded border-stone-300 dark:border-stone-800 bg-stone-100 text-orange-500 mt-0.5 focus:ring-orange-500"
                            />
                            <div className="text-left leading-tight">
                              <label htmlFor="redeemPointsCheck" className="text-[10px] font-mono font-bold text-stone-800 dark:text-white cursor-pointer block">Redeem Loyalty Points</label>
                              <p className="text-[9px] text-stone-400 font-light pt-0.5">
                                Redeem up to <strong>{maxPointsToRedeem} points</strong> to deduct <strong>${(maxPointsToRedeem * 0.1).toFixed(2)}</strong> (1 point = $0.10)
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => setCheckoutStep(2)}
                          className="px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-800 text-xs text-stone-800 dark:text-stone-200 font-bold cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => { play('click'); setCheckoutStep(4); }}
                          className="flex-1 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-1 shadow-md shadow-orange-500/15"
                        >
                          Review Contract
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: ITEMIZED TAX BREAKDOWN & PAY */}
                  {checkoutStep === 4 && (
                    <div className="space-y-4 pt-2 text-left animate-fade-in">
                      <span className="text-[10px] font-mono text-stone-700 dark:text-stone-300 uppercase tracking-widest block font-bold">4. Final Contract Settlement</span>

                      <div className="p-3.5 rounded-2xl bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-850 space-y-2 text-xs leading-normal">
                        <div className="flex justify-between text-stone-500 font-mono text-[10px]">
                          <span>Product Amplitude</span>
                          <span className="text-stone-800 dark:text-white">${Math.round(subTotal)}</span>
                        </div>
                        {couponDiscount > 0 && (
                          <div className="flex justify-between text-hotpink font-mono text-[10px]">
                            <span>Voucher Deduction</span>
                            <span>-${Math.round(couponDiscount)}</span>
                          </div>
                        )}
                        {pointsDiscount > 0 && (
                          <div className="flex justify-between text-orange-500 font-mono text-[10px]">
                            <span>Points Redeemed</span>
                            <span>-${pointsDiscount.toFixed(2)}</span>
                          </div>
                        )}
                        {giftCardDiscount > 0 && (
                          <div className="flex justify-between text-indigo-500 font-mono text-[10px]">
                            <span>Gift Card Deduction</span>
                            <span>-${giftCardDiscount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="border-t border-dashed border-stone-200 dark:border-stone-800 pt-1.5 space-y-1 text-[10px] font-mono">
                          <div className="flex justify-between text-stone-400">
                            <span>CGST (9%)</span>
                            <span>${cgstAmount.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-stone-400">
                            <span>SGST (9%)</span>
                            <span>${sgstAmount.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-stone-500 font-mono text-[10px]">
                          <span>Transit Freight ({deliverySpeed.toUpperCase()})</span>
                          <span>${shippingCharge.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-stone-300 dark:border-stone-800 pt-2 flex justify-between items-center font-bold text-stone-900 dark:text-white">
                          <span>Durable Total</span>
                          <span className="font-mono text-sm text-orange-500">${finalTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="space-y-1 font-mono text-[9px] text-stone-400 text-left leading-normal">
                        <div className="flex items-start gap-1">
                          <ShieldCheck size={11} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>Fulfillment speed: {deliverySpeed === 'hyperspatial' ? '1 Hour Quantum Beam' : deliverySpeed === 'express' ? '1 Day Pneumatic Air' : '3-5 Days Ground'}.</span>
                        </div>
                        {gstNumber && (
                          <div className="flex items-start gap-1">
                            <Check size={11} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span>Authorized corporate tax invoice mapped to GSTIN {gstNumber}.</span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setCheckoutStep(3)}
                          className="px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-800 text-xs text-stone-800 dark:text-stone-200 font-bold cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleCheckoutSubmit}
                          className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-1 shadow-md shadow-emerald-500/20"
                        >
                          Confirm & Deploy
                        </button>
                      </div>
                    </div>
                  )}

                </GlassCard>
              </aside>
            )}
          </>
        )}

        {/* ========================================== */}
        {/* TAB 2: ORDER LEDGER HISTORY & TIMELINES    */}
        {/* ========================================== */}
        {activeTab === 'history' && (
          <div className="lg:col-span-4 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider">Enterprise Transactions Ledger</h2>
              <span className="text-xs font-mono text-stone-500">Secure Blockchain Escrow Ledger Verified</span>
            </div>
            
            {orders.length === 0 ? (
              <div className="text-center py-12 text-stone-400 text-xs">No transactions recorded inside account memory buffer.</div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {orders.map(order => {
                  const subTotalVal = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
                  const cgstVal = Math.round(subTotalVal * 0.09 * 100) / 100;
                  const sgstVal = Math.round(subTotalVal * 0.09 * 100) / 100;
                  const gstVal = cgstVal + sgstVal;

                  return (
                    <GlassCard key={order.id} className="p-5 border-stone-200/60 dark:border-stone-850 space-y-4 text-left relative overflow-hidden flex flex-col justify-between min-h-128">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-mono text-stone-400 block">Ledger Hash: <strong className="text-stone-800 dark:text-stone-200">{order.id}</strong></span>
                            <h4 className="font-display font-bold text-xs text-stone-500 uppercase block pt-0.5">Settlement Total: <span className="text-orange-500 font-mono">${order.total}</span></h4>
                          </div>
                          <div className="flex flex-col items-end gap-1.5">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase ${
                              order.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-500' :
                              order.status === 'shipped' ? 'bg-orange-500/10 text-orange-500' : 
                              order.status === 'cancelled' ? 'bg-red-500/10 text-red-500' : 'bg-stone-500/10 text-stone-500'
                            }`}>
                              {order.status}
                            </span>
                            <span className="text-[8px] font-mono text-stone-400">{order.date}</span>
                          </div>
                        </div>

                        {/* Order items */}
                        <div className="space-y-1.5">
                          <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block font-bold">Hardware Manifest</span>
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs pb-1.5 border-b border-stone-100 dark:border-stone-900/40">
                              <div className="min-w-0 flex-1 pr-4">
                                <span className="text-stone-700 dark:text-stone-300 font-semibold text-xs truncate block">{item.name}</span>
                                {item.selectedVariant && (
                                  <span className="text-[9px] font-mono text-stone-400 block">Finish: {item.selectedVariant.replace('v1-', 'Graphite ')}</span>
                                )}
                              </div>
                              <div className="text-right shrink-0">
                                <span className="font-mono text-stone-800 dark:text-white font-semibold text-xs block">${item.price * item.quantity}</span>
                                <span className="text-[9px] font-mono text-stone-400 block">{item.quantity}x (${item.price} each)</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Dynamic Order tracking timeline */}
                        <div className="space-y-3 pt-3 border-t border-stone-150 dark:border-stone-900/60">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block font-bold">Active Logistics Tracking</span>
                            {order.trackingNumber && (
                              <span className="text-[9px] font-mono text-stone-500">AWB: {order.trackingNumber}</span>
                            )}
                          </div>
                          
                          <div className="relative pl-4 space-y-3 border-l border-stone-200 dark:border-stone-850 text-xs">
                            {order.timeline.map((point, idx) => (
                              <div key={idx} className="relative">
                                <div className={`absolute -left-5 top-1 h-2.5 w-2.5 border-2 border-white rounded-full ${
                                  order.status === 'cancelled' ? 'bg-red-500' : 'bg-orange-500'
                                }`} />
                                <div className="text-left">
                                  <h5 className="font-bold text-[10px] text-stone-850 dark:text-stone-200">{point.title}</h5>
                                  <p className="text-[9px] text-stone-500 dark:text-stone-400 leading-normal font-light">{point.description}</p>
                                  <span className="text-[8px] font-mono text-stone-400 block pt-0.5">{point.timestamp}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Interactive corporate ledger buttons */}
                      <div className="pt-4 border-t border-stone-150 dark:border-stone-900/60 grid grid-cols-2 gap-2 mt-4 shrink-0">
                        <button
                          onClick={() => { play('click'); setSelectedOrderForInvoice(order); }}
                          className="py-2 px-2 text-[10px] font-mono font-bold bg-stone-100 dark:bg-stone-900 text-stone-800 dark:text-stone-100 border border-stone-300 dark:border-stone-800 hover:bg-stone-200 rounded-xl cursor-pointer flex items-center justify-center gap-1"
                        >
                          <FileText size={12} />
                          Tax Invoice
                        </button>

                        {order.status !== 'cancelled' && order.status !== 'delivered' && order.status !== 'shipped' && (
                          <button
                            onClick={() => {
                              play('warning');
                              order.status = 'cancelled';
                              order.timeline.push({
                                status: 'cancelled',
                                title: 'Escrow Decommissioned',
                                description: 'Customer requested manual cancellation. Transmitted fund refund commands.',
                                timestamp: new Date().toLocaleTimeString()
                              });
                              addNotification('Contract Cancelled', `Successfully cancelled order ${order.id}. Escrow funds returned.`, 'warning');
                              updateOrderStatus(order.id, 'cancelled');
                            }}
                            className="py-2 px-2 text-[10px] font-mono font-bold bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/25 rounded-xl cursor-pointer flex items-center justify-center gap-1"
                          >
                            <X size={12} />
                            Cancel Contract
                          </button>
                        )}

                        {(order.status === 'shipped' || order.status === 'delivered') && (
                          <button
                            onClick={() => { play('click'); setSelectedOrderForReturn(order); setReturnSuccess(false); setReturnReason(''); }}
                            className="py-2 px-2 text-[10px] font-mono font-bold bg-orange-500/10 text-orange-600 border border-orange-500/20 hover:bg-orange-500/25 rounded-xl cursor-pointer flex items-center justify-center gap-1"
                          >
                            <AlertCircle size={12} />
                            Return / Refund
                          </button>
                        )}

                        {order.status !== 'cancelled' && (
                          <button
                            onClick={() => {
                              play('achievement');
                              order.items.forEach(item => {
                                const serial = `SN-${item.productId.substring(0, 4).toUpperCase()}-${Math.floor(Math.random() * 9000) + 1000}`;
                                registerDevice(item.name, serial);
                              });
                              addNotification('Warranty Activated', 'All devices registered for lifetime warranty support.', 'success');
                              triggerCelebration('warranty_active', 'Warranty Active!', 'Automatic lifetime calibration and priority replacements assigned.');
                            }}
                            className="py-2 px-2 text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 hover:bg-emerald-500/25 rounded-xl cursor-pointer flex items-center justify-center gap-1 col-span-2"
                          >
                            <ShieldCheck size={12} />
                            Activate Lifetime Warranty
                          </button>
                        )}
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 3: IoT HARDWARE REGISTRY PORTAL        */}
        {/* ========================================== */}
        {activeTab === 'devices' && (
          <div className="lg:col-span-4 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Form panel */}
              <div className="md:col-span-1 p-5 border border-stone-200 dark:border-stone-850 rounded-2xl bg-white dark:bg-stone-900/10 text-left">
                <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <Laptop size={14} className="text-orange-500 animate-pulse" />
                  Secure IoT Hardware Registry
                </h3>
                <p className="text-[10px] text-stone-500 dark:text-stone-400 leading-relaxed font-light mb-4">
                  Input your device serial number to register active warranty escrows and receive automated firmware circular updates.
                </p>

                <form onSubmit={handleRegisterDeviceSubmit} className="space-y-4 text-xs">
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Select Active Device</span>
                    <select
                      value={regProdName}
                      onChange={(e) => setRegProdName(e.target.value)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                      required
                    >
                      <option value="">Choose Device...</option>
                      <option value="Sunset Binaural Pro-Buds 3D">Sunset Binaural Pro-Buds 3D</option>
                      <option value="Sunset Quantum Fold Phone Pro">Sunset Quantum Fold Phone Pro</option>
                      <option value="Horizon AeroGlass HUD Eyewear">Horizon AeroGlass HUD Eyewear</option>
                      <option value="Zenith Holographic Desktop Dome">Zenith Holographic Desktop Dome</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Vector Serial Key</span>
                    <input
                      placeholder="e.g., SN-BUDS-3D-4091A..."
                      value={regSerial}
                      onChange={(e) => setRegSerial(e.target.value)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold text-xs rounded-xl hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    Register Active Hardware
                  </button>
                </form>
              </div>

              {/* Verified Registry logs list */}
              <div className="md:col-span-2 space-y-4">
                <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider text-left">Active Registries Matrix</h3>
                
                {registeredDevices.length === 0 ? (
                  <div className="text-center py-12 text-stone-400 text-xs">No active hardware registered inside active matrix.</div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {registeredDevices.map(dev => (
                      <GlassCard key={dev.id} className="p-4 border-stone-150 dark:border-stone-850 space-y-3 text-left relative overflow-hidden">
                        <div className="absolute right-2 top-2 bg-emerald-500/10 text-emerald-500 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded">SECURE REGISTRY</div>
                        <div>
                          <h4 className="text-xs font-bold text-stone-800 dark:text-white truncate pr-16">{dev.productName}</h4>
                          <span className="text-[9px] font-mono text-stone-400 block pt-0.5">Serial Code: <strong className="text-stone-800 dark:text-stone-200">{dev.serialNumber}</strong></span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-2 border-t border-stone-100 dark:border-stone-900">
                          <div>
                            <span className="text-stone-400 block uppercase">Reg Date</span>
                            <span className="font-semibold text-stone-700 dark:text-stone-300">{dev.registrationDate}</span>
                          </div>
                          <div>
                            <span className="text-stone-400 block uppercase">Escrow Warranty</span>
                            <span className="font-semibold text-orange-500">{dev.warrantyExpires}</span>
                          </div>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 4: SUPPORT TICKETS & CHAT INTERFACES   */}
        {/* ========================================== */}
        {activeTab === 'support' && (
          <div className="lg:col-span-4 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider">Customer Support Tickets Forum</h2>
              <button
                onClick={() => { play('click'); setShowTktForm(!showTktForm); }}
                className="px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} />
                Open Ticket
              </button>
            </div>

            {/* Create ticket form popup */}
            {showTktForm && (
              <div className="p-5 border border-stone-200 dark:border-stone-800 rounded-3xl bg-stone-50 dark:bg-stone-900/20 max-w-xl text-left">
                <h3 className="font-display font-semibold text-xs text-stone-800 dark:text-white uppercase mb-4">Launch Customer Ticket</h3>
                <form onSubmit={handleCreateTicketSubmit} className="space-y-4 text-xs">
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 block mb-1">Subject Title</span>
                    <input
                      placeholder="e.g., Firmware Calibration Issue..."
                      value={tktSubject}
                      onChange={(e) => setTktSubject(e.target.value)}
                      className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                      required
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 block mb-1">Details Message</span>
                    <textarea
                      placeholder="Explain details of the hardware calibration issue..."
                      rows={3}
                      value={tktMessage}
                      onChange={(e) => setTktMessage(e.target.value)}
                      className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full resize-none"
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-bold cursor-pointer">Submit ticket</button>
                    <button type="button" onClick={() => setShowTktForm(false)} className="px-4 py-2 border border-stone-200 dark:border-stone-800 rounded-xl cursor-pointer text-stone-400">Cancel</button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Tickets selector column */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest text-left">Active Ticket Traces</h4>
                <div className="space-y-2">
                  {supportTickets.map(tkt => (
                    <div
                      key={tkt.id}
                      onClick={() => { play('click'); setActiveTktId(tkt.id); }}
                      className={`p-4 rounded-xl border cursor-pointer text-left transition-all ${
                        activeTktId === tkt.id 
                          ? 'border-orange-500 bg-orange-500/5 dark:bg-orange-500/10' 
                          : 'border-stone-150 dark:border-stone-850 hover:bg-stone-50/50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] font-bold text-stone-400">ID: {tkt.id}</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase ${tkt.status === 'open' ? 'bg-orange-500/10 text-orange-500' : 'bg-stone-500/10 text-stone-500'}`}>
                          {tkt.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-stone-800 dark:text-white truncate pt-1">{tkt.subject}</h4>
                      <span className="text-[8px] font-mono text-stone-400 block pt-1.5">Last update: {tkt.lastUpdate}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat timeline message panel */}
              <div className="lg:col-span-2">
                {activeTktId ? (
                  <GlassCard className="p-4 border-stone-200/60 dark:border-stone-850 flex flex-col h-112 justify-between">
                    {/* Active Chat Header */}
                    <div className="pb-3 border-b border-stone-150 dark:border-stone-850 text-left">
                      <span className="font-mono text-[9px] font-bold text-orange-500 uppercase tracking-widest">Active chat secure connection</span>
                      <h4 className="text-xs font-bold text-stone-800 dark:text-white pt-0.5">
                        {supportTickets.find(t => t.id === activeTktId)?.subject}
                      </h4>
                    </div>

                    {/* Messages Scroll Area */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar text-xs">
                      {supportTickets.find(t => t.id === activeTktId)?.messages.map((msg, i) => (
                        <div key={i} className={`flex gap-2 max-w-[80%] ${msg.sender === 'customer' ? 'ml-auto flex-row-reverse' : 'mr-auto text-left'}`}>
                          <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center font-bold text-[9px] ${
                            msg.sender === 'customer' ? 'bg-orange-600/10 text-orange-500' : 'bg-stone-100 dark:bg-stone-900 text-stone-500'
                          }`}>
                            {msg.sender === 'customer' ? 'U' : 'A'}
                          </div>
                          <div className="space-y-1">
                            <div className={`p-2.5 rounded-2xl ${
                              msg.sender === 'customer' 
                                ? 'bg-orange-600 text-white rounded-tr-none text-left' 
                                : 'bg-stone-100 dark:bg-stone-900 text-stone-800 dark:text-stone-200 rounded-tl-none text-left'
                            }`}>
                              {msg.text}
                            </div>
                            <span className="text-[8px] font-mono text-stone-400 block text-right">{msg.timestamp}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Submit message input */}
                    <form onSubmit={handleSendChatMessage} className="p-2 border-t border-stone-150 dark:border-stone-850 flex gap-2 pt-3">
                      <input
                        placeholder="Reply message connection..."
                        value={chatMessageInput}
                        onChange={(e) => setChatMessageInput(e.target.value)}
                        className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-orange-500 w-full"
                      />
                      <button 
                        type="submit"
                        className="p-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl transition-colors cursor-pointer"
                      >
                        <Send size={14} />
                      </button>
                    </form>
                  </GlassCard>
                ) : (
                  <div className="h-112 border border-stone-150 dark:border-stone-850 rounded-2xl flex items-center justify-center text-stone-400 text-xs font-light">
                    Select active support ticket trace connection to commence chat.
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 5: DRONE REPAIRS pickup scheduler      */}
        {/* ========================================== */}
        {activeTab === 'repair' && (
          <div className="lg:col-span-4 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Scheduling Form */}
              <div className="md:col-span-1 p-5 border border-stone-200 dark:border-stone-850 rounded-2xl bg-white dark:bg-stone-900/10 text-left">
                <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <Wrench size={14} className="text-orange-500" />
                  Hyperion Drone Pickup Repair
                </h3>
                <p className="text-[10px] text-stone-500 dark:text-stone-400 leading-relaxed font-light mb-4">
                  Schedule an on-demand logistics drone pickup to deliver faulty devices to central calibration cleanrooms. Correct calibration executed within 48 hours.
                </p>

                <form onSubmit={handleBookRepairSubmit} className="space-y-4 text-xs">
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Faulty Device Selection</span>
                    <select
                      value={repDevName}
                      onChange={(e) => setRepDevName(e.target.value)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                      required
                    >
                      <option value="">Choose Faulty Device...</option>
                      {registeredDevices.map(dev => (
                        <option key={dev.id} value={dev.productName}>{dev.productName}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Issue Description</span>
                    <textarea
                      placeholder="Explain physical details e.g., dual-hinge folding alignment friction..."
                      rows={3}
                      value={repIssue}
                      onChange={(e) => setRepIssue(e.target.value)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full resize-none"
                      required
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase block mb-1">Preferred Pickup Date</span>
                    <input
                      type="date"
                      value={repDate}
                      onChange={(e) => setRepDate(e.target.value)}
                      className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold text-xs rounded-xl hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    Confirm pickup schedule
                  </button>
                </form>
              </div>

              {/* Repairs List */}
              <div className="md:col-span-2 space-y-4">
                <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider text-left">Scheduled Repair Bookings</h3>
                
                {repairBookings.length === 0 ? (
                  <div className="text-center py-12 text-stone-400 text-xs">No repairs registered inside active memory ledger.</div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {repairBookings.map(rep => (
                      <GlassCard key={rep.id} className="p-4 border-stone-150 dark:border-stone-850 text-left relative space-y-3">
                        <div className="absolute right-2 top-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase">
                          {rep.status}
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-stone-400">Booking: {rep.id}</span>
                          <h4 className="text-xs font-bold text-stone-800 dark:text-white truncate pt-1">{rep.deviceName}</h4>
                        </div>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 font-light italic leading-normal">
                          "{rep.issue}"
                        </p>
                        <div className="pt-2 border-t border-stone-100 dark:border-stone-900 text-[9px] font-mono">
                          <span className="text-stone-400 block uppercase">Logistics Pickup Date</span>
                          <span className="font-semibold text-stone-700 dark:text-stone-300">{rep.preferredDate}</span>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 6: VIP LOYALTY & GAMIFICATION LOUNGE  */}
        {/* ========================================== */}
        {activeTab === 'loyalty' && (
          <div className="lg:col-span-4 space-y-8 text-left animate-fade-in">
            {/* Header / Tier progress section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <GlassCard className="p-6 border-orange-500/15 bg-orange-500/5 col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono font-black text-orange-500 uppercase tracking-widest">Active Loyalty Rank</span>
                    <h3 className="font-display font-black text-2xl text-stone-900 dark:text-white">Tier Level {Math.floor(xpValue / 500) + 1} Executive VIP Elite</h3>
                  </div>
                  <div className="px-3 py-1 bg-orange-600 text-white rounded-full font-mono text-[10px] font-bold tracking-wider animate-bounce">
                    GOLD MEMBER
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono font-semibold">
                    <span>Level {Math.floor(xpValue / 500) + 1} Progress</span>
                    <span>{xpValue % 500} / 500 XP to Tier {Math.floor(xpValue / 500) + 2}</span>
                  </div>
                  <div className="w-full bg-stone-200 dark:bg-stone-850 h-3 rounded-full overflow-hidden p-0.5 border border-stone-300 dark:border-stone-800">
                    <div 
                      className="bg-linear-to-r from-orange-500 to-hotpink h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${((xpValue % 500) / 500) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div className="text-[10px] text-stone-400 font-light max-w-sm">
                    Keep interacting, registering devices, and reviewing to unlock higher ranks with automated 15% system-wide discounts.
                  </div>
                  <button
                    disabled={streakClaimed}
                    onClick={() => {
                      setStreakClaimed(true);
                      setStreakCount(prev => prev + 1);
                      setXpValue(prev => prev + 150);
                      userProfile.rewardsPoints += 50;
                      play('achievement');
                      triggerCelebration('reward_unlocked', 'Daily Streak claimed!', 'Earned +150 XP and +50 Loyalty Points.');
                    }}
                    className={`px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                      streakClaimed 
                        ? 'bg-stone-200 dark:bg-stone-800 text-stone-400 cursor-not-allowed' 
                        : 'bg-linear-to-r from-orange-600 to-hotpink text-white hover:opacity-90 shadow-md shadow-orange-500/10'
                    }`}
                  >
                    {streakClaimed ? `Streak Claimed (${streakCount} Days)` : 'Claim Daily Reward'}
                  </button>
                </div>
              </GlassCard>

              {/* Referral Details Card */}
              <GlassCard className="p-6 border-stone-200 dark:border-stone-850 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[9px] font-mono font-bold text-orange-500 uppercase tracking-widest block">VIP Passive Rewards</span>
                  <h4 className="font-display font-bold text-sm text-stone-800 dark:text-white">Referral Code Accelerator</h4>
                  <p className="text-[10px] text-stone-400 font-light leading-relaxed">
                    Share your unique referral key. Earn 250 Loyalty points ($25 calibration credit) for every colleague who secures a flagship phone.
                  </p>
                </div>

                <div className="bg-stone-100 dark:bg-stone-950 p-3 rounded-xl border border-stone-200 dark:border-stone-850 flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-stone-800 dark:text-stone-100 select-all">{userProfile.referralCode || 'SUNSET-VIP-SW'}</span>
                  <span className="text-[8px] font-mono font-bold bg-orange-500/10 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded uppercase">ACTIVE</span>
                </div>

                <div className="text-[9px] font-mono text-stone-400 block text-right">
                  Invited Colleague count: <strong className="text-stone-800 dark:text-white font-bold">{userProfile.referralsCount || 3}</strong>
                </div>
              </GlassCard>
            </div>

            {/* Interactive lucky games */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Game 1: Lucky Spin & Win Wheel */}
              <GlassCard className="p-5 border-stone-200 dark:border-stone-850 space-y-4 text-center flex flex-col justify-between">
                <div className="text-left">
                  <h4 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider">Lucky Spin & Win Wheel</h4>
                  <p className="text-[9px] text-stone-400 font-light">Test your acoustic synchronization on the Sunset probability matrix wheel.</p>
                </div>

                {/* Simulated wheel spinner */}
                <div className="relative w-40 h-40 mx-auto my-3 flex items-center justify-center">
                  <div className={`w-full h-full rounded-full border-4 border-dashed border-orange-500 bg-linear-to-tr from-stone-50 to-orange-50/10 dark:from-neutral-950 dark:to-stone-900/40 flex items-center justify-center text-center relative ${
                    spinActive ? 'animate-spin-slow' : ''
                  }`}>
                    <div className="absolute w-2 h-2 rounded-full bg-orange-600 z-10" />
                    <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest font-black rotate-12 absolute">REWARDS</span>
                    <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest font-black -rotate-45 absolute">COUPONS</span>
                    <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest font-black rotate-90 absolute">VIP XP</span>
                  </div>
                  {/* Selector needle indicator */}
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-600 clip-triangle z-20" />
                </div>

                <button
                  disabled={spinActive}
                  onClick={() => {
                    setSpinActive(true);
                    setSpinResult(null);
                    play('click');
                    setTimeout(() => {
                      setSpinActive(false);
                      const rewardsList = ['150 XP Boost', '50 Loyalty Points', 'Free Graphene Case Voucher', '$25 Store Credit Coupon'];
                      const match = rewardsList[Math.floor(Math.random() * rewardsList.length)];
                      setSpinResult(match);
                      userProfile.rewardsPoints += 100;
                      setXpValue(prev => prev + 150);
                      play('success');
                      triggerCelebration('reward_unlocked', 'Lucky Spin Success!', `Sync Matched: ${match}.`);
                    }, 2000);
                  }}
                  className="w-full py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl text-[10px] uppercase tracking-wider cursor-pointer transition-colors"
                >
                  {spinActive ? 'Spinning Probability Matrix...' : 'Spin Daily Lucky Wheel'}
                </button>

                {spinResult && (
                  <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400 font-mono text-[10px]">
                    Matched: {spinResult}! Credited to active profile.
                  </div>
                )}
              </GlassCard>

              {/* Game 2: Holographic Scratch Card */}
              <GlassCard className="p-5 border-stone-200 dark:border-stone-850 space-y-4 text-center flex flex-col justify-between">
                <div className="text-left">
                  <h4 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider">Holographic Scratch Card</h4>
                  <p className="text-[9px] text-stone-400 font-light">Scratch the light protection field to reveal hidden enterprise calibration codes.</p>
                </div>

                <div 
                  onClick={() => {
                    if (scratchRevealed) return;
                    play('click');
                    setScratchRevealed(true);
                    setScratchResult('VIPEXCLUSIVE25');
                    triggerCelebration('coupon_applied', 'Exclusive coupon revealed!', 'Revealed VIPEXCLUSIVE25 (25% off!).');
                  }}
                  className={`w-full h-36 rounded-2xl flex items-center justify-center cursor-pointer transition-all duration-500 border ${
                    scratchRevealed 
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' 
                      : 'bg-linear-to-tr from-stone-400 via-stone-300 to-stone-500 dark:from-neutral-800 dark:via-neutral-750 dark:to-neutral-900 border-stone-300 dark:border-stone-700 hover:scale-[1.02]'
                  }`}
                >
                  {scratchRevealed ? (
                    <div className="space-y-1">
                      <span className="text-[8px] font-mono text-stone-400 block uppercase">CONGRATULATIONS CODES</span>
                      <strong className="text-xl font-mono font-black select-all text-stone-850 dark:text-white block tracking-widest">{scratchResult}</strong>
                      <span className="text-[9px] font-medium text-emerald-600 block">Copy & redeem in checkout cart!</span>
                    </div>
                  ) : (
                    <div className="space-y-1 text-center select-none text-stone-600 dark:text-stone-300">
                      <Sparkles size={22} className="mx-auto text-stone-100/50 animate-pulse" />
                      <span className="font-mono text-[9px] font-black uppercase tracking-wider block">Scratch field surface</span>
                      <span className="text-[8px] font-light italic">Click or swipe to remove filter</span>
                    </div>
                  )}
                </div>

                <button
                  disabled={scratchRevealed}
                  onClick={() => {
                    play('click');
                    setScratchRevealed(true);
                    setScratchResult('VIPEXCLUSIVE25');
                    triggerCelebration('coupon_applied', 'Exclusive coupon revealed!', 'Revealed VIPEXCLUSIVE25 (25% off!).');
                  }}
                  className="w-full py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl text-[10px] uppercase tracking-wider cursor-pointer"
                >
                  {scratchRevealed ? 'Card Calibrated' : 'Reveal Scratch Field'}
                </button>
              </GlassCard>

              {/* Game 3: Carbon Mystery Box */}
              <GlassCard className="p-5 border-stone-200 dark:border-stone-850 space-y-4 text-center flex flex-col justify-between">
                <div className="text-left">
                  <h4 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider">Carbon Mystery Box</h4>
                  <p className="text-[9px] text-stone-400 font-light">Decompact carbon lock mechanism to receive random physical hardware upgrades.</p>
                </div>

                <div className="py-4">
                  <div className={`w-24 h-24 mx-auto flex items-center justify-center text-4xl cursor-pointer transition-transform ${
                    mysteryOpened ? 'animate-bounce' : 'animate-pulse hover:scale-110'
                  }`}
                    onClick={() => {
                      if (mysteryOpened) return;
                      setMysteryOpened(true);
                      setMysteryResult('AeroGlass Stereoscopic Accessory Hub ($120 Value)');
                      userProfile.rewardsPoints += 250;
                      play('achievement');
                      triggerCelebration('reward_unlocked', 'Mystery Box Unlocked!', 'Received AeroGlass Stereoscopic Accessory Hub.');
                    }}
                  >
                    {mysteryOpened ? '🎁' : '📦'}
                  </div>
                </div>

                <button
                  disabled={mysteryOpened}
                  onClick={() => {
                    setMysteryOpened(true);
                    setMysteryResult('AeroGlass Stereoscopic Accessory Hub ($120 Value)');
                    userProfile.rewardsPoints += 250;
                    play('achievement');
                    triggerCelebration('reward_unlocked', 'Mystery Box Unlocked!', 'Received AeroGlass Stereoscopic Accessory Hub.');
                  }}
                  className="w-full py-2 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold rounded-xl text-[10px] uppercase tracking-wider cursor-pointer"
                >
                  {mysteryOpened ? 'Box Opened & Shipped' : 'Unlock Graphene Box'}
                </button>

                {mysteryResult && (
                  <div className="p-2.5 bg-orange-500/10 border border-orange-500/20 rounded-xl text-orange-600 dark:text-orange-400 font-mono text-[9px] leading-tight">
                    Upgrade Dispatched: {mysteryResult}. Standard shipping applies.
                  </div>
                )}
              </GlassCard>

            </div>

            {/* Achievements Matrix */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xs text-stone-850 dark:text-white uppercase tracking-wider">Achievements & Badges Register</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Spatial Pioneer', desc: 'Registered your first dual-hinge folding device.', unlocked: true, icon: '📱' },
                  { name: 'Acoustic Connoisseur', desc: 'Calibrated premium 3D bone-conduction audio.', unlocked: true, icon: '🎧' },
                  { name: 'Graphene Collector', desc: 'Accumulate more than 2,000 loyalty points.', unlocked: false, icon: '💎' },
                  { name: 'Discount Sovereign', desc: 'Successfully apply 3 discount coupon combinations.', unlocked: true, icon: '🏷️' }
                ].map((ach, i) => (
                  <GlassCard key={i} className={`p-4 border text-left flex items-center gap-3 ${
                    ach.unlocked ? 'border-orange-500/15 bg-white dark:bg-stone-900/30' : 'border-stone-200/50 dark:border-stone-900/20 opacity-60'
                  }`}>
                    <div className="text-2xl">{ach.icon}</div>
                    <div>
                      <h5 className="font-bold text-xs text-stone-800 dark:text-white flex items-center gap-1.5">
                        {ach.name}
                        {ach.unlocked ? (
                          <span className="text-[8px] bg-emerald-500/10 text-emerald-500 px-1 py-0.5 rounded font-mono font-bold uppercase">UNLOCKED</span>
                        ) : (
                          <span className="text-[8px] bg-stone-100 text-stone-400 px-1 py-0.5 rounded font-mono font-bold uppercase">LOCKED</span>
                        )}
                      </h5>
                      <p className="text-[10px] text-stone-400 font-light leading-relaxed pt-0.5">{ach.desc}</p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* ======================================================== */}
      {/* ENTERPRISE-GRADE TAX INVOICE MODAL OVERLAY (PRINT READY)  */}
      {/* ======================================================== */}
      {selectedOrderForInvoice && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 print:p-0 overflow-y-auto">
          <div className="bg-white text-stone-900 w-full max-w-3xl rounded-2xl border border-stone-200/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] print:max-h-full print:rounded-none print:shadow-none print:border-none print:w-full print:h-full">
            
            {/* Modal Controls (Hidden during print) */}
            <div className="bg-stone-50 border-b border-stone-150 p-4 flex justify-between items-center shrink-0 print:hidden">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-orange-500" />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-stone-700">Enterprise Certified Tax Invoice</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { play('click'); window.print(); }}
                  className="px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white font-bold font-mono text-[10px] uppercase rounded-xl cursor-pointer flex items-center gap-1 shadow-md shadow-orange-500/10"
                >
                  <Printer size={12} />
                  Print (CTRL+P)
                </button>
                <button
                  onClick={() => {
                    play('achievement');
                    addNotification('PDF Download Initiated', `Invoice PDF generated for Order ${selectedOrderForInvoice.id}.`, 'success');
                  }}
                  className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white font-bold font-mono text-[10px] uppercase rounded-xl cursor-pointer flex items-center gap-1"
                >
                  <Download size={12} />
                  Download
                </button>
                <button
                  onClick={() => {
                    play('click');
                    addNotification('Invoice Sent', `Certified tax invoice emailed to ${userProfile.email}.`, 'success');
                  }}
                  className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold font-mono text-[10px] uppercase rounded-xl cursor-pointer flex items-center gap-1 border border-stone-300"
                >
                  <Mail size={12} />
                  Email
                </button>
                <button
                  onClick={() => setSelectedOrderForInvoice(null)}
                  className="p-1.5 text-stone-400 hover:text-stone-600 rounded-lg cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Printable Area */}
            <div id="print-tax-invoice-sheet" className="p-8 md:p-12 overflow-y-auto flex-1 space-y-6 text-stone-900 bg-white leading-normal text-left print:p-0 print:overflow-visible">
              
              {/* Invoice Header */}
              <div className="flex justify-between items-start pb-6 border-b border-stone-200">
                <div className="space-y-1">
                  <h1 className="font-display font-black text-lg tracking-widest text-orange-500 uppercase">SUNSET ENTERPRISE</h1>
                  <p className="text-[10px] font-mono text-stone-500 max-w-sm font-semibold uppercase leading-tight">
                    Corporate HQ: Suite 800, Carbon Towers, Cyberabad Industrial Estate, Hyderabad, TS, 500081 IN
                  </p>
                  <p className="text-[10px] font-mono text-orange-600 font-bold">
                    CORPORATE GSTIN: 36AAACS1029C1Z5
                  </p>
                </div>
                <div className="text-right">
                  <h2 className="font-display font-extrabold text-sm text-stone-700 uppercase tracking-widest">TAX INVOICE</h2>
                  <p className="text-[10px] font-mono text-stone-500 font-bold pt-1">Invoice ID: #{selectedOrderForInvoice.id}</p>
                  <p className="text-[10px] font-mono text-stone-500">Date: {selectedOrderForInvoice.date}</p>
                  <p className="text-[10px] font-mono text-stone-500">Escrow Node ID: SECURE-SVR-TS36</p>
                </div>
              </div>

              {/* Bill To & Ship To Grid */}
              <div className="grid grid-cols-2 gap-8 text-xs pb-6 border-b border-stone-200 font-mono">
                <div className="space-y-1">
                  <h3 className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">BILLED TO (BUYER)</h3>
                  <p className="font-bold text-stone-900">{userProfile.name}</p>
                  <p className="text-stone-600">{userProfile.email}</p>
                  <p className="text-stone-600 leading-relaxed pt-1">
                    {billingAddress || shippingAddress || userProfile.addresses[0]?.line}
                  </p>
                  {gstNumber && (
                    <p className="text-emerald-600 font-black uppercase pt-1">
                      CLIENT GSTIN: {gstNumber}
                    </p>
                  )}
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">SHIPPED TO (CONSIGNEE)</h3>
                  <p className="font-bold text-stone-900">{userProfile.name}</p>
                  <p className="text-stone-600">{selectedOrderForInvoice.shippingAddress || shippingAddress || userProfile.addresses[0]?.line}</p>
                  <p className="text-stone-600 pt-1">Transit Class: {deliverySpeed === 'hyperspatial' ? 'Quantum Drone' : deliverySpeed === 'express' ? 'Supercharged Express' : 'Ground standard'}</p>
                </div>
              </div>

              {/* Itemized Table */}
              <div className="space-y-2">
                <h3 className="font-display font-bold text-[10px] text-stone-400 uppercase tracking-widest">TAXABLE COMMODITY MANIFEST</h3>
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-300 font-mono text-stone-500 font-bold uppercase tracking-wider">
                      <th className="py-2.5">S.No</th>
                      <th className="py-2.5">Commodity Description</th>
                      <th className="py-2.5 text-right">Qty</th>
                      <th className="py-2.5 text-right">Unit Price</th>
                      <th className="py-2.5 text-right">Taxable Value</th>
                      <th className="py-2.5 text-right">GST Rate</th>
                      <th className="py-2.5 text-right">CGST (9%)</th>
                      <th className="py-2.5 text-right">SGST (9%)</th>
                      <th className="py-2.5 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrderForInvoice.items.map((item, index) => {
                      const totalVal = item.price * item.quantity;
                      // Back-calculate taxable value assuming 18% GST is inclusive or flat
                      const baseTaxableValue = Math.round((totalVal / 1.18) * 100) / 100;
                      const cgst = Math.round((baseTaxableValue * 0.09) * 100) / 100;
                      const sgst = Math.round((baseTaxableValue * 0.09) * 100) / 100;

                      return (
                        <tr key={index} className="border-b border-stone-100 font-mono">
                          <td className="py-2.5">{index + 1}</td>
                          <td className="py-2.5 font-sans font-bold text-stone-800">{item.name}</td>
                          <td className="py-2.5 text-right">{item.quantity}</td>
                          <td className="py-2.5 text-right">${Math.round(item.price / 1.18)}</td>
                          <td className="py-2.5 text-right">${baseTaxableValue}</td>
                          <td className="py-2.5 text-right">18%</td>
                          <td className="py-2.5 text-right">${cgst}</td>
                          <td className="py-2.5 text-right">${sgst}</td>
                          <td className="py-2.5 text-right font-bold text-stone-900">${totalVal}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Total calculations */}
              <div className="flex justify-end pt-4 font-mono">
                <div className="w-80 space-y-2 text-xs">
                  <div className="flex justify-between text-stone-500 font-semibold">
                    <span>Taxable Base Subtotal</span>
                    <span>${(Math.round((selectedOrderForInvoice.items.reduce((acc, i) => acc + (i.price * i.quantity), 0) / 1.18) * 100) / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Aggregate CGST (9%)</span>
                    <span>${(Math.round((selectedOrderForInvoice.items.reduce((acc, i) => acc + (i.price * i.quantity), 0) / 1.18 * 0.09) * 100) / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Aggregate SGST (9%)</span>
                    <span>${(Math.round((selectedOrderForInvoice.items.reduce((acc, i) => acc + (i.price * i.quantity), 0) / 1.18 * 0.09) * 100) / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Transit Freight Handling Fee</span>
                    <span>${shippingCharge.toFixed(2)}</span>
                  </div>
                  {redeemPoints && (
                    <div className="flex justify-between text-orange-500 font-bold">
                      <span>Loyalty Credit Offset</span>
                      <span>-${pointsDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  {giftCardApplied && (
                    <div className="flex justify-between text-indigo-500 font-bold">
                      <span>Enterprise Gift Voucher</span>
                      <span>-${giftCardDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t-2 border-stone-300 pt-2 flex justify-between text-sm font-black text-stone-900 uppercase">
                    <span>Durable Grand Total</span>
                    <span className="text-orange-600">${selectedOrderForInvoice.total}</span>
                  </div>
                </div>
              </div>

              {/* Declarations (Regulatory mandate) */}
              <div className="pt-8 space-y-2 text-[9px] font-mono text-stone-400 border-t border-stone-200">
                <p className="font-bold uppercase">REGULATORY DECLARATION & ESCROW ASSURANCE</p>
                <p>
                  1. This is a computer-generated tax invoice verified by the decentralised Sunset Ledger system. No physical signature is required.
                </p>
                <p>
                  2. All logistics activities are subjected to molecular scanning protocols and assigned automated telemetry logs. Warranty remains active from initial calibration timestamp.
                </p>
                <div className="flex justify-between pt-6 text-stone-500 font-semibold uppercase">
                  <span>Authorised Node: Hyderabad Quantum Hub</span>
                  <span>Signature: Certified Sunset Ledger</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* ENTERPRISE RETURN / COMPLAINTS REQUEST DRAWER OVERLAY   */}
      {/* ======================================================== */}
      {selectedOrderForReturn && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <GlassCard className="w-full max-w-md p-6 border-stone-200/80 dark:border-stone-850 space-y-4 text-left relative">
            <button
              onClick={() => setSelectedOrderForReturn(null)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
            >
              <X size={16} />
            </button>

            <div className="space-y-1">
              <span className="text-[9px] font-mono font-bold bg-orange-500/10 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded">
                ENTERPRISE RMA CONSOLE
              </span>
              <h3 className="font-display font-bold text-sm text-stone-800 dark:text-white">Request Returns / Replacements</h3>
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                Log authorized complaints or replacement protocols directly to our CRM terminal.
              </p>
            </div>

            {returnSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-3 text-center">
                <span className="text-3xl block">✓</span>
                <h4 className="font-bold text-xs text-emerald-500 uppercase font-mono">RMA Ticket Logged successfully</h4>
                <p className="text-[10px] text-stone-500 dark:text-stone-400 leading-normal">
                  Our service hub has dispatching pre-paid molecular freight packages to retrieve your device. Refund will credit upon physical telemetry evaluation.
                </p>
                <button
                  onClick={() => setSelectedOrderForReturn(null)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-[10px] rounded-xl cursor-pointer"
                >
                  Close Console
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] text-stone-400 uppercase font-mono block">RMA Action Type</label>
                  <select className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full">
                    <option value="refund">Full Escrow Refund</option>
                    <option value="replacement">Priority Molecular Replacement</option>
                    <option value="repair">Certified Factory Calibration Repair</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-stone-400 uppercase font-mono block">RMA Return Reason</label>
                  <textarea
                    placeholder="Describe specific hardware defect or return context..."
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    rows={4}
                    className="bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-3 py-2 rounded-xl text-xs text-stone-800 dark:text-stone-200 w-full focus:outline-none focus:border-orange-500"
                  />
                </div>

                <button
                  onClick={() => {
                    if (!returnReason.trim()) {
                      addNotification('Validation Error', 'Please specify a return reason description.', 'error');
                      return;
                    }
                    play('achievement');
                    setReturnSuccess(true);
                    selectedOrderForReturn.status = 'returned';
                    selectedOrderForReturn.timeline.push({
                      status: 'returned',
                      title: 'RMA Return Requested',
                      description: `Logged ticket: ${returnReason.substring(0, 30)}... awaiting factory transit.`,
                      timestamp: new Date().toLocaleTimeString()
                    });
                    addNotification('RMA Registered', 'Dispatched prepaid return tracking slip to client mailbox.', 'success');
                    triggerCelebration('rma_logged', 'Return Logged', 'Sunset service crew assigned to return ticket.');
                  }}
                  className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold text-xs rounded-xl cursor-pointer shadow-md shadow-orange-500/10"
                >
                  Submit Authorized RMA Ticket
                </button>
              </div>
            )}
          </GlassCard>
        </div>
      )}

      {/* ======================================================== */}
      {/* ENTERPRISE CELEBRATION CONFETTI OVERLAY                 */}
      {/* ======================================================== */}
      {celebration.visible && (
        <div className="fixed bottom-4 right-4 z-50 bg-stone-900 dark:bg-stone-950 border border-emerald-500/30 text-white p-4 rounded-2xl shadow-2xl flex items-start gap-3 w-80 animate-slide-in">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl shrink-0">
            🏆
          </div>
          <div className="space-y-1 text-left flex-1 min-w-0">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono font-black text-emerald-400 uppercase tracking-widest block">System Achievement</span>
              <button onClick={() => setCelebration({ ...celebration, visible: false })} className="text-stone-400 hover:text-white">
                <X size={12} />
              </button>
            </div>
            <h4 className="font-display font-bold text-xs text-white truncate">{celebration.title}</h4>
            <p className="text-[10px] text-stone-300 leading-normal font-light">{celebration.message}</p>
          </div>
        </div>
      )}

    </div>
  );
}
