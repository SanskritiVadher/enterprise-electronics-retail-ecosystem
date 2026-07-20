/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useSound } from '../../hooks/useSound';
import { Plus, Minus } from 'lucide-react';

// Custom Switch (iOS inspired style)
export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange, label, description }) => {
  const { play, getHoverProps } = useSound();

  const handleToggle = () => {
    onChange(!checked);
    play('click');
  };

  return (
    <div className="flex items-center justify-between gap-4 py-1.5 font-sans">
      {(label || description) && (
        <div className="flex flex-col gap-0.5 select-none">
          {label && <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">{label}</span>}
          {description && <span className="text-xs text-stone-400 dark:text-stone-500">{description}</span>}
        </div>
      )}
      <button
        type="button"
        id={`switch-${label ? label.replace(/\s+/g, '-').toLowerCase() : 'control'}`}
        onClick={handleToggle}
        className={`relative w-11 h-6 rounded-full transition-all duration-300 cursor-pointer outline-hidden focus:ring-2 focus:ring-orange-500/20 ${
          checked ? 'bg-orange-600' : 'bg-stone-200 dark:bg-stone-800'
        }`}
        {...getHoverProps()}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-xs transition-transform duration-300 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
};

// Reusable Checkbox
export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label }) => {
  const { play, getHoverProps } = useSound();

  const handleToggle = () => {
    onChange(!checked);
    play('click');
  };

  return (
    <button
      type="button"
      id={`checkbox-${label.replace(/\s+/g, '-').toLowerCase()}`}
      onClick={handleToggle}
      className="flex items-center gap-3 py-1 cursor-pointer select-none group text-left"
      {...getHoverProps()}
    >
      <div
        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-200 ${
          checked
            ? 'bg-orange-600 border-orange-600 text-white'
            : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 group-hover:border-orange-500'
        }`}
      >
        {checked && (
          <svg className="w-3 h-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className="text-sm text-stone-700 dark:text-stone-300 group-hover:text-stone-950 dark:group-hover:text-white transition-colors">
        {label}
      </span>
    </button>
  );
};

// Segmented Control (Capsule tabs)
export interface SegmentedControlProps {
  options: string[];
  selected: string;
  onChange: (selected: string) => void;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({ options, selected, onChange }) => {
  const { play, getHoverProps } = useSound();

  return (
    <div className="inline-flex p-1 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800/80 font-sans">
      {options.map((option) => {
        const isActive = option === selected;
        return (
          <button
            key={option}
            type="button"
            id={`segment-${option.toLowerCase()}`}
            onClick={() => {
              onChange(option);
              play('click');
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-300 cursor-pointer select-none font-mono ${
              isActive
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-xs font-bold border border-stone-200/40 dark:border-stone-700/40'
                : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
            {...getHoverProps()}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};

// Quantity Stepper
export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export const Stepper: React.FC<StepperProps> = ({ value, onChange, min = 1, max = 99 }) => {
  const { play } = useSound();

  const increment = () => {
    if (value < max) {
      onChange(value + 1);
      play('click');
    } else {
      play('warning');
    }
  };

  const decrement = () => {
    if (value > min) {
      onChange(value - 1);
      play('click');
    } else {
      play('warning');
    }
  };

  return (
    <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800/60 p-1 rounded-xl w-fit">
      <button
        type="button"
        id="btn-stepper-decrement"
        disabled={value <= min}
        onClick={decrement}
        className="p-2 rounded-lg text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-white hover:bg-white dark:hover:bg-stone-800 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="w-8 text-center text-xs font-semibold font-mono text-stone-800 dark:text-stone-200">
        {value}
      </span>
      <button
        type="button"
        id="btn-stepper-increment"
        disabled={value >= max}
        onClick={increment}
        className="p-2 rounded-lg text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-white hover:bg-white dark:hover:bg-stone-800 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

// Premium Interactive Slider
export interface SliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  label?: string;
  unit?: string;
}

export const Slider: React.FC<SliderProps> = ({ min, max, value, onChange, label, unit = '' }) => {
  const { play } = useSound();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value));
    if (Math.random() > 0.85) {
      play('hover'); // subtle tic feedback as you slide
    }
  };

  return (
    <div className="flex flex-col gap-2 font-sans w-full">
      {(label || unit) && (
        <div className="flex justify-between text-xs font-semibold text-stone-500 dark:text-stone-400 font-mono select-none">
          <span>{label}</span>
          <span className="text-orange-600 dark:text-orange-400 font-bold">
            {unit}
            {value}
          </span>
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={handleChange}
        className="w-full h-1.5 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-orange-600"
      />
    </div>
  );
};

// Progress Line
export const ProgressBar: React.FC<{
  value: number; // 0 to 100
  color?: string;
  height?: string;
  animate?: boolean;
}> = ({ value, color = 'bg-linear-to-r from-orange-600 to-pink-500', height = 'h-1.5', animate = true }) => {
  return (
    <div className={`w-full bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden ${height}`}>
      <div
        className={`${color} h-full rounded-full transition-all duration-700 ease-out ${
          animate ? 'animate-pulse' : ''
        }`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
};
