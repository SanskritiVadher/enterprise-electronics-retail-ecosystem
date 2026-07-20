/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Award, Coins, HelpCircle, CheckCircle, Package } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

export type CelebrationType = 
  | 'order_placed' 
  | 'payment_success' 
  | 'review_submitted' 
  | 'coupon_applied' 
  | 'reward_unlocked' 
  | 'milestone_reached'
  | 'revenue_goal'
  | 'inventory_restocked'
  | 'campaign_success';

interface ActiveCelebration {
  id: string;
  type: CelebrationType;
  title: string;
  subtitle: string;
}

// Global emitter helper so any component can trigger celebrations easily
export function triggerCelebration(type: CelebrationType, title: string, subtitle: string) {
  const event = new CustomEvent('sunset-celebration', {
    detail: { type, title, subtitle }
  });
  window.dispatchEvent(event);
}

export function Celebrations() {
  const { play } = useSound();
  const [active, setActive] = useState<ActiveCelebration | null>(null);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string; size: number; delay: number; speedY: number; speedX: number; type: 'star' | 'coin' | 'balloon' | 'ribbon' }[]>([]);

  useEffect(() => {
    const handleTrigger = (e: Event) => {
      const detail = (e as CustomEvent).detail as { type: CelebrationType; title: string; subtitle: string };
      const id = Math.random().toString();
      
      // Play suitable sound
      if (['order_placed', 'payment_success', 'reward_unlocked', 'milestone_reached', 'revenue_goal'].includes(detail.type)) {
        play('achievement');
      } else if (detail.type === 'coupon_applied') {
        play('success');
      } else {
        play('notification');
      }

      setActive({ id, type: detail.type, title: detail.title, subtitle: detail.subtitle });

      // Generate colorful celebration particles
      const newParticles = Array.from({ length: 60 }).map((_, idx) => {
        const colors = ['#f97316', '#ec4899', '#3b82f6', '#10b981', '#eab308', '#a855f7', '#f43f5e'];
        const types: ('star' | 'coin' | 'balloon' | 'ribbon')[] = ['star', 'ribbon'];
        if (['reward_unlocked', 'milestone_reached', 'revenue_goal'].includes(detail.type)) {
          types.push('coin');
        }
        if (detail.type === 'order_placed' || detail.type === 'campaign_success') {
          types.push('balloon');
        }
        
        return {
          id: idx,
          x: 20 + Math.random() * 60, // percentage from left
          y: 100, // start from bottom
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 8 + Math.random() * 16,
          delay: Math.random() * 0.4,
          speedY: 4 + Math.random() * 6,
          speedX: -2 + Math.random() * 4,
          type: types[Math.floor(Math.random() * types.length)]
        };
      });
      setParticles(newParticles);

      // Auto clear after 4.5 seconds
      const timer = setTimeout(() => {
        setActive(null);
        setParticles([]);
      }, 4500);

      return () => clearTimeout(timer);
    };

    window.addEventListener('sunset-celebration', handleTrigger);
    return () => window.removeEventListener('sunset-celebration', handleTrigger);
  }, [play]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden flex items-center justify-center">
      {/* Dark overlay with dynamic backdrop blur */}
      <div className="absolute inset-0 bg-neutral-950/40 backdrop-blur-xs animate-fade-in duration-300" />

      {/* Bursting Aurora Background */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-radial-gradient from-orange-500/20 via-hotpink/10 to-transparent blur-3xl animate-pulse" />

      {/* Floating Particles Stage */}
      <div className="absolute inset-0">
        {particles.map((p) => {
          if (p.type === 'balloon') {
            return (
              <div
                key={p.id}
                className="absolute text-2xl animate-float-up"
                style={{
                  left: `${p.x}%`,
                  bottom: '0%',
                  color: p.color,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${4 + Math.random() * 3}s`,
                  transform: `translateX(${p.speedX * 10}px)`,
                }}
              >
                🎈
              </div>
            );
          }
          if (p.type === 'coin') {
            return (
              <div
                key={p.id}
                className="absolute rounded-full bg-amber-400 border border-amber-500 flex items-center justify-center font-bold text-amber-950 text-[10px] animate-spin-slow shadow-md"
                style={{
                  left: `${p.x}%`,
                  bottom: `${100 - (p.speedY * 15)}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: `${p.delay}s`,
                  transform: `translate(${p.speedX * 40}px, -20px)`,
                  transition: 'all 3s cubic-bezier(0.25, 1, 0.5, 1)'
                }}
              >
                $
              </div>
            );
          }
          if (p.type === 'ribbon') {
            return (
              <div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  left: `${p.x}%`,
                  top: `${Math.random() * 80}%`,
                  width: `${p.size * 1.5}px`,
                  height: `${p.size / 3}px`,
                  backgroundColor: p.color,
                  transform: `rotate(${Math.random() * 360}deg)`,
                  opacity: 0.8,
                  animation: `ping ${1 + Math.random() * 2}s infinite`
                }}
              />
            );
          }
          return (
            <div
              key={p.id}
              className="absolute animate-bounce"
              style={{
                left: `${p.x}%`,
                top: `${20 + Math.random() * 60}%`,
                color: p.color,
                fontSize: `${p.size}px`,
                transform: `rotate(${Math.random() * 360}deg)`,
                animationDelay: `${p.delay}s`
              }}
            >
              ★
            </div>
          );
        })}
      </div>

      {/* Main Celebration Dialog */}
      <div className="relative pointer-events-auto max-w-md w-full mx-4 p-8 rounded-3xl border border-stone-200/80 dark:border-stone-800 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-2xl shadow-2xl text-center space-y-6 animate-scale-up-celebrate">
        {/* Animated icon wrap */}
        <div className="mx-auto w-20 h-20 rounded-2xl bg-linear-to-tr from-orange-500 to-hotpink p-0.5 flex items-center justify-center shadow-lg shadow-orange-500/20 relative group">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-orange-500 to-hotpink opacity-30 blur-md group-hover:opacity-50 transition-all" />
          <div className="w-full h-full bg-white dark:bg-neutral-900 rounded-xl flex items-center justify-center text-orange-500">
            {['reward_unlocked', 'milestone_reached', 'revenue_goal'].includes(active.type) ? (
              <Award size={40} className="animate-bounce" />
            ) : ['order_placed', 'payment_success'].includes(active.type) ? (
              <Coins size={40} className="animate-pulse" />
            ) : (
              <Sparkles size={40} className="animate-spin-slow" />
            )}
          </div>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold text-orange-500 dark:text-orange-400 uppercase tracking-widest block">
            {active.type.replace('_', ' ')}
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-stone-900 dark:text-white tracking-tight leading-none">
            {active.title}
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
            {active.subtitle}
          </p>
        </div>

        {/* Decorative micro confetti particles in box */}
        <div className="flex justify-center gap-1.5 pt-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping" />
          <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-ping delay-100" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping delay-200" />
          <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-ping delay-300" />
        </div>

        {/* Dismiss Button */}
        <button
          onClick={() => { play('click'); setActive(null); }}
          className="w-full py-3 bg-linear-to-r from-orange-600 to-hotpink hover:from-orange-500 hover:to-pink-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all duration-300 shadow-md active:scale-95"
        >
          Acknowledge & Calibrate
        </button>
      </div>
    </div>
  );
}
