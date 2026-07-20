/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useSound } from '../../hooks/useSound';
import { ShoppingCart, Heart, TrendingUp, Sparkles, CheckCircle } from 'lucide-react';
import { StarRating } from './Input';

// 1. Generic Glass Card
export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', glow = false, ...props }) => {
  return (
    <div
      className={`rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border border-stone-200/80 dark:border-stone-800/85 p-6 shadow-sm transition-all duration-300 hover:shadow-md ${
        glow ? 'hover:shadow-[0_0_25px_rgba(234,88,12,0.15)] dark:hover:shadow-[0_0_25px_rgba(234,88,12,0.08)]' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// 2. Product Card
export interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  onAddToCart?: () => void;
  onFavoriteToggle?: () => void;
  isFavorite?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  name,
  category,
  price,
  image,
  badge,
  onAddToCart,
  onFavoriteToggle,
  isFavorite = false,
}) => {
  const { play, getHoverProps } = useSound();

  const handleCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    play('checkout');
    if (onAddToCart) onAddToCart();
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    play('click');
    if (onFavoriteToggle) onFavoriteToggle();
  };

  return (
    <div
      className="group relative rounded-2xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800/80 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full font-sans"
      {...getHoverProps()}
    >
      {/* Product Image Stage */}
      <div className="relative aspect-square w-full bg-stone-50 dark:bg-stone-950 flex items-center justify-center overflow-hidden">
        {badge && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-bold font-mono tracking-wider uppercase text-white bg-linear-to-r from-orange-600 to-pink-500 rounded-md">
            {badge}
          </span>
        )}
        <button
          type="button"
          id={`btn-fav-${name.replace(/\s+/g, '-').toLowerCase()}`}
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 dark:bg-stone-800/80 backdrop-blur-xs text-stone-500 hover:text-rose-500 hover:scale-110 active:scale-90 transition-all cursor-pointer shadow-xs border border-white/20"
        >
          <Heart size={14} className={isFavorite ? 'fill-rose-500 text-rose-500' : ''} />
        </button>
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          className="w-4/5 h-4/5 object-contain transition-transform duration-500 group-hover:scale-108"
        />
      </div>

      {/* Product Information */}
      <div className="p-4 flex flex-col flex-grow justify-between gap-3 bg-white dark:bg-stone-900">
        <div>
          <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-stone-400 dark:text-stone-500">
            {category}
          </span>
          <h3 className="text-sm font-semibold text-stone-800 dark:text-stone-100 tracking-tight mt-0.5 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-1">
            {name}
          </h3>
          <div className="flex items-center gap-1.5 mt-1.5">
            <StarRating rating={4} onChange={() => {}} maxStars={1} />
            <span className="text-xs font-semibold text-stone-500">4.8</span>
            <span className="text-stone-300 dark:text-stone-700 font-sans">•</span>
            <span className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-sm">
              In Stock
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-1 pt-3 border-t border-stone-100 dark:border-stone-800/80">
          <span className="text-base font-bold font-mono text-stone-900 dark:text-white">
            ${price.toLocaleString()}
          </span>
          <button
            type="button"
            id={`btn-cart-${name.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={handleCartClick}
            className="p-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm shadow-orange-600/10"
          >
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Dashboard KPI Card
export interface KPICardProps {
  title: string;
  value: string | number;
  change: string;
  isPositive?: boolean;
  subtitle?: string;
  glow?: boolean;
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, change, isPositive = true, subtitle, glow = false }) => {
  return (
    <div
      className={`rounded-2xl border border-stone-200/50 dark:border-stone-800/80 bg-white dark:bg-stone-900/60 p-5 font-sans transition-all duration-300 ${
        glow ? 'shadow-lg shadow-orange-500/5 hover:shadow-orange-500/10' : 'hover:shadow-sm'
      }`}
    >
      <span className="text-xs font-semibold text-stone-400 dark:text-stone-500 font-mono tracking-wider uppercase">
        {title}
      </span>
      <div className="flex items-baseline gap-2.5 mt-2">
        <span className="text-2xl font-bold font-mono text-stone-800 dark:text-white tracking-tight">
          {value}
        </span>
        <span
          className={`inline-flex items-center gap-0.5 text-xs font-bold font-mono px-1.5 py-0.5 rounded-md ${
            isPositive
              ? 'text-emerald-600 bg-emerald-500/10'
              : 'text-rose-600 bg-rose-500/10'
          }`}
        >
          <TrendingUp className={`w-3 h-3 ${isPositive ? '' : 'rotate-180'}`} />
          {change}
        </span>
      </div>
      {subtitle && (
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
          {subtitle}
        </p>
      )}
    </div>
  );
};

// 4. Promotion Banner Card
export const PromotionCard: React.FC<{
  title: string;
  tagline: string;
  ctaText: string;
  onCtaClick?: () => void;
}> = ({ title, tagline, ctaText, onCtaClick }) => {
  const { play, getHoverProps } = useSound();

  const handlePromoClick = () => {
    play('achievement');
    if (onCtaClick) onCtaClick();
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-linear-to-r from-orange-600 via-coral to-hotpink p-8 text-white font-sans flex flex-col justify-between gap-6 shadow-lg shadow-orange-500/15">
      {/* Decorative vector shape background */}
      <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
        <Sparkles size={250} className="text-white" />
      </div>

      <div className="max-w-md relative z-10">
        <span className="px-3 py-1 bg-white/15 backdrop-blur-xs text-[10px] font-bold font-mono tracking-widest uppercase rounded-full">
          Special Edition Release
        </span>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mt-3">
          {title}
        </h2>
        <p className="text-white/80 text-sm mt-2 font-light">
          {tagline}
        </p>
      </div>

      <button
        type="button"
        id="btn-promo-cta"
        onClick={handlePromoClick}
        className="w-fit px-6 py-3 rounded-xl bg-white text-stone-900 font-bold text-sm tracking-tight hover:bg-stone-50 shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-10"
        {...getHoverProps()}
      >
        {ctaText}
      </button>
    </div>
  );
};

// 5. Customer Review Card
export interface ReviewCardProps {
  author: string;
  rating: number;
  date: string;
  content: string;
  verified?: boolean;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ author, rating, date, content, verified = true }) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="rounded-2xl border border-stone-200/50 dark:border-stone-800/80 bg-stone-50/50 dark:bg-stone-900/30 p-5 font-sans flex flex-col gap-3.5">
      <div className="flex justify-between items-start gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-linear-to-tr from-orange-600 to-pink-500 flex items-center justify-center text-white text-xs font-bold font-mono shadow-xs">
            {getInitials(author)}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                {author}
              </span>
              {verified && <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />}
            </div>
            <span className="text-[11px] font-mono text-stone-400 dark:text-stone-500">
              {date}
            </span>
          </div>
        </div>
        <StarRating rating={rating} onChange={() => {}} maxStars={5} />
      </div>
      <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-light">
        "{content}"
      </p>
    </div>
  );
};
