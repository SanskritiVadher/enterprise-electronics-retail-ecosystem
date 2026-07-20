/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Ticket, 
  MessageSquare, 
  UserCheck, 
  Trash2, 
  CheckCircle, 
  Plus, 
  Send,
  Star,
  Users
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { GlassCard } from '../ui/Cards';

export function DashboardCRM() {
  const { 
    supportTickets, 
    addTicketMessage, 
    reviews, 
    approveReview, 
    deleteProduct, // We'll just delete review locally on mock
    addNotification,
    addSystemLog,
    setReviews
  } = useCore();

  const { play } = useSound();

  // Selected tab: tickets, reviews
  const [activeTab, setActiveTab] = useState<'tickets' | 'reviews'>('tickets');

  // Selected active support ticket chat ID
  const [activeTktId, setActiveTktId] = useState<string | null>(supportTickets[0]?.id || null);
  const [responseMsg, setResponseMsg] = useState('');

  const handleSendResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!responseMsg.trim() || !activeTktId) return;
    play('success');
    addTicketMessage(activeTktId, responseMsg, 'agent');
    setResponseMsg('');
    addNotification('Support Message Dispatched', 'Acoustic calibration advice dispatched to customer viewport.', 'success');
  };

  const handleApproveReview = (id: string) => {
    play('achievement');
    approveReview(id);
  };

  const handleDeleteReview = (id: string) => {
    play('warning');
    setReviews(prev => prev.filter(r => r.id !== id));
    addNotification('Review Deleted', 'Discarded sub-optimal feedback record from active catalog.', 'warning');
    addSystemLog('CRM', 'warn', `Deleted Review ID: ${id}`);
  };

  return (
    <div id="dashboard-crm-viewport" className="space-y-8 animate-fade-in pb-12 text-left">
      
      {/* Header upper bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/50 dark:border-stone-850 pb-6">
        <div>
          <h1 className="font-display font-bold text-3xl text-stone-900 dark:text-white tracking-tight">Customer Relationship Center</h1>
          <p className="text-xs text-stone-400 font-light mt-1">
            Moderate catalog feedback and resolve incoming executive hardware calibration requests.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-stone-100 dark:bg-stone-950 p-1 rounded-xl border border-stone-200/40 dark:border-stone-800 shrink-0">
          <button
            onClick={() => { play('click'); setActiveTab('tickets'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase cursor-pointer ${
              activeTab === 'tickets' ? 'bg-white dark:bg-stone-900 text-orange-500 shadow-xs' : 'text-stone-400'
            }`}
          >
            Support Tickets
          </button>
          <button
            onClick={() => { play('click'); setActiveTab('reviews'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase cursor-pointer ${
              activeTab === 'reviews' ? 'bg-white dark:bg-stone-900 text-orange-500 shadow-xs' : 'text-stone-400'
            }`}
          >
            Review Moderation
          </button>
        </div>
      </div>

      {/* ========================================== */}
      {/* TAB 1: SUPPORT TICKETS & RESOLUTION CHAT   */}
      {/* ========================================== */}
      {activeTab === 'tickets' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left panel: incoming tickets list */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white uppercase tracking-wider">Incoming Tickets Queue</h3>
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
                    <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase ${
                      tkt.status === 'open' ? 'bg-orange-500/10 text-orange-500' : 'bg-stone-500/10 text-stone-500'
                    }`}>
                      {tkt.status}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-stone-800 dark:text-white truncate pt-1">{tkt.subject}</h4>
                  <span className="text-[8px] font-mono text-stone-400 block pt-1.5">Last updated: {tkt.lastUpdate}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Chat dialogue interface */}
          <div className="lg:col-span-2">
            {activeTktId ? (
              <GlassCard className="p-4 border-stone-200/60 dark:border-stone-850 flex flex-col h-112 justify-between">
                {/* Chat header */}
                <div className="pb-3 border-b border-stone-150 dark:border-stone-850 text-left">
                  <span className="font-mono text-[9px] font-bold text-orange-500 uppercase tracking-widest">Active calibration connection</span>
                  <h4 className="text-xs font-bold text-stone-800 dark:text-white pt-0.5">
                    {supportTickets.find(t => t.id === activeTktId)?.subject}
                  </h4>
                </div>

                {/* Messages scroll box */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar text-xs">
                  {supportTickets.find(t => t.id === activeTktId)?.messages.map((msg, i) => (
                    <div key={i} className={`flex gap-2 max-w-[80%] ${msg.sender === 'agent' ? 'ml-auto flex-row-reverse' : 'mr-auto text-left'}`}>
                      <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center font-bold text-[9px] ${
                        msg.sender === 'agent' ? 'bg-orange-600/10 text-orange-500' : 'bg-stone-100 dark:bg-stone-900 text-stone-500'
                      }`}>
                        {msg.sender === 'agent' ? 'A' : 'U'}
                      </div>
                      <div className="space-y-1">
                        <div className={`p-2.5 rounded-2xl ${
                          msg.sender === 'agent' 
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

                {/* Response dispatch input */}
                <form onSubmit={handleSendResponse} className="p-2 border-t border-stone-150 dark:border-stone-850 flex gap-2 pt-3">
                  <input
                    placeholder="Dispatch advice response..."
                    value={responseMsg}
                    onChange={(e) => setResponseMsg(e.target.value)}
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
              <div className="h-112 border border-stone-150 dark:border-stone-850 rounded-2xl flex items-center justify-center text-stone-400 text-xs">
                Select support ticket trace queue connection to commence resolution advice.
              </div>
            )}
          </div>

        </div>
      )}

      {/* ========================================== */}
      {/* TAB 2: REVIEWS PUBLIC MODERATION GRID       */}
      {/* ========================================== */}
      {activeTab === 'reviews' && (
        <section className="space-y-4">
          <h3 className="font-display font-bold text-sm text-stone-800 dark:text-white uppercase tracking-wider text-left">Public Feedback Moderation Queue</h3>
          
          {reviews.length === 0 ? (
            <div className="text-center py-12 text-stone-400 text-xs font-light">No verified reviews found inside active matrix.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map(rev => (
                <GlassCard 
                  key={rev.id} 
                  className="p-5 border-stone-200/60 dark:border-stone-850 flex flex-col justify-between text-left h-fit"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center pb-2.5 border-b border-stone-100 dark:border-stone-900/60">
                      <div>
                        <h4 className="text-xs font-bold text-stone-850 dark:text-white">{rev.author}</h4>
                        <span className="text-[9px] font-mono text-stone-400 uppercase">Product: {rev.productId.toUpperCase()}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${
                        rev.approved ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500 animate-pulse'
                      }`}>
                        {rev.approved ? 'Storefront Display' : 'Pending Moderation'}
                      </span>
                    </div>

                    <div className="flex text-amber-500 gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                    </div>

                    <p className="text-xs text-stone-500 dark:text-stone-400 font-light italic leading-relaxed">
                      "{rev.content}"
                    </p>
                  </div>

                  {/* Actions line */}
                  <div className="pt-4 mt-4 border-t border-stone-100 dark:border-stone-900 flex justify-between items-center">
                    <span className="text-[9px] font-mono text-stone-400">{rev.date}</span>
                    <div className="flex gap-1.5">
                      {!rev.approved && (
                        <button
                          onClick={() => handleApproveReview(rev.id)}
                          className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-bold rounded-lg flex items-center gap-1 cursor-pointer shadow-sm shadow-emerald-500/10"
                        >
                          <CheckCircle size={10} />
                          Approve
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteReview(rev.id)}
                        className="p-1.5 border border-stone-200 dark:border-stone-800 text-stone-400 hover:text-rose-500 rounded-lg cursor-pointer"
                        title="Discard review"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}
        </section>
      )}

    </div>
  );
}
