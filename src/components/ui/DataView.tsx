/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useSound } from '../../hooks/useSound';
import { ArrowUpRight, ShieldCheck, Database, Calendar } from 'lucide-react';

// 1. Audit Log Viewer / Activity Feed Item
export interface ActivityItem {
  id: string;
  type: 'security' | 'database' | 'transaction' | 'auth';
  title: string;
  timestamp: string;
  message: string;
}

export const ActivityFeed: React.FC<{ items: ActivityItem[] }> = ({ items }) => {
  const { play } = useSound();

  const getIcon = (type: string) => {
    switch (type) {
      case 'security':
        return <ShieldCheck className="w-4 h-4 text-rose-500" />;
      case 'database':
        return <Database className="w-4 h-4 text-emerald-500" />;
      case 'auth':
        return <Calendar className="w-4 h-4 text-purple-500" />;
      default:
        return <ArrowUpRight className="w-4 h-4 text-orange-500" />;
    }
  };

  return (
    <div className="flex flex-col gap-4 font-sans">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex gap-4 p-3.5 rounded-xl border border-stone-200/40 dark:border-stone-800/40 bg-white/40 dark:bg-stone-900/40 backdrop-blur-md hover:border-orange-500/30 transition-all duration-300"
          onMouseEnter={() => play('hover')}
        >
          <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-950 flex items-center justify-center shrink-0">
            {getIcon(item.type)}
          </div>
          <div className="flex-grow min-w-0">
            <div className="flex justify-between items-baseline gap-2">
              <span className="text-xs font-bold text-stone-800 dark:text-stone-200 truncate">
                {item.title}
              </span>
              <span className="text-[9px] font-mono font-medium text-stone-400 dark:text-stone-500 shrink-0">
                {item.timestamp}
              </span>
            </div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 line-clamp-2 leading-relaxed">
              {item.message}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

// 2. Beautiful Data Grid Table
export interface TableColumn<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
}

export function Table<T extends { id: string | number }>({ columns, data, onRowClick }: TableProps<T>) {
  const { play } = useSound();

  const handleRowClick = (row: T) => {
    play('click');
    if (onRowClick) onRowClick(row);
  };

  return (
    <div className="w-full overflow-hidden border border-stone-200/60 dark:border-stone-800/60 rounded-xl bg-white dark:bg-stone-900 font-sans">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 dark:bg-stone-950/60 border-b border-stone-200/50 dark:border-stone-800/80">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`p-3.5 text-xs font-semibold text-stone-500 dark:text-stone-400 font-mono uppercase tracking-wider ${
                    col.className || ''
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row.id}
                onClick={() => handleRowClick(row)}
                className={`border-b border-stone-100 dark:border-stone-800/60 hover:bg-stone-50/60 dark:hover:bg-stone-800/20 transition-all cursor-pointer`}
              >
                {columns.map((col, idx) => {
                  const content =
                    typeof col.accessor === 'function'
                      ? col.accessor(row)
                      : (row[col.accessor] as React.ReactNode);
                  return (
                    <td
                      key={idx}
                      className={`p-3.5 text-xs text-stone-700 dark:text-stone-300 ${
                        col.className || ''
                      }`}
                    >
                      {content}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
