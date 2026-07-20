/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  LayoutDashboard, 
  Columns, 
  GripVertical, 
  Sparkles,
  RefreshCw,
  Terminal
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';

interface SplitScreenLayoutProps {
  leftChildren: React.ReactNode;
  rightChildren: React.ReactNode;
}

export function SplitScreenLayout({ leftChildren, rightChildren }: SplitScreenLayoutProps) {
  const { layoutMode, setLayoutMode, systemLogs, demoActive, setDemoActive, demoStats } = useCore();
  const { play, hoverProps } = useSound();
  
  // Draggable slider width state (percentage of left panel)
  const [leftWidth, setLeftWidth] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('premium_split_percentage');
      return stored ? parseFloat(stored) : 50;
    } catch {
      return 50;
    }
  });

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Sync dragging state for smooth cursor feedback
  useEffect(() => {
    if (isDragging) {
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
    return () => {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging]);

  // Handle Dragging calculations
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
      
      const containerRect = containerRef.current.getBoundingClientRect();
      const mouseX = e.clientX - containerRect.left;
      const calculatedPercentage = (mouseX / containerRect.width) * 100;
      
      // Constrain partition width between 20% and 80%
      const constrained = Math.max(20, Math.min(80, calculatedPercentage));
      setLeftWidth(constrained);
      
      try {
        localStorage.setItem('premium_split_percentage', constrained.toFixed(2));
      } catch {}
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        play('click');
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, play]);

  return (
    <div 
      id="split-screen-root-container"
      ref={containerRef}
      className="relative w-full h-screen flex flex-col overflow-hidden bg-stone-900"
    >
      {/* FLOATING WORKSPACE CONTROL CENTER BAR */}
      <div 
        id="split-workspace-floating-bar"
        className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2 rounded-2xl bg-stone-950/90 border border-stone-800/80 backdrop-blur-2xl shadow-2xl shadow-black/60 scale-95 md:scale-100 transition-transform hover:scale-102"
      >
        <div className="flex items-center gap-1.5 mr-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[9px] font-bold tracking-widest text-stone-400 uppercase">
            Workspace Hub
          </span>
        </div>

        {/* Segmented Controller Toggles */}
        <div className="flex items-center p-0.5 bg-stone-900/60 rounded-xl border border-stone-800/40">
          {/* Option 1: Customer View Only */}
          <button
            id="workspace-btn-customer"
            onClick={() => { setLayoutMode('store'); play('click'); }}
            {...hoverProps}
            title="Switch to Customer Storefront view"
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
              layoutMode === 'store'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <ShoppingBag size={11} />
            <span>Storefront Only</span>
          </button>

          {/* Option 2: Split View (Default) */}
          <button
            id="workspace-btn-split"
            onClick={() => { setLayoutMode('split'); play('click'); }}
            {...hoverProps}
            title="Switch to Live Split Workspace"
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
              layoutMode === 'split'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Columns size={11} />
            <span>Split View</span>
          </button>

          {/* Option 3: Dashboard View Only */}
          <button
            id="workspace-btn-dashboard"
            onClick={() => { setLayoutMode('dashboard'); play('click'); }}
            {...hoverProps}
            title="Switch to ERP Dashboard view"
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
              layoutMode === 'dashboard'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <LayoutDashboard size={11} />
            <span>Dashboard Only</span>
          </button>
        </div>

        <div className="h-4 w-px bg-stone-800" />

        {/* Demo Stream Activator */}
        <button
          id="workspace-btn-demo"
          onClick={() => { setDemoActive(!demoActive); play('achievement'); }}
          {...hoverProps}
          className={`px-2.5 py-1.5 rounded-xl font-mono text-[9px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
            demoActive 
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
              : 'bg-stone-900 text-stone-500 hover:text-stone-300'
          }`}
          title="Simulate live user transactions, orders, and reviews in real-time"
        >
          <RefreshCw size={10} className={demoActive ? 'animate-spin-slow' : ''} />
          <span>{demoActive ? 'DEMO ONLINE' : 'SIMULATE STREAM'}</span>
        </button>

        {demoActive && (
          <div className="hidden lg:flex items-center gap-2 px-2 py-1 bg-emerald-500/5 rounded-lg text-[8px] font-mono text-emerald-500">
            <span>Rev: ${demoStats.totalRevenue.toLocaleString()}</span>
            <span className="opacity-40">|</span>
            <span>Ords: {demoStats.ordersToday}</span>
          </div>
        )}
      </div>

      {/* DRAGGABLE DOUBLE VIEWPORT LAYOUT */}
      <div 
        id="split-workspace-viewports"
        className="flex-1 w-full flex h-full relative"
      >
        {/* LEFT COLUMN: CUSTOMER STOREFRONT */}
        <div 
          id="left-split-viewport"
          style={{ width: `${leftWidth}%` }}
          className="h-full flex flex-col relative overflow-hidden transition-all duration-75 border-r border-stone-800 bg-stone-50"
        >
          <div className="w-full h-full overflow-y-auto">
            {leftChildren}
          </div>
          {/* Highlight mask on drag */}
          {isDragging && (
            <div className="absolute inset-0 bg-transparent pointer-events-auto z-40 cursor-col-resize" />
          )}
        </div>

        {/* DRAGGABLE DIVIDER VERTICAL BAR */}
        <div
          id="split-screen-divider-handle"
          onMouseDown={() => setIsDragging(true)}
          className={`absolute h-full z-40 top-0 -ml-[6px] w-[12px] flex items-center justify-center cursor-col-resize transition-colors select-none group ${
            isDragging ? 'bg-orange-600' : 'bg-stone-900/80 hover:bg-orange-500/60'
          }`}
          style={{ left: `${leftWidth}%` }}
        >
          {/* Physical grab node */}
          <div className="w-[18px] h-10 rounded-lg bg-stone-950 border border-stone-800 flex items-center justify-center text-stone-400 group-hover:text-white shadow-xl shadow-black/85 transition-colors">
            <GripVertical size={10} />
          </div>
        </div>

        {/* RIGHT COLUMN: ADMINISTRATIVE OWNER DASHBOARD */}
        <div 
          id="right-split-viewport"
          style={{ width: `${100 - leftWidth}%` }}
          className="h-full flex flex-col relative overflow-hidden bg-neutral-950"
        >
          <div className="w-full h-full overflow-y-auto">
            {rightChildren}
          </div>
          {/* Highlight mask on drag */}
          {isDragging && (
            <div className="absolute inset-0 bg-transparent pointer-events-auto z-40 cursor-col-resize" />
          )}
        </div>
      </div>
    </div>
  );
}
