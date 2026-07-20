/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SoundType, SoundPreferences } from '../types';

class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private prefs: SoundPreferences = { muted: false, volume: 0.5 };

  constructor() {
    // Lazy initialisation to prevent autoplay restrictions
  }

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setPreferences(prefs: SoundPreferences) {
    this.prefs = { ...prefs };
  }

  private createOscillator(
    ctx: AudioContext,
    type: OscillatorType,
    freq: number,
    duration: number,
    gainStart: number,
    gainEnd: number = 0.0001
  ) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gainNode.gain.setValueAtTime(gainStart * this.prefs.volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(gainEnd * this.prefs.volume, ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    return { osc, gainNode };
  }

  public play(type: SoundType) {
    if (this.prefs.muted || this.prefs.volume <= 0) return;

    const ctx = this.initContext();
    if (!ctx) return;

    switch (type) {
      case 'click': {
        const { osc } = this.createOscillator(ctx, 'sine', 1000, 0.08, 0.15);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
        break;
      }

      case 'hover': {
        const { osc } = this.createOscillator(ctx, 'triangle', 450, 0.04, 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
        break;
      }

      case 'notification': {
        // Double-ping (C6 - 1046.5Hz)
        const now = ctx.currentTime;
        const playPing = (delay: number) => {
          const oscNode = ctx.createOscillator();
          const gainNode = ctx.createGain();
          oscNode.type = 'sine';
          oscNode.frequency.setValueAtTime(1046.5, now + delay);
          gainNode.gain.setValueAtTime(0, now + delay);
          gainNode.gain.linearRampToValueAtTime(0.12 * this.prefs.volume, now + delay + 0.01);
          gainNode.gain.exponentialRampToValueAtTime(0.0001 * this.prefs.volume, now + delay + 0.25);
          oscNode.connect(gainNode);
          gainNode.connect(ctx.destination);
          oscNode.start(now + delay);
          oscNode.stop(now + delay + 0.25);
        };
        playPing(0);
        playPing(0.12);
        break;
      }

      case 'success': {
        // Sweet major arpeggio sweep (C5 -> E5 -> G5 -> C6)
        const now = ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, index) => {
          const delay = index * 0.06;
          const oscNode = ctx.createOscillator();
          const gainNode = ctx.createGain();
          oscNode.type = 'sine';
          oscNode.frequency.setValueAtTime(freq, now + delay);
          gainNode.gain.setValueAtTime(0, now + delay);
          gainNode.gain.linearRampToValueAtTime(0.1 * this.prefs.volume, now + delay + 0.01);
          gainNode.gain.exponentialRampToValueAtTime(0.0001 * this.prefs.volume, now + delay + 0.35);
          oscNode.connect(gainNode);
          gainNode.connect(ctx.destination);
          oscNode.start(now + delay);
          oscNode.stop(now + delay + 0.35);
        });
        break;
      }

      case 'checkout': {
        // High metal ping (cash register ring) using bandpass/highpass characteristics
        const now = ctx.currentTime;
        // Chime oscillators
        const freqs = [1500, 1850, 2200];
        freqs.forEach((freq) => {
          const oscNode = ctx.createOscillator();
          const gainNode = ctx.createGain();
          oscNode.type = 'sine';
          oscNode.frequency.setValueAtTime(freq, now);
          gainNode.gain.setValueAtTime(0.08 * this.prefs.volume, now);
          gainNode.gain.exponentialRampToValueAtTime(0.0001 * this.prefs.volume, now + 0.5);
          oscNode.connect(gainNode);
          gainNode.connect(ctx.destination);
          oscNode.start(now);
          oscNode.stop(now + 0.5);
        });
        // Low register coin clink drop
        const baseOsc = ctx.createOscillator();
        const baseGain = ctx.createGain();
        baseOsc.type = 'triangle';
        baseOsc.frequency.setValueAtTime(400, now + 0.05);
        baseOsc.frequency.exponentialRampToValueAtTime(650, now + 0.2);
        baseGain.gain.setValueAtTime(0, now);
        baseGain.gain.linearRampToValueAtTime(0.12 * this.prefs.volume, now + 0.05);
        baseGain.gain.exponentialRampToValueAtTime(0.0001 * this.prefs.volume, now + 0.3);
        baseOsc.connect(baseGain);
        baseGain.connect(ctx.destination);
        baseOsc.start(now + 0.05);
        baseOsc.stop(now + 0.3);
        break;
      }

      case 'achievement': {
        // Grand electronic major 7th chord sweep with a dynamic filter
        const now = ctx.currentTime;
        const rootFreqs = [261.63, 329.63, 392.00, 493.88, 523.25]; // C4, E4, G4, B4, C5
        rootFreqs.forEach((freq, idx) => {
          const delay = idx * 0.05;
          const oscNode = ctx.createOscillator();
          const gainNode = ctx.createGain();
          
          // Mix standard sine & warm triangle waves
          oscNode.type = idx % 2 === 0 ? 'sine' : 'triangle';
          oscNode.frequency.setValueAtTime(freq, now + delay);
          oscNode.frequency.exponentialRampToValueAtTime(freq * 2, now + delay + 0.6); // octaved rise
          
          gainNode.gain.setValueAtTime(0, now + delay);
          gainNode.gain.linearRampToValueAtTime(0.06 * this.prefs.volume, now + delay + 0.02);
          gainNode.gain.exponentialRampToValueAtTime(0.0001 * this.prefs.volume, now + delay + 0.8);
          
          oscNode.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          oscNode.start(now + delay);
          oscNode.stop(now + delay + 0.8);
        });
        break;
      }

      case 'warning': {
        // Harsh industrial alert buzz
        const now = ctx.currentTime;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(120, now);
        osc1.frequency.linearRampToValueAtTime(150, now + 0.15);
        osc1.frequency.linearRampToValueAtTime(120, now + 0.3);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(125, now); // subtle detune
        osc2.frequency.linearRampToValueAtTime(155, now + 0.15);
        osc2.frequency.linearRampToValueAtTime(125, now + 0.3);

        gainNode.gain.setValueAtTime(0.15 * this.prefs.volume, now);
        gainNode.gain.exponentialRampToValueAtTime(0.0001 * this.prefs.volume, now + 0.3);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.3);
        osc2.stop(now + 0.3);
        break;
      }
    }
  }
}

export const soundEngine = new SoundSynthesizer();
