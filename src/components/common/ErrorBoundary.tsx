/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RefreshCw, Trash2 } from 'lucide-react';
import { soundEngine } from '../../lib/soundEngine';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Core Exception caught by Boundary:', error, errorInfo);
    try {
      soundEngine.play('warning');
    } catch {}
  }

  private handleReset = () => {
    try {
      soundEngine.play('click');
    } catch {}
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  private handleClearStorage = () => {
    try {
      soundEngine.play('click');
      localStorage.clear();
      sessionStorage.clear();
    } catch {}
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div 
          id="critical-error-screen"
          className="min-h-screen flex items-center justify-center bg-stone-900 text-stone-100 p-6 font-sans relative overflow-hidden selection:bg-rose-500 selection:text-white"
        >
          {/* Ambient error glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-900/20 blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-md w-full bg-stone-950/80 border border-rose-900/30 rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative z-10 text-center">
            <div className="mx-auto w-16 h-16 bg-rose-950/40 border border-rose-500/30 text-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg animate-pulse">
              <AlertOctagon size={32} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight font-display text-white mb-2">
              Ecosystem Interruption
            </h1>
            <p className="text-stone-400 text-sm mb-6 leading-relaxed">
              An unexpected runtime error occurred within the micro-kernel. Diagnostic details have been outputted to the developer console.
            </p>

            {this.state.error && (
              <div className="bg-stone-900/70 border border-stone-800 rounded-xl p-4 text-left font-mono text-xs text-rose-300 mb-6 max-h-36 overflow-auto custom-scrollbar leading-relaxed break-all">
                <span className="text-stone-500 font-semibold">[EXCEPTION] </span>
                {this.state.error.toString()}
              </div>
            )}

            <div className="flex flex-col gap-3">
              <button
                id="btn-error-reload"
                onClick={this.handleReset}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-medium text-sm transition-all shadow-md active:scale-[0.98] cursor-pointer"
              >
                <RefreshCw size={16} className="animate-spin-slow" />
                Reload Application Environment
              </button>

              <button
                id="btn-error-clear"
                onClick={this.handleClearStorage}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 text-sm font-medium transition-all active:scale-[0.98] cursor-pointer"
              >
                <Trash2 size={16} />
                Reset System State Storage
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
