/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  HelpCircle, 
  Calendar, 
  Award, 
  MapPin, 
  Building, 
  TrendingDown, 
  Sparkles, 
  Gift, 
  CreditCard, 
  X, 
  ChevronRight, 
  Star, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Printer, 
  ChevronDown, 
  ExternalLink,
  Volume2,
  FileText,
  Truck,
  RotateCcw,
  RefreshCw,
  Trophy,
  Activity,
  Heart,
  Share2,
  Users
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { triggerCelebration } from './Celebrations';
import { soundEngine } from '../../lib/soundEngine';

// ENTERPRISE CONSTANTS FOR STICKY CONTACT & FOOTER INFORMATION
export const ENTERPRISE_CONTACT = {
  tollFree: "1-800-999-CALIB (22542)",
  whatsapp: "+1 (800) 999-2254",
  customerCareEmail: "care@sunset-enterprise.com",
  businessEmail: "b2b@sunset-enterprise.com",
  supportHours: "24/7/365 Executive Coverage",
  emergencyContact: "+1 (888) 911-CALIB (Emergency Hotlines)",
  storeLocator: "Sunset Executive Experience centers: Manhattan, SF, Tokyo, New Delhi, Munich",
  companyAddress: "Sunset High-Acoustic Plaza, Suite 900, Silicon Valley, CA 94025, USA",
  gstNumber: "GSTIN-06AAAAA1111A1Z1-SUNSET",
  socialMedia: {
    twitter: "@SunsetEnterprise",
    linkedin: "Sunset Enterprise",
    instagram: "@sunset.calibrators"
  }
};

const KNOWLEDGE_BASE = [
  {
    category: "Stereoscopic Lens Calibration",
    q: "Why is there an optical offset on my folding device?",
    a: "Our folding screens use adaptive spatial matrices. If you detect an offset, navigate to settings and toggle 'Autonomic Lens Calibration' or hold both volume controls for 12 seconds."
  },
  {
    category: "Acoustic Shield & Resonance",
    q: "How do I optimize active noise canceling (ANC) to 110dB?",
    a: "Ensure the micro-vent filters are clean. Select the 'Spatial Acoustic Field' tab in the customer care assistant to tune resonance frequencies to your custom ear profile."
  },
  {
    category: "Escrow Decentralized Payments",
    q: "Are the Sunset checkout invoices fully compliant for corporate tax deductibles?",
    a: "Yes. Every checked out session auto-generates a corporate GST / Tax Invoice detailing our central registration numbers with downloadable packing slips."
  },
  {
    category: "Warranty & Return Shipping",
    q: "What is covered under the 2-year Sunset Ultimate Care?",
    a: "Sunset Ultimate Care includes 100% replacement protection. If the device suffers from mechanical dual-hinge failure, we dispatch a courier with a fresh replacement unit."
  }
];

