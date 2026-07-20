/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { useSound } from '../../hooks/useSound';
import { Eye, EyeOff, Search, Mic, Star } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  glass?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, leftIcon, rightIcon, type = 'text', glass = false, ...props }, ref) => {
    const { getHoverProps, play } = useSound();
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';
    const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
      <div className="w-full flex flex-col gap-1.5 font-sans">
        {label && (
          <label className="text-xs font-semibold text-stone-500 dark:text-stone-400 font-mono tracking-wider uppercase select-none">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 text-stone-400 pointer-events-none select-none">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            type={resolvedType}
            className={`w-full text-sm rounded-xl py-2.5 transition-all duration-300 outline-hidden border ${
              leftIcon ? 'pl-11' : 'pl-4'
            } ${rightIcon || isPassword ? 'pr-11' : 'pr-4'} ${
              glass
                ? 'bg-white/40 dark:bg-stone-950/40 backdrop-blur-md border-stone-200/50 dark:border-stone-800/60 focus:border-orange-500/80 focus:bg-white/60 dark:focus:bg-stone-950/60'
                : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 focus:border-orange-500 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500'
            } ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : 'focus:ring-2 focus:ring-orange-500/20'}`}
            onFocus={() => play('hover')}
            {...getHoverProps()}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              id="btn-password-visibility-toggle"
              onClick={() => {
                setShowPassword(!showPassword);
                play('click');
              }}
              className="absolute right-3.5 p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
          {!isPassword && rightIcon && (
            <div className="absolute right-3.5 text-stone-400">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <span className="text-[11px] font-medium text-rose-500 mt-0.5 select-none font-mono">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

// OTP PIN Input Component
export interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
}

export const OTPInput: React.FC<OTPInputProps> = ({ length = 4, value, onChange, error, label }) => {
  const { play } = useSound();
  const inputRefs = useRef<HTMLInputElement[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    if (!val) return;

    const newValue = value.split('');
    newValue[idx] = val[val.length - 1];
    const joinedValue = newValue.join('');
    onChange(joinedValue);

    // Focus next box
    if (idx < length - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
    play('click');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === 'Backspace') {
      const newValue = value.split('');
      newValue[idx] = '';
      onChange(newValue.join(''));

      if (idx > 0) {
        inputRefs.current[idx - 1]?.focus();
      }
      play('hover');
    }
  };

  return (
    <div className="flex flex-col gap-1.5 font-sans">
      {label && (
        <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 font-mono tracking-wider uppercase select-none">
          {label}
        </span>
      )}
      <div className="flex gap-2.5">
        {Array.from({ length }).map((_, idx) => (
          <input
            key={idx}
            ref={(el) => {
              if (el) inputRefs.current[idx] = el;
            }}
            type="text"
            maxLength={1}
            value={value[idx] || ''}
            onChange={(e) => handleChange(e, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className="w-12 h-12 text-center text-lg font-mono font-bold rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 focus:border-orange-500 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-orange-500/20 focus:outline-hidden transition-all duration-300"
          />
        ))}
      </div>
      {error && <span className="text-[11px] font-medium text-rose-500 mt-0.5 font-mono">{error}</span>}
    </div>
  );
};

// Rich Search with simulated interactive Voice Search mic
export const SearchBar: React.FC<{
  placeholder?: string;
  onSearch?: (term: string) => void;
  className?: string;
}> = ({ placeholder = 'Search SKU, inventory ledger...', onSearch, className = '' }) => {
  const { play } = useSound();
  const [term, setTerm] = useState('');
  const [voiceActive, setVoiceActive] = useState(false);

  const handleVoiceTrigger = () => {
    setVoiceActive(true);
    play('achievement'); // majestic sound for mic activate
    setTimeout(() => {
      setTerm('Quantum Fold Phone Pro');
      setVoiceActive(false);
      play('success');
      if (onSearch) onSearch('Quantum Fold Phone Pro');
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      play('click');
      if (onSearch) onSearch(term);
    }
  };

  return (
    <div className={`relative flex items-center w-full max-w-md ${className}`}>
      <Search className="absolute left-3.5 text-stone-400 w-4 h-4" />
      <input
        type="text"
        placeholder={voiceActive ? 'Listening to voice pattern...' : placeholder}
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        onKeyDown={handleKeyPress}
        disabled={voiceActive}
        className={`w-full py-2.5 pl-11 pr-11 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 outline-hidden focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all ${
          voiceActive ? 'border-orange-500 text-orange-500 animate-pulse bg-orange-500/5' : ''
        }`}
      />
      <button
        type="button"
        id="btn-voice-search-trigger"
        onClick={handleVoiceTrigger}
        className={`absolute right-3 p-1.5 rounded-lg text-stone-400 hover:text-orange-500 dark:hover:text-orange-400 cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800/80 transition-all ${
          voiceActive ? 'text-orange-500 animate-ping' : ''
        }`}
        title="Simulate Voice Search"
      >
        <Mic className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

// Interactive Star Ratings selector
export const StarRating: React.FC<{
  rating: number;
  onChange: (rating: number) => void;
  maxStars?: number;
}> = ({ rating, onChange, maxStars = 5 }) => {
  const { play, getHoverProps } = useSound();
  const [hovered, setHovered] = useState<number | null>(null);

  const handleClick = (val: number) => {
    onChange(val);
    play('success');
  };

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxStars }).map((_, idx) => {
        const starValue = idx + 1;
        const active = hovered !== null ? starValue <= hovered : starValue <= rating;
        return (
          <button
            key={idx}
            type="button"
            id={`btn-star-rating-${starValue}`}
            onMouseEnter={() => setHovered(starValue)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => handleClick(starValue)}
            className="p-1 cursor-pointer transition-transform hover:scale-115 active:scale-90"
            {...getHoverProps()}
          >
            <Star
              className={`w-5 h-5 transition-colors duration-200 ${
                active ? 'fill-yellow-400 text-yellow-400' : 'text-stone-300 dark:text-stone-700'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};
