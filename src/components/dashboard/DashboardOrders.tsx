/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ShoppingBag, 
  ChevronRight, 
  Truck, 
  Package, 
  MapPin, 
  CreditCard, 
  Calendar,
  AlertCircle,
  TrendingUp,
  RotateCcw
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { GlassCard } from '../ui/Cards';
import { Order } from '../../types';

export function DashboardOrders() {
  const { orders, updateOrderStatus, addSystemLog, addNotification } = useCore();
  const { play } = useSound();

  // Kanban lanes definition
  const LANES: { status: Order['status']; label: string; color: string; desc: string }[] = [
    { status: 'pending', label: 'Escrow Pending', color: 'border-t-amber-500', desc: 'Awaiting ledger checks' },
    { status: 'confirmed', label: 'Payment Confirmed', color: 'border-t-blue-500', desc: 'Verified and authorized' },
    { status: 'packed', label: 'Thermal Packed', color: 'border-t-purple-500', desc: 'Sealed & drone assigned' },
    { status: 'shipped', label: 'Dispatched Logistics', color: 'border-t-sky-500', desc: 'Drone in spatial transit' },
    { status: 'delivered', label: 'Delivered', color: 'border-t-emerald-500', desc: 'Escrow funds unlocked' }
  ];

  // Helper to transition state
  const handleAdvanceStatus = (id: string, current: Order['status']) => {
    play('achievement');
    const orderIndex = LANES.findIndex(l => l.status === current);
    const nextLane = LANES[orderIndex + 1];
    if (nextLane) {
      updateOrderStatus(id, nextLane.status);
    }
  };

  const handleCancelOrder = (id: string) => {
    play('warning');
    updateOrderStatus(id, 'cancelled');
    addNotification('Order Cancelled', `Transaction ${id} aborted.`, 'warning');
    addSystemLog('Dashboard', 'warn', `Administrative abort issued on Order ID: ${id}`);
  };

  return (
    <div id="dashboard-orders-viewport" className="space-y-8 animate-fade-in pb-12 text-left">
      
      {/* Upper header */}
      <div className="border-b border-stone-200/50 dark:border-stone-850 pb-6">
        <h1 className="font-display font-bold text-3xl text-stone-900 dark:text-white tracking-tight">Logistics Fulfillment Pipeline</h1>
        <p className="text-xs text-stone-400 font-light mt-1">
          Monitor and advance active purchase orders across automated drone delivery lanes.
        </p>
      </div>

      {/* ========================================== */}
      {/* LOGISTICS KANBAN PIPELINE                  */}
      {/* ========================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {LANES.map(lane => {
          const laneOrders = orders.filter(o => o.status === lane.status);
          return (
            <div 
              key={lane.status} 
              className="p-3 rounded-2xl border border-stone-200/40 dark:border-stone-850/60 bg-stone-50/20 dark:bg-neutral-900/10 space-y-4 text-left flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Lane Header */}
                <div className={`p-2 rounded-xl border-t-2 bg-white dark:bg-stone-950/60 border border-stone-150 dark:border-stone-850/40 ${lane.color}`}>
                  <div className="flex justify-between items-center">
                    <h3 className="font-display font-bold text-xs text-stone-800 dark:text-white truncate">{lane.label}</h3>
                    <span className="font-mono text-[9px] text-orange-500 font-black">({laneOrders.length})</span>
                  </div>
                  <span className="text-[8px] font-mono text-stone-400 block pt-0.5 uppercase">{lane.desc}</span>
                </div>

                {/* Cards List */}
                <div className="space-y-3 max-h-128 overflow-y-auto custom-scrollbar">
                  {laneOrders.length === 0 ? (
                    <div className="text-center py-8 text-[10px] text-stone-400 font-light italic">No pending traces.</div>
                  ) : (
                    laneOrders.map(order => (
                      <GlassCard 
                        key={order.id} 
                        className="p-3 border-stone-200/60 dark:border-stone-850 hover:border-orange-500/20 transition-all space-y-3 text-left relative"
                      >
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-[9px] text-stone-400 font-bold">ID: {order.id}</span>
                          <span className="font-mono text-[10px] font-bold text-orange-500">${order.total}</span>
                        </div>

                        {/* Customer */}
                        <div>
                          <h4 className="text-[10px] font-bold text-stone-850 dark:text-white truncate">{order.customerName}</h4>
                          <span className="text-[8px] font-mono text-stone-400 block truncate">{order.shippingAddress.substring(0, 20)}...</span>
                        </div>

                        {/* Items list */}
                        <div className="space-y-0.5 text-[8px] font-mono text-stone-500">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="truncate">
                              ● {item.quantity}x {item.name}
                            </div>
                          ))}
                        </div>

                        {/* ADVANCE TRIGGERS */}
                        <div className="pt-2 border-t border-stone-100 dark:border-stone-900 flex justify-between gap-1">
                          {lane.status !== 'delivered' && (
                            <button
                              onClick={() => handleAdvanceStatus(order.id, lane.status)}
                              className="px-2 py-1 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 font-bold text-[9px] rounded-md hover:bg-stone-800 flex items-center gap-0.5 cursor-pointer flex-1 justify-center"
                            >
                              Advance
                              <ChevronRight size={10} />
                            </button>
                          )}
                          {['pending', 'confirmed'].includes(lane.status) && (
                            <button
                              onClick={() => handleCancelOrder(order.id)}
                              className="px-1.5 py-1 border border-stone-200 text-stone-400 hover:text-rose-500 rounded-md text-[9px] cursor-pointer"
                              title="Abort order"
                            >
                              Abort
                            </button>
                          )}
                        </div>
                      </GlassCard>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