export function EnterpriseWidgets() {
  const { 
    userProfile, 
    addNotification, 
    addSystemLog, 
    cart, 
    orders, 
    coupons,
    applyCouponCode,
    supportTickets,
    createTicket,
    addTicketMessage
  } = useCore();

  const { play } = useSound();

  // --- STICKY / PANEL TOGGLES ---
  const [supportOpen, setSupportOpen] = useState(false);
  const [faqOpenIdx, setFaqOpenIdx] = useState<number | null>(null);
  const [engagementOpen, setEngagementOpen] = useState(false);
  const [callbackRequestSent, setCallbackRequestSent] = useState(false);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('General Calibration');

  // New Support Ticket form in Sticky Widget
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMsg, setTicketMsg] = useState('');
  const [ticketStatusMsg, setTicketStatusMsg] = useState('');

  // --- POPUPS INTELLIGENT STATE ---
  const [activePopup, setActivePopup] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [referralEmail, setReferralEmail] = useState('');

  // --- LUCKY WHEEL GAME STATE ---
  const [spinDeg, setSpinDeg] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<string | null>(null);

  // --- SCRATCH CARD GAME STATE ---
  const [isScratched, setIsScratched] = useState(false);
  const [scratchReward, setScratchReward] = useState<string | null>(null);

  // --- DAILY LOGINS STATE ---
  const [dailyClaimed, setDailyClaimed] = useState(false);

  // --- DETECT EXIT INTENT ---
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger Exit Intent Popup once per session
      if (e.clientY < 50 && !localStorage.getItem('sunset_exit_intent_triggered')) {
        localStorage.setItem('sunset_exit_intent_triggered', 'true');
        soundEngine.play('notification');
        setActivePopup('exit_intent');
        addSystemLog('Campaigns', 'info', 'Intelligent Exit Intent algorithm triggered.');
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    
    // Intelligently trigger Welcome popup on first load
    const welcomeTimer = setTimeout(() => {
      if (!localStorage.getItem('sunset_welcome_triggered')) {
        localStorage.setItem('sunset_welcome_triggered', 'true');
        soundEngine.play('achievement');
        setActivePopup('welcome');
      }
    }, 3000);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(welcomeTimer);
    };
  }, [addSystemLog]);

  // --- COOPERATIVE CELEBRATION GAME: SPIN WHEEL ---
  const spinLuckyWheel = () => {
    if (isSpinning) return;
    soundEngine.play('click');
    setIsSpinning(true);
    setSpinResult(null);

    const extraDeg = 1800 + Math.floor(Math.random() * 360);
    setSpinDeg(prev => prev + extraDeg);

    setTimeout(() => {
      setIsSpinning(false);
      soundEngine.play('achievement');
      const rewards = [
        "100 Free Loyalty Points", 
        "VIP Tier Upgrade", 
        "Free ANC Earbud Bundle", 
        "Promo Code: SUNSET50", 
        "Executive Hinge Calibration Kit", 
        "Sunset Mystery Box"
      ];
      const selected = rewards[Math.floor(Math.random() * rewards.length)];
      setSpinResult(selected);
      triggerCelebration('reward_unlocked', 'Reward Earned!', `You successfully won: ${selected}`);
      addNotification('Lucky Wheel Result', `Won: ${selected}`, 'success');
      addSystemLog('Loyalty', 'success', `User won ${selected} on the Spin & Win lucky wheel.`);
    }, 3500);
  };

  // --- SCRATCH CARD CODE ---
  const revealScratchCard = () => {
    if (isScratched) return;
    soundEngine.play('checkout');
    setIsScratched(true);
    const mysteryBonus = ["$50 Cashback Voucher", "Dual Shield Carbon Cover", "Access to B2B Beta Program"];
    const bonusSelected = mysteryBonus[Math.floor(Math.random() * mysteryBonus.length)];
    setScratchReward(bonusSelected);
    triggerCelebration('achievement_unlocked' as any, 'Scratch Card Decrypted!', `Bonus: ${bonusSelected}`);
    addNotification('Mystery Box Revealed', `Unlocked: ${bonusSelected}`, 'success');
  };

  const resetScratchCard = () => {
    setIsScratched(false);
    setScratchReward(null);
  };

  // --- DAILY CLAIM BONUS ---
  const claimDailyRewards = () => {
    if (dailyClaimed) return;
    soundEngine.play('success');
    setDailyClaimed(true);
    triggerCelebration('reward_unlocked', 'Daily Calibrator Reward Claimed', '+50 Loyalty Points credited to Sanskriti Wadher profile.');
    addNotification('Daily Check-In Success', 'Earned 50 Reward points chimes!', 'success');
    addSystemLog('Loyalty', 'success', 'Daily bonus check-in approved.');
  };

  // --- CREATE COMPLAINT / SUPPORT TICKET ---
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMsg.trim()) {
      setTicketStatusMsg("Please fill out both subject and core message details.");
      return;
    }
    soundEngine.play('success');
    createTicket(ticketSubject, ticketMsg);
    setTicketSubject('');
    setTicketMsg('');
    setTicketStatusMsg("Your Support Ticket has been queued with ID: TKT-" + Math.floor(1000 + Math.random() * 9000));
    addNotification('Support Ticket Dispatch', 'Complaints department has received your calibration log.', 'success');
    addSystemLog('Support', 'success', `Client Sanskriti Wadher dispatched diagnostic ticket: ${ticketSubject}`);
  };

  // --- CALLBACK REQUEST ---
  const handleCallbackRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    soundEngine.play('success');
    setCallbackRequestSent(true);
    addNotification('Callback Scheduled', 'A Sunset Expert will contact you in 15 minutes.', 'success');
    addSystemLog('Support', 'info', `Callback contact scheduled for ${callbackPhone}`);
  };

  return (
    <>
      {/* ========================================== */}
      {/* STICKY QUICK-CONTACT TOLL-FREE & WHATSAPP OVERLAYS */}
      {/* ========================================== */}
      <div className="fixed left-4 bottom-6 z-[90] flex flex-col gap-2.5 max-w-[200px] select-none">
        {/* Sticky Toll-Free badge */}
        <div className="flex items-center gap-2 p-2 bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl shadow-xl text-[10px] font-mono font-bold text-stone-800 dark:text-stone-100 transition-all hover:scale-105">
          <div className="w-6 h-6 rounded-lg bg-orange-600 text-white flex items-center justify-center animate-pulse">
            <Phone size={11} />
          </div>
          <div>
            <span className="block text-stone-400 font-light text-[8px] uppercase">TOLL-FREE CARE</span>
            <span>{ENTERPRISE_CONTACT.tollFree}</span>
          </div>
        </div>

        {/* Sticky WhatsApp connection button */}
        <a 
          href={`https://wa.me/${ENTERPRISE_CONTACT.whatsapp.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundEngine.play('click')}
          className="flex items-center gap-2 p-2 bg-emerald-600 text-white rounded-2xl shadow-xl text-[10px] font-mono font-bold transition-all hover:bg-emerald-500 hover:scale-105 cursor-pointer"
        >
          <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
            <MessageCircle size={12} />
          </div>
          <div>
            <span className="block text-emerald-200 font-light text-[8px] uppercase">WHATSAPP CHAT</span>
            <span>Connect instantly</span>
          </div>
        </a>
      </div>

      {/* ========================================== */}
      {/* RIGHT STICKY ASSISTANT / SUPPORT TRIGGER BADGES */}
      {/* ========================================== */}
      <div className="fixed right-6 bottom-24 z-[90] flex flex-col gap-2 select-none">
        {/* Sticky Help Center / FAQs Trigger */}
        <button
          onClick={() => { soundEngine.play('click'); setSupportOpen(!supportOpen); }}
          className="w-12 h-12 rounded-full bg-stone-900 hover:bg-stone-800 dark:bg-white dark:hover:bg-stone-100 text-white dark:text-stone-950 flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border border-stone-800"
          title="Executive Support & Help Center"
        >
          {supportOpen ? <X size={20} /> : <HelpCircle size={20} />}
        </button>

        {/* Sticky Spin-Wheel Engagement Trigger */}
        <button
          onClick={() => { soundEngine.play('click'); setEngagementOpen(!engagementOpen); }}
          className="w-12 h-12 rounded-full bg-linear-to-tr from-pink-500 to-rose-600 hover:scale-110 text-white flex items-center justify-center shadow-xl active:scale-95 transition-all duration-300 cursor-pointer"
          title="Daily Lucky Wheel & Decrypter Zone"
        >
          <Trophy size={20} className="animate-pulse" />
        </button>
      </div>

      {/* ========================================== */}
      {/* DRAWER 1: COMPLETE SUPPORT & FAQ / TICKET HUB */}
      {/* ========================================== */}
      {supportOpen && (
        <div className="fixed top-0 right-0 z-[100] h-full w-full max-w-md bg-white/95 dark:bg-stone-950/95 backdrop-blur-2xl shadow-2xl border-l border-stone-200 dark:border-stone-850 flex flex-col justify-between overflow-hidden animate-slide-in-right text-left text-xs font-sans">
          
          {/* Header */}
          <div className="p-5 bg-linear-to-r from-stone-100/50 via-orange-500/5 to-transparent border-b border-stone-200 dark:border-stone-850 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-stone-900 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center font-bold shadow-md">
                <HelpCircle size={16} />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-stone-900 dark:text-white">Sunset Support Console</h3>
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">{ENTERPRISE_CONTACT.supportHours}</span>
              </div>
            </div>
            <button onClick={() => setSupportOpen(false)} className="text-stone-400 hover:text-stone-600 p-1 rounded-lg">
              <X size={18} />
            </button>
          </div>

          {/* Content scroll Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
            
            {/* Quick Emergency Hotline Panel */}
            <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
              <h4 className="font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5 uppercase font-mono text-[10px]">
                <Activity size={12} /> Emergency Incident Support
              </h4>
              <p className="text-[11px] leading-relaxed text-stone-750 dark:text-stone-250">
                Critical enterprise server offline or optical dual-panel display fracture? Ring our priority engineers:
              </p>
              <div className="font-mono text-xs font-bold text-rose-500">{ENTERPRISE_CONTACT.emergencyContact}</div>
            </div>

            {/* Quick Info contacts grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-900/40 border border-stone-250 dark:border-stone-800">
                <span className="text-[8px] font-mono text-stone-400 block uppercase">Customer Care Email</span>
                <span className="font-mono text-stone-800 dark:text-stone-200 font-bold break-all">{ENTERPRISE_CONTACT.customerCareEmail}</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-900/40 border border-stone-250 dark:border-stone-800">
                <span className="text-[8px] font-mono text-stone-400 block uppercase">Business B2B Queries</span>
                <span className="font-mono text-stone-800 dark:text-stone-200 font-bold break-all">{ENTERPRISE_CONTACT.businessEmail}</span>
              </div>
            </div>

            {/* FAQ Knowledge Base Dropdown Accordion */}
            <div className="space-y-2.5">
              <h4 className="font-display font-bold uppercase tracking-wider text-stone-850 dark:text-stone-200 flex items-center gap-1">
                <span>Knowledge Base FAQs</span>
              </h4>
              <div className="space-y-2">
                {KNOWLEDGE_BASE.map((item, idx) => (
                  <div key={idx} className="border border-stone-200 dark:border-stone-850 rounded-xl overflow-hidden bg-stone-50/50 dark:bg-stone-900/10">
                    <button
                      onClick={() => { soundEngine.play('click'); setFaqOpenIdx(faqOpenIdx === idx ? null : idx); }}
                      className="w-full px-4 py-3 text-left font-bold text-stone-800 dark:text-stone-100 flex items-center justify-between gap-2 hover:bg-stone-100/50"
                    >
                      <span>[{item.category}] {item.q}</span>
                      <ChevronDown size={14} className={`transform transition-transform ${faqOpenIdx === idx ? 'rotate-180 text-orange-500' : ''}`} />
                    </button>
                    {faqOpenIdx === idx && (
                      <div className="px-4 pb-3 pt-1 border-t border-stone-100 dark:border-stone-900 text-stone-700 dark:text-stone-300 leading-relaxed font-light">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Call Scheduler Callback Form */}
            <div className="p-4 rounded-2xl bg-orange-600/5 border border-orange-500/25 space-y-3">
              <h4 className="font-display font-bold text-xs text-orange-600 dark:text-orange-400 uppercase tracking-wide flex items-center gap-1.5">
                <Calendar size={13} /> Request Call Verification
              </h4>
              <p className="text-[11px] leading-relaxed text-stone-700 dark:text-stone-300">
                Submit your phone contact below. Our active routing switchboard will reserve an executive call slot.
              </p>
              {callbackRequestSent ? (
                <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold rounded-xl flex items-center gap-2">
                  <CheckCircle size={14} /> Swichboard queue confirmed! Call slot reserved.
                </div>
              ) : (
                <form onSubmit={handleCallbackRequest} className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Your Name"
                      value={callbackName}
                      onChange={(e) => setCallbackName(e.target.value)}
                      className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-850 px-2.5 py-1.5 rounded-lg text-xs"
                      required
                    />
                    <select
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                      className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-850 px-2.5 py-1.5 rounded-lg text-xs"
                    >
                      <option>Calibration Assistance</option>
                      <option>B2B Quote Desk</option>
                      <option>Warranty Claim</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <input
                      placeholder="Cell Phone Contact Number"
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-850 px-3 py-1.5 rounded-lg text-xs flex-1"
                      required
                    />
                    <button type="submit" className="px-3.5 py-1.5 bg-orange-600 text-white font-bold rounded-lg cursor-pointer hover:bg-orange-500">
                      Reserve
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Support Ticket Submission form */}
            <div className="p-4 rounded-2xl border border-stone-200 dark:border-stone-850 space-y-3 bg-white dark:bg-stone-950">
              <h4 className="font-display font-bold text-xs text-stone-900 dark:text-white uppercase tracking-wide flex items-center gap-1.5">
                <FileText size={13} /> Open Diagnostic Case
              </h4>
              <p className="text-[11px] text-stone-500">
                Log mechanical hinge friction or software calibrations directly to our centralized CRM console database.
              </p>
              {ticketStatusMsg && (
                <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-600 font-semibold font-mono text-[10px] border border-orange-500/25">
                  {ticketStatusMsg}
                </div>
              )}
              <form onSubmit={handleCreateTicket} className="space-y-2.5">
                <input
                  placeholder="Ticket Subject Summary"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-3 py-2 rounded-xl text-xs w-full focus:outline-none"
                  required
                />
                <textarea
                  placeholder="Detail display frequency issues, calibration offsets, or serial mismatch error logs..."
                  rows={3}
                  value={ticketMsg}
                  onChange={(e) => setTicketMsg(e.target.value)}
                  className="bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 px-3 py-2 rounded-xl text-xs w-full focus:outline-none"
                  required
                />
                <button type="submit" className="w-full py-2 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold rounded-xl cursor-pointer">
                  Publish Ticket Logs
                </button>
              </form>
            </div>

          </div>

          {/* Sticky Corporate info footer */}
          <div className="p-4 bg-stone-50 dark:bg-stone-950 border-t border-stone-250 dark:border-stone-850 space-y-2 font-mono text-[9px] text-stone-500">
            <div className="flex items-center gap-1.5"><Building size={10} /> {ENTERPRISE_CONTACT.companyAddress}</div>
            <div className="flex justify-between items-center pt-1 border-t border-stone-200 dark:border-stone-900">
              <span>Corporate: {ENTERPRISE_CONTACT.gstNumber}</span>
              <span className="text-orange-500 font-bold">100% AUDITED</span>
            </div>
          </div>

        </div>
      )}

      {/* ========================================== */}
      {/* DRAWER 2: CUSTOMER ENGAGEMENT ZONE (GAMES) */}
      {/* ========================================== */}
      {engagementOpen && (
        <div className="fixed top-0 right-0 z-[100] h-full w-full max-w-md bg-stone-50/95 dark:bg-stone-900/95 backdrop-blur-2xl shadow-2xl border-l border-stone-300 dark:border-stone-800 flex flex-col justify-between overflow-hidden animate-slide-in-right text-left text-xs text-stone-800 dark:text-stone-200 font-sans">
          
          {/* Header */}
          <div className="p-5 bg-linear-to-r from-pink-500/10 via-rose-500/5 to-transparent border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center font-bold shadow-md">
                <Trophy size={16} />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-stone-900 dark:text-white">Loyalty & Decrypter Hub</h3>
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">Sunset Gamification System</span>
              </div>
            </div>
            <button onClick={() => setEngagementOpen(false)} className="text-stone-400 hover:text-stone-600 p-1 rounded-lg">
              <X size={18} />
            </button>
          </div>

          {/* Content scroll Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
            
            {/* Loyalty Levels, XP Progress Tracker */}
            <div className="p-4 rounded-2xl bg-white dark:bg-stone-950 border border-stone-250 dark:border-stone-850 space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono font-bold text-orange-500 uppercase">Loyalty Status</span>
                  <h4 className="font-display font-bold text-sm text-stone-900 dark:text-white">Gold Calibrator</h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-stone-500 block">Level XP</span>
                  <span className="font-mono font-bold text-orange-600 dark:text-orange-400 text-xs">4,850 / 5,000 XP</span>
                </div>
              </div>
              
              {/* XP Progress Bar */}
              <div className="h-2 w-full bg-stone-100 dark:bg-stone-900 rounded-full overflow-hidden">
                <div className="h-full w-[94%] bg-linear-to-r from-orange-500 to-rose-500 rounded-full animate-pulse" />
              </div>

              {/* Badges unlocked */}
              <div className="pt-2 border-t border-stone-100 dark:border-stone-900">
                <span className="text-[9px] font-mono text-stone-400 block pb-2 uppercase font-bold">Earned Badges & Milestones</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                    🏅 VIP Chimes
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                    💎 Extreme Spec
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                    🛡️ Veteran Care
                  </span>
                </div>
              </div>
            </div>

            {/* Daily rewards section */}
            <div className="p-4 rounded-2xl bg-orange-600/5 border border-orange-500/20 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-stone-900 dark:text-white flex items-center gap-1">
                  Daily Check-in Chimes
                </h4>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 pt-0.5">
                  Secure your 50 Loyalty Reward chimes right now. Synced instantly.
                </p>
              </div>
              <button
                onClick={claimDailyRewards}
                disabled={dailyClaimed}
                className={`px-4 py-2 rounded-xl font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                  dailyClaimed 
                    ? 'bg-stone-200 dark:bg-stone-800 text-stone-400 cursor-not-allowed' 
                    : 'bg-orange-600 hover:bg-orange-500 text-white shadow-md'
                }`}
              >
                {dailyClaimed ? 'Secured' : 'Claim'}
              </button>
            </div>

            {/* LUCKY SPIN WHEEL */}
            <div className="p-4 rounded-2xl bg-white dark:bg-stone-950 border border-stone-250 dark:border-stone-850 space-y-4 text-center">
              <div>
                <h4 className="font-display font-bold text-stone-900 dark:text-white flex items-center justify-center gap-1.5">
                  <RefreshCw size={14} className="text-pink-500 animate-spin-slow" />
                  Spin & Win Extreme Wheel
                </h4>
                <p className="text-[11px] text-stone-400">
                  Spin our high-density reward calibration matrix to win coupon drops & mystery boxes.
                </p>
              </div>

              {/* Visual Spin Wheel */}
              <div className="relative mx-auto w-40 h-40 rounded-full border-4 border-stone-900 dark:border-stone-800 flex items-center justify-center overflow-hidden shadow-lg shadow-pink-500/10">
                {/* Pointer */}
                <div className="absolute top-0 z-20 w-3 h-3 bg-red-500 rounded-full transform -translate-y-1" />
                
                {/* Inner Wheel Graphics */}
                <div 
                  className="w-full h-full rounded-full bg-linear-to-tr from-orange-500 via-pink-500 to-indigo-600 flex items-center justify-center transition-transform duration-[3500ms] cubic-bezier(0.15, 0.85, 0.35, 1)"
                  style={{ transform: `rotate(${spinDeg}deg)` }}
                >
                  <div className="w-32 h-32 rounded-full bg-stone-900 dark:bg-stone-950 text-white/90 font-mono text-[7px] flex items-center justify-center p-2 text-center font-bold">
                    WIN COINS<br/>•<br/>MYSTERY BOX<br/>•<br/>GIFT CARDS<br/>•<br/>XP BOOSTS
                  </div>
                </div>
              </div>

              {/* Spin Result Display */}
              {spinResult && (
                <div className="p-2.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold rounded-xl animate-bounce">
                  ✨ SPIN SUCCESS: {spinResult}!
                </div>
              )}

              <button
                onClick={spinLuckyWheel}
                disabled={isSpinning}
                className="w-full py-2.5 bg-linear-to-r from-orange-600 to-pink-500 hover:from-orange-500 hover:to-pink-400 text-white font-bold text-[11px] uppercase tracking-wider rounded-xl cursor-pointer"
              >
                {isSpinning ? 'Synchronizing matrix...' : 'Activate Spin Sweep'}
              </button>
            </div>

            {/* DECRYPTER SCRATCH CARD */}
            <div className="p-4 rounded-2xl bg-white dark:bg-stone-950 border border-stone-250 dark:border-stone-850 space-y-3 text-center">
              <div>
                <h4 className="font-display font-bold text-stone-900 dark:text-white flex items-center justify-center gap-1.5">
                  <Gift size={14} className="text-orange-500" />
                  Acoustic Decrypter Scratch Card
                </h4>
                <p className="text-[11px] text-stone-400">
                  Click to rub and decrypt our encrypted hardware promo voucher matrix!
                </p>
              </div>

              {/* Scratch Field Area */}
              <div 
                onClick={revealScratchCard}
                className={`mx-auto w-full h-24 rounded-xl border border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${
                  isScratched 
                    ? 'bg-emerald-500/5 border-emerald-500/20' 
                    : 'bg-stone-200 dark:bg-stone-900 border-stone-300 hover:bg-stone-300 dark:hover:bg-stone-850'
                }`}
              >
                {isScratched ? (
                  <div className="space-y-1.5 text-center p-4">
                    <span className="text-[9px] font-mono text-emerald-500 font-bold uppercase tracking-wider block">Decryption Successful</span>
                    <span className="font-mono text-xs font-black text-stone-900 dark:text-white block">{scratchReward}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); resetScratchCard(); }}
                      className="text-[9px] text-stone-500 hover:underline flex items-center justify-center gap-1 mx-auto mt-1"
                    >
                      <RotateCcw size={8} /> Try another card
                    </button>
                  </div>
                ) : (
                  <div className="text-center p-4 space-y-1">
                    <span className="text-xl">🎟️</span>
                    <span className="font-mono font-bold text-[9px] uppercase text-stone-500 dark:text-stone-400 block tracking-wider animate-pulse">Rub here to decrypt</span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* INTELLIGENT CONTEXTUAL POPUPS AND ALERTS   */}
      {/* ========================================== */}
      {activePopup && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setActivePopup(null)} />
          
          <div className="relative bg-white dark:bg-stone-950 p-6 sm:p-8 rounded-3xl border border-stone-300 dark:border-stone-800 shadow-2xl max-w-md w-full mx-4 text-left space-y-5 animate-scale-up-celebrate text-xs">
            
            <button 
              onClick={() => { soundEngine.play('click'); setActivePopup(null); }}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 p-1 rounded-lg"
            >
              <X size={16} />
            </button>

            {/* POPUP 1: WELCOME INTENT */}
            {activePopup === 'welcome' && (
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-orange-600/10 text-orange-500 flex items-center justify-center">
                  <Sparkles size={24} className="animate-pulse" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-orange-500 font-bold uppercase tracking-widest block">SUNSET WELCOME PACK</span>
                  <h3 className="font-display font-black text-xl text-stone-900 dark:text-white">Secure Sanskriti VIP benefits!</h3>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-light">
                    Join our premier ecosystem today. Unlock automatic B2B shipping privileges, direct line calibrations, and early access notifications.
                  </p>
                </div>
                <div className="p-3 bg-stone-100 dark:bg-stone-900 rounded-xl flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[8px] font-mono text-stone-500 uppercase block">WELCOMER PROMO</span>
                    <span className="font-mono font-bold text-xs">WELCOMER10</span>
                  </div>
                  <button 
                    onClick={() => { applyCouponCode('WELCOME10'); soundEngine.play('achievement'); setActivePopup(null); }}
                    className="px-3.5 py-1.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg uppercase tracking-wider text-[10px]"
                  >
                    Apply (10% off)
                  </button>
                </div>
              </div>
            )}

            {/* POPUP 2: EXIT INTENT POPUP */}
            {activePopup === 'exit_intent' && (
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-rose-600/10 text-rose-500 flex items-center justify-center">
                  <TrendingDown size={24} className="animate-bounce" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-rose-500 font-bold uppercase tracking-widest block font-sans">WAIT! EXCLUSIVE CART OFFER DETECTED</span>
                  <h3 className="font-display font-black text-xl text-stone-900 dark:text-white">Do not miss the Calibrator Suite!</h3>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-light">
                    Apply code <strong className="font-mono text-orange-500">SUNSET50</strong> right now to shave an extreme <strong>$50 flat</strong> off your active cart amplitude check!
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => { applyCouponCode('SUNSET50'); soundEngine.play('success'); setActivePopup(null); }}
                    className="flex-1 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-[10px] uppercase cursor-pointer"
                  >
                    Inject Coupon
                  </button>
                  <button 
                    onClick={() => setActivePopup(null)}
                    className="px-4 py-2 border border-stone-300 text-stone-700 dark:text-stone-300 rounded-xl text-[10px] uppercase cursor-pointer"
                  >
                    No thanks
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}

// PRINT CSS STYLE SHEET FOR INVOICING UTILITIES
export const printUtilityCss = `
  @media print {
    body * {
      visibility: hidden;
    }
    #invoice-print-area, #invoice-print-area * {
      visibility: visible;
    }
    #invoice-print-area {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      background: white !important;
      color: black !important;
      font-size: 11px !important;
      padding: 20px !important;
    }
    .no-print {
      display: none !important;
    }
  }
`;
