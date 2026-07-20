/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useSound } from '../../hooks/useSound';
import { X, AlertCircle, ShoppingBag, FolderOpen, RefreshCcw } from 'lucide-react';
import { Button } from './Button';

// 1. Sleek Shimmer Skeleton Item
export const Shimmer: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-stone-200 dark:bg-stone-800 rounded-lg ${className}`} />
  );
};

// 2. Product Card Skeleton
export const ProductSkeleton: React.FC = () => {
  return (
    <div className="rounded-2xl border border-stone-100 dark:border-stone-800/80 p-4 bg-white dark:bg-stone-900 flex flex-col gap-4">
      <Shimmer className="aspect-square w-full rounded-xl" />
      <div className="flex flex-col gap-2">
        <Shimmer className="h-3 w-1/3" />
        <Shimmer className="h-4 w-3/4" />
        <Shimmer className="h-3.5 w-1/2" />
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-stone-100 dark:border-stone-800">
        <Shimmer className="h-5 w-16" />
        <Shimmer className="h-8 w-8 rounded-lg" />
      </div>
    </div>
  );
};

// 3. KPI Dashboard Skeleton
export const KPISkeleton: React.FC = () => {
  return (
    <div className="rounded-2xl border border-stone-100 dark:border-stone-800/80 p-5 bg-white dark:bg-stone-900/60 flex flex-col gap-2.5">
      <Shimmer className="h-3.5 w-24" />
      <div className="flex items-center gap-3">
        <Shimmer className="h-7 w-20" />
        <Shimmer className="h-5 w-12 rounded-md" />
      </div>
      <Shimmer className="h-3 w-32 mt-1" />
    </div>
  );
};

// 4. Custom Dialog / Modal
export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({ isOpen, onClose, title, children, footer }) => {
  const { play } = useSound();

  if (!isOpen) return null;

  const handleCloseClick = () => {
    play('click');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/40 dark:bg-black/60 backdrop-blur-md animate-fade-in"
        onClick={handleCloseClick}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800/80 p-6 shadow-2xl animate-scale-in z-10 font-sans">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-base font-bold tracking-tight text-stone-900 dark:text-white">
            {title}
          </h3>
          <button
            type="button"
            id={`btn-dialog-close-${title.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={handleCloseClick}
            className="p-1 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer transition-colors hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <X size={16} />
          </button>
        </div>

        <div className="py-4 text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-light">
          {children}
        </div>

        {footer && (
          <div className="flex justify-end gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

// 5. Empty States
export interface EmptyStateProps {
  type: 'cart' | 'wishlist' | 'inventory' | 'search';
  onAction?: () => void;
  actionText?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ type, onAction, actionText }) => {
  const { play } = useSound();

  const handleAction = () => {
    play('click');
    if (onAction) onAction();
  };

  const config = {
    cart: {
      icon: <ShoppingBag className="w-8 h-8 text-orange-500" />,
      title: 'Cart is currently empty',
      description: 'Explore our latest luxury components and high-end hardware additions.',
      btn: actionText || 'Explore Storefront',
    },
    wishlist: {
      icon: <FolderOpen className="w-8 h-8 text-pink-500" />,
      title: 'Wishlist contains no items',
      description: 'Bookmark premium listings to track updates, restocks, and sales pricing.',
      btn: actionText || 'Back to Products',
    },
    inventory: {
      icon: <RefreshCcw className="w-8 h-8 text-amber-500 animate-spin" />,
      title: 'No inventory reports loaded',
      description: 'Synchronize database logs to preview real-time warehouse counts.',
      btn: actionText || 'Fetch Logs',
    },
    search: {
      icon: <AlertCircle className="w-8 h-8 text-stone-400" />,
      title: 'No matching records discovered',
      description: 'We could not pinpoint exact matches for the queried SKU identifier.',
      btn: actionText || 'Reset Filters',
    },
  };

  const selected = config[type];

  return (
    <div className="w-full flex flex-col items-center justify-center text-center p-8 border border-dashed border-stone-200 dark:border-stone-800 rounded-2xl bg-stone-50/50 dark:bg-stone-900/10 font-sans max-w-sm mx-auto">
      <div className="w-14 h-14 rounded-full bg-white dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800/80 shadow-xs flex items-center justify-center mb-4">
        {selected.icon}
      </div>
      <h4 className="text-sm font-bold text-stone-800 dark:text-stone-200 tracking-tight">
        {selected.title}
      </h4>
      <p className="text-xs text-stone-400 dark:text-stone-500 mt-1.5 leading-relaxed font-light px-2">
        {selected.description}
      </p>
      {onAction && (
        <Button
          variant="secondary"
          size="sm"
          className="mt-5 text-xs font-semibold"
          onClick={handleAction}
        >
          {selected.btn}
        </Button>
      )}
    </div>
  );
};
