/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useSound } from '../../hooks/useSound';
import { Sparkles, Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass' | 'danger' | 'success' | 'gradient' | 'ai';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  customGlow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className = '',
      variant = 'primary',
      size = 'md',
      loading = false,
      leftIcon,
      rightIcon,
      customGlow = false,
      onClick,
      ...props
    },
    ref
  ) => {
    const { getHoverProps, play } = useSound();

    const baseStyles = 'inline-flex items-center justify-center font-sans font-medium tracking-tight rounded-xl transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/40 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98] cursor-pointer';
    
    const sizeStyles = {
      sm: 'px-3.5 py-1.5 text-xs gap-1.5',
      md: 'px-5 py-2.5 text-sm gap-2',
      lg: 'px-7 py-3.5 text-base gap-2.5 rounded-2xl',
    };

    const variantStyles = {
      primary: 'bg-orange-600 text-white hover:bg-orange-700 shadow-md shadow-orange-600/10 hover:shadow-orange-600/20',
      secondary: 'bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700 border border-stone-200/60 dark:border-stone-700/60',
      ghost: 'bg-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/60',
      glass: 'bg-white/40 dark:bg-stone-950/40 backdrop-blur-md border border-white/20 dark:border-stone-800/40 text-stone-800 dark:text-stone-200 hover:bg-white/60 dark:hover:bg-stone-950/60 shadow-sm',
      danger: 'bg-rose-600 text-white hover:bg-rose-700 shadow-md shadow-rose-600/10 hover:shadow-rose-600/20',
      success: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/20',
      gradient: 'bg-linear-to-r from-orange-600 via-coral to-hotpink text-white hover:opacity-95 shadow-md shadow-orange-500/15 border-0 hover:scale-[1.01]',
      ai: 'bg-linear-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-purple-500/15 border border-purple-500/30 font-semibold',
    };

    const glowStyle = customGlow ? 'shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:shadow-[0_0_25px_rgba(255,20,147,0.4)]' : '';

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (loading) return;
      // Play matching interactive audio sweep
      if (variant === 'danger') {
        play('warning');
      } else if (variant === 'success') {
        play('success');
      } else if (variant === 'ai') {
        play('achievement');
      } else {
        play('click');
      }
      if (onClick) onClick(e);
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${glowStyle} ${className}`}
        onClick={handleClick}
        disabled={loading || props.disabled}
        {...getHoverProps()}
        {...props}
      >
        {loading && <Loader2 size={size === 'sm' ? 12 : 16} className="animate-spin" />}
        {!loading && leftIcon && <span className="flex shrink-0">{leftIcon}</span>}
        {variant === 'ai' && !leftIcon && !loading && <Sparkles size={size === 'sm' ? 12 : 16} className="animate-pulse text-yellow-300" />}
        <span>{children}</span>
        {!loading && rightIcon && <span className="flex shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
