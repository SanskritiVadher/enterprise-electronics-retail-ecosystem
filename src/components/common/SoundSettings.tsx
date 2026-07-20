/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, Music, AlertTriangle, CheckCircle, BellRing } from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';

export function SoundSettings() {
  const { soundPreferences, updateSoundPreferences } = useCore();
  const { play } = useSound();
  const [open, setOpen] = useState(false);

  const toggleMute = () => {
    updateSoundPreferences({ muted: !soundPreferences.muted });
    play(!soundPreferences.muted ? 'success' : 'click');
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    updateSoundPreferences({ volume: vol });
  };

  return (
    <div className="relative" id="sound-control-root">
      <button
        id="btn-sound-panel-toggle"
        onClick={() => setOpen(!open)}
        className="p-2.5 rounded-xl border transition-all relative flex items-center justify-center cursor-pointer active:scale-95 bg-white border-stone-200 text-stone-700 hover:bg-stone-50 dark:bg-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:bg-stone-800/80"
        title="Synthesizer Settings"
      >
        {soundPreferences.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        {!soundPreferences.muted && soundPreferences.volume > 0 && (
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping" />
        )}
      </button>

      {open && (
        <>
          {/* Backdrop for closing */}
          <div 
            id="sound-panel-backdrop"
            className="fixed inset-0 z-40" 
            onClick={() => setOpen(false)} 
          />
          
          <div
            id="sound-control-panel"
            className="absolute right-0 mt-3 w-72 bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800/80 rounded-2xl p-4 shadow-xl z-50 animate-in fade-in slide-in-from-top-3 duration-200"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-100 dark:border-stone-800/60">
              <span className="font-display font-medium text-sm text-stone-800 dark:text-stone-100">
                Acoustic Synth Config
              </span>
              <button
                id="btn-sound-mute-toggle"
                onClick={toggleMute}
                className={`p-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  soundPreferences.muted
                    ? 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20'
                    : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                }`}
              >
                {soundPreferences.muted ? 'Muted' : 'Sound Active'}
              </button>
            </div>

            <div className="space-y-4">
              {/* Volume Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-stone-500 dark:text-stone-400 font-mono">
                  <span>Engine Volume</span>
                  <span>{Math.round(soundPreferences.volume * 100)}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <VolumeX size={14} className="text-stone-400" />
                  <input
                    id="slider-sound-volume"
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={soundPreferences.volume}
                    onChange={handleVolumeChange}
                    disabled={soundPreferences.muted}
                    className="w-full h-1 bg-stone-100 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-orange-500 disabled:opacity-40"
                  />
                  <Volume2 size={14} className="text-stone-400" />
                </div>
              </div>

              {/* Sound test sandbox */}
              <div className="space-y-2">
                <span className="block text-xs font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider font-mono">
                  Audio Vector Test
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="btn-test-chime"
                    onClick={() => play('success')}
                    disabled={soundPreferences.muted}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-100 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900 transition-all cursor-pointer disabled:opacity-40"
                  >
                    <CheckCircle size={12} className="text-emerald-500" />
                    Chime
                  </button>
                  <button
                    id="btn-test-ping"
                    onClick={() => play('notification')}
                    disabled={soundPreferences.muted}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-100 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900 transition-all cursor-pointer disabled:opacity-40"
                  >
                    <BellRing size={12} className="text-orange-500" />
                    Notification
                  </button>
                  <button
                    id="btn-test-checkout"
                    onClick={() => play('checkout')}
                    disabled={soundPreferences.muted}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-100 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900 transition-all cursor-pointer disabled:opacity-40"
                  >
                    <Music size={12} className="text-pink-500" />
                    Checkout
                  </button>
                  <button
                    id="btn-test-fanfare"
                    onClick={() => play('achievement')}
                    disabled={soundPreferences.muted}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-100 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900 transition-all cursor-pointer disabled:opacity-40"
                  >
                    <Sparkles size={12} className="text-yellow-500" />
                    Achievement
                  </button>
                  <button
                    id="btn-test-buzz"
                    onClick={() => play('warning')}
                    disabled={soundPreferences.muted}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-100 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900 transition-all col-span-2 justify-center cursor-pointer disabled:opacity-40"
                  >
                    <AlertTriangle size={12} className="text-rose-500" />
                    Harsh Buzzer Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
