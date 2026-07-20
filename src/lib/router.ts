/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RouteConfig } from '../types';

export const ROUTES: RouteConfig[] = [
  {
    id: 'store_home',
    path: '/',
    label: 'Sunset Electronics Store',
    layout: 'store',
    rolesAllowed: [],
    icon: 'ShoppingBag',
  },
  {
    id: 'store_product',
    path: '/product',
    label: 'Flagship Showcase',
    layout: 'store',
    rolesAllowed: [],
    icon: 'Smartphone',
  },
  {
    id: 'store_account',
    path: '/account',
    label: 'My Account & Cart',
    layout: 'store',
    rolesAllowed: [],
    icon: 'Sliders',
  },
  {
    id: 'dashboard_home',
    path: '/dashboard',
    label: 'Enterprise Hub',
    layout: 'dashboard',
    rolesAllowed: ['admin', 'warehouse_manager', 'sales_rep', 'analyst'],
    icon: 'LayoutDashboard',
  },
  {
    id: 'dashboard_warehouse',
    path: '/dashboard/warehouse',
    label: 'Warehouse & IoT Tracking',
    layout: 'dashboard',
    rolesAllowed: ['admin', 'warehouse_manager'],
    icon: 'Warehouse',
  },
  {
    id: 'dashboard_crm',
    path: '/dashboard/crm',
    label: 'CRM & Accounts',
    layout: 'dashboard',
    rolesAllowed: ['admin', 'sales_rep'],
    icon: 'Users',
  },
  {
    id: 'dashboard_analytics',
    path: '/dashboard/analytics',
    label: 'BI Analytics Suite',
    layout: 'dashboard',
    rolesAllowed: ['admin', 'analyst'],
    icon: 'LineChart',
  },
  {
    id: 'dashboard_admin',
    path: '/dashboard/settings',
    label: 'System Config & RBAC',
    layout: 'dashboard',
    rolesAllowed: ['admin'],
    icon: 'Sliders',
  },
];

export function getRouteById(id: string): RouteConfig | undefined {
  return ROUTES.find(r => r.id === id);
}

export function getRouteByPath(path: string): RouteConfig | undefined {
  return ROUTES.find(r => r.path === path);
}
