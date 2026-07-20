/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Smartphone, 
  LayoutDashboard, 
  Warehouse, 
  Users, 
  LineChart, 
  Sliders, 
  ShoppingCart, 
  User, 
  Terminal, 
  Bell, 
  ChevronRight,
  LogOut,
  Sparkles,
  Search,
  Menu,
  X,
  Columns
} from 'lucide-react';
import { useCore } from '../../providers/CoreProvider';
import { useSound } from '../../hooks/useSound';
import { SoundSettings } from '../common/SoundSettings';
import { ParticleCanvas } from '../common/ParticleCanvas';
import { EnterpriseWidgets, printUtilityCss } from '../common/EnterpriseWidgets';
import { ROUTES, getRouteById } from '../../lib/router';
import { Role, ThemeMode, LayoutMode } from '../../types';

export function GlobalLayout({ 
  children,
  forceTheme,
  forceRoute
}: { 
  children: React.ReactNode;
  forceTheme?: ThemeMode;
  forceRoute?: string;
}) {
  const { 
    user, 
    theme: globalTheme, 
    currentRoute: globalRoute, 
    navigateTo, 
    setUser, 
    cartCount, 
    resetCart, 
    systemLogs, 
    notifications,
    dismissNotification,
    addNotification,
    layoutMode,
    setLayoutMode
  } = useCore();

  const theme = forceTheme || globalTheme;
  const currentRoute = forceRoute || globalRoute;

  const { hoverProps } = useSound();
  const [showLogs, setShowLogs] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeRoute = getRouteById(currentRoute);

  // Helper to switch user session role for demo
  const handleRoleChange = (role: Role) => {
    const rolesMapping: Record<Role, { name: string; email: string }> = {
      customer: { name: 'Sanskriti Wadher', email: 'wadhersanskriti@gmail.com' },
      admin: { name: 'Alexander Sterling', email: 'sterling@enterprise.com' },
      warehouse_manager: { name: 'Marcus Vance', email: 'vance@enterprise.com' },
      sales_rep: { name: 'Elena Rostova', email: 'rostova@enterprise.com' },
      analyst: { name: 'Kenji Sato', email: 'sato@enterprise.com' },
    };

    const details = rolesMapping[role];
    setUser({ id: `usr-${role}`, name: details.name, email: details.email, role });
  };

  // Map icon strings to Lucide components
  const getIcon = (iconName: string, size = 18) => {
    switch (iconName) {
      case 'ShoppingBag': return <ShoppingBag size={size} />;
      case 'Smartphone': return <Smartphone size={size} />;
      case 'LayoutDashboard': return <LayoutDashboard size={size} />;
      case 'Warehouse': return <Warehouse size={size} />;
      case 'Users': return <Users size={size} />;
      case 'LineChart': return <LineChart size={size} />;
      case 'Sliders': return <Sliders size={size} />;
      default: return <ShoppingBag size={size} />;
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div 
      id="app-root-shell"
      className={`min-h-screen relative flex flex-col font-sans transition-colors duration-700 select-none overflow-x-hidden ${
        theme === 'dashboard' 
          ? 'bg-neutral-950 text-stone-100 selection:bg-orange-500 selection:text-white' 
          : 'bg-stone-50 text-stone-900 selection:bg-rose-500 selection:text-white'
      }`}
    >
      {/* Ambient background canvas */}
      <ParticleCanvas />

      {/* ========================================== */}
      {/* STOREFRONT MODE (WARM WHITE APPRECIATION) */}
      {/* ========================================== */}
      {theme === 'store' && (
        <>
          {/* Header */}
          <header 
            id="store-header"
            className="sticky top-0 z-40 bg-stone-50/80 dark:bg-neutral-900/80 backdrop-blur-xl border-b border-stone-200/60 dark:border-stone-800/60 transition-all duration-300"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
              {/* Logo / Brand */}
              <div 
                id="store-brand"
                className="flex items-center gap-2.5 cursor-pointer"
                onClick={() => navigateTo('store_home')}
                {...hoverProps}
              >
                <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-orange-600 via-coral to-hotpink flex items-center justify-center text-white font-semibold shadow-lg shadow-orange-500/10">
                  <ShoppingBag size={20} className="animate-pulse" />
                </div>
                <div>
                  <span className="font-display font-bold text-lg tracking-tight text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-hotpink">
                    SUNSET
                  </span>
                  <span className="text-xs block font-mono font-medium text-stone-400 tracking-widest leading-none">
                    ENTERPRISE
                  </span>
                </div>
              </div>

              {/* Desktop Nav */}
              <nav id="store-desktop-nav" className="hidden md:flex items-center gap-1.5 bg-stone-100 dark:bg-neutral-900/40 p-1.5 rounded-2xl border border-stone-200/50 dark:border-stone-800/40">
                {ROUTES.filter(r => r.layout === 'store').map(route => {
                  const active = currentRoute === route.id;
                  return (
                    <button
                      id={`nav-link-${route.id}`}
                      key={route.id}
                      onClick={() => navigateTo(route.id)}
                      {...hoverProps}
                      className={`px-4 py-2 rounded-xl text-sm font-medium tracking-tight transition-all cursor-pointer flex items-center gap-2 ${
                        active 
                          ? 'bg-white dark:bg-stone-800 text-orange-600 shadow-xs' 
                          : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
                      }`}
                    >
                      {getIcon(route.icon, 14)}
                      {route.label}
                    </button>
                  );
                })}
              </nav>

              {/* Action Utilities */}
              <div id="store-utilities" className="flex items-center gap-2">
                {/* Active user role preview & switch */}
                <div className="hidden sm:flex items-center gap-2 mr-1 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-neutral-800 border border-stone-200/60 dark:border-stone-700/60 text-xs text-stone-600 dark:text-stone-300">
                  <User size={12} className="text-orange-500" />
                  <span className="font-medium font-mono capitalize">{user?.role}</span>
                  <div className="h-3 w-px bg-stone-300 dark:bg-stone-600 mx-1" />
                  <select
                    id="select-user-role"
                    value={user?.role}
                    onChange={(e) => handleRoleChange(e.target.value as Role)}
                    className="bg-transparent font-sans text-xs font-semibold focus:outline-none cursor-pointer text-stone-800 dark:text-stone-200"
                  >
                    <option value="customer">Customer Mode</option>
                    <option value="admin">Admin Root</option>
                    <option value="warehouse_manager">Warehouse Mgr</option>
                    <option value="sales_rep">Sales Rep</option>
                    <option value="analyst">BI Analyst</option>
                  </select>
                </div>

                {/* Workspace Split Toggle */}
                {layoutMode !== 'split' && (
                  <button
                    id="btn-goto-split"
                    onClick={() => setLayoutMode('split')}
                    {...hoverProps}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-medium text-xs transition-all shadow-md cursor-pointer"
                  >
                    <Columns size={13} />
                    Split Workspace
                  </button>
                )}

                {/* Dashboard Switch Button */}
                <button
                  id="btn-goto-dashboard"
                  onClick={() => {
                    setLayoutMode('dashboard');
                    navigateTo('dashboard_home');
                  }}
                  {...hoverProps}
                  className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-950 font-medium text-xs transition-all shadow-md cursor-pointer"
                >
                  <LayoutDashboard size={13} />
                  Enterprise ERP Hub
                </button>

                {/* Sound Settings panel */}
                <SoundSettings />

                {/* Shopping Cart button */}
                <div className="relative">
                  <button
                    id="btn-shopping-cart-toggle"
                    onClick={() => navigateTo('store_account')}
                    {...hoverProps}
                    className="p-2.5 rounded-xl border border-stone-200 bg-white dark:bg-stone-900 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 hover:text-stone-900 transition-all cursor-pointer relative active:scale-95"
                    title={cartCount > 0 ? "Click to checkout cart" : "Cart is empty"}
                  >
                    <ShoppingCart size={18} />
                    {cartCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 bg-hotpink text-white font-mono text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-lg shadow-hotpink/20 animate-bounce">
                        {cartCount}
                      </span>
                    )}
                  </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                  id="btn-mobile-menu"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2.5 rounded-xl border border-stone-200 text-stone-700 bg-white cursor-pointer hover:bg-stone-50"
                >
                  {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </div>

            {/* Mobile Nav Drawer */}
            {mobileMenuOpen && (
              <div className="md:hidden border-t border-stone-200/50 bg-white p-4 space-y-3 shadow-lg">
                <div className="space-y-1">
                  {ROUTES.filter(r => r.layout === 'store').map(route => {
                    const active = currentRoute === route.id;
                    return (
                      <button
                        id={`mob-nav-link-${route.id}`}
                        key={route.id}
                        onClick={() => {
                          navigateTo(route.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                          active 
                            ? 'bg-orange-50 text-orange-600' 
                            : 'text-stone-500 hover:bg-stone-50'
                        }`}
                      >
                        {getIcon(route.icon, 15)}
                        {route.label}
                      </button>
                    );
                  })}
                  <button
                    id="mob-btn-goto-dashboard"
                    onClick={() => {
                      navigateTo('dashboard_home');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 transition-all flex items-center gap-2 mt-2"
                  >
                    <LayoutDashboard size={15} />
                    Enterprise ERP Hub
                  </button>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-stone-400">Demographic Session</span>
                  <select
                    id="mob-select-user-role"
                    value={user?.role}
                    onChange={(e) => handleRoleChange(e.target.value as Role)}
                    className="bg-stone-50 font-sans text-xs font-semibold focus:outline-none cursor-pointer border border-stone-200 px-2 py-1 rounded-lg"
                  >
                    <option value="customer">Customer Mode</option>
                    <option value="admin">Admin Root</option>
                    <option value="warehouse_manager">Warehouse Mgr</option>
                    <option value="sales_rep">Sales Rep</option>
                    <option value="analyst">BI Analyst</option>
                  </select>
                </div>
              </div>
            )}
          </header>

          {/* Primary View Container */}
          <main id="store-main" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
            {children}
          </main>
        </>
      )}

      {/* ========================================== */}
      {/* ENTERPRISE DASHBOARD MODE (DARK CHARCOAL) */}
      {/* ========================================== */}
      {theme === 'dashboard' && (
        <div id="dashboard-shell-container" className="flex-1 flex flex-col md:flex-row">
          {/* Left Navigation Sidebar */}
          <aside 
            id="dashboard-sidebar"
            className="w-full md:w-64 bg-neutral-950/80 md:border-r border-stone-800/80 backdrop-blur-2xl p-6 flex flex-col gap-8 relative z-20"
          >
            {/* Header / Brand */}
            <div 
              id="dashboard-brand"
              className="flex items-center gap-2.5 cursor-pointer"
              onClick={() => navigateTo('store_home')}
              {...hoverProps}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 via-coral to-hotpink flex items-center justify-center text-white font-semibold shadow-lg shadow-orange-500/10">
                <LayoutDashboard size={20} className="animate-spin-slow" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-tight text-white">
                  CORE ERP
                </span>
                <span className="text-xs block font-mono font-medium text-orange-500 tracking-widest leading-none">
                  INTELLIGENCE
                </span>
              </div>
            </div>

            {/* Quick Session Profile */}
            <div className="p-4 bg-stone-900/60 border border-stone-800/80 rounded-2xl space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-600/15 border border-orange-500/20 text-orange-400 flex items-center justify-center font-mono font-bold text-sm">
                  {user?.name.charAt(0) || 'U'}
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xs font-semibold text-white truncate">{user?.name}</h4>
                  <span className="font-mono text-[10px] text-orange-500 block font-semibold uppercase tracking-wider">{user?.role}</span>
                </div>
              </div>
              <div className="pt-2.5 border-t border-stone-800 flex flex-col gap-2">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">Switch Operational Actor</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['admin', 'warehouse_manager', 'sales_rep', 'analyst'] as Role[]).map(roleOption => (
                    <button
                      id={`sidebar-role-btn-${roleOption}`}
                      key={roleOption}
                      onClick={() => handleRoleChange(roleOption)}
                      className={`px-1.5 py-1 rounded-lg text-[9px] font-mono font-semibold truncate capitalize border cursor-pointer ${
                        user?.role === roleOption
                          ? 'bg-orange-600/20 border-orange-500 text-orange-400'
                          : 'bg-stone-950/40 border-stone-800 text-stone-500 hover:text-stone-300'
                      }`}
                    >
                      {roleOption.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Link Navigation List */}
            <nav id="dashboard-sidebar-nav" className="flex-1 flex flex-col gap-1.5">
              <span className="text-[10px] font-mono text-stone-500 font-bold tracking-widest uppercase mb-2">OPERATIONAL CONSOLES</span>
              {ROUTES.filter(r => r.layout === 'dashboard').map(route => {
                const active = currentRoute === route.id;
                // Check RBAC to style restricted links
                const userRole = user?.role || 'customer';
                const hasAccess = route.rolesAllowed.length === 0 || route.rolesAllowed.includes(userRole as Role);

                return (
                  <button
                    id={`sidebar-link-${route.id}`}
                    key={route.id}
                    onClick={() => navigateTo(route.id)}
                    disabled={!hasAccess}
                    {...hoverProps}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium tracking-tight transition-all cursor-pointer flex items-center justify-between group ${
                      !hasAccess 
                        ? 'opacity-30 cursor-not-allowed text-stone-600' 
                        : active 
                          ? 'bg-linear-to-r from-orange-600 to-coral text-white font-semibold' 
                          : 'text-stone-400 hover:text-white hover:bg-stone-900/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {getIcon(route.icon, 16)}
                      <span>{route.label.split('&')[0]}</span>
                    </div>
                    {hasAccess && (
                      <ChevronRight 
                        size={12} 
                        className={`opacity-0 group-hover:opacity-100 transition-all ${
                          active ? 'text-white' : 'text-stone-500'
                        }`} 
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Split Screen Toggle */}
            {layoutMode !== 'split' && (
              <button
                id="btn-sidebar-split"
                onClick={() => setLayoutMode('split')}
                {...hoverProps}
                className="w-full mb-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600/10 hover:bg-orange-600/20 text-orange-400 hover:text-orange-300 border border-orange-500/25 text-xs font-semibold tracking-tight transition-all cursor-pointer"
              >
                <Columns size={13} />
                Activate Split View
              </button>
            )}

            {/* Exit Dashboard / Back to storefront */}
            <button
              id="btn-sidebar-exit"
              onClick={() => {
                setLayoutMode('store');
                navigateTo('store_home');
              }}
              {...hoverProps}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-800 text-xs font-semibold tracking-tight transition-all cursor-pointer"
            >
              <LogOut size={13} />
              Return Consumer Store
            </button>
          </aside>

          {/* Primary View Area */}
          <div id="dashboard-workspace" className="flex-1 flex flex-col min-w-0 bg-neutral-900/20 relative z-10">
            {/* Dashboard Header Bar */}
            <header 
              id="dashboard-navbar"
              className="h-18 border-b border-stone-800/80 px-6 sm:px-8 flex items-center justify-between bg-neutral-950/60 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <h2 className="text-base font-semibold tracking-tight text-white font-display">
                  {activeRoute?.label || 'Executive Suite'}
                </h2>
                <div className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-stone-800 text-stone-400 text-[10px] font-mono border border-stone-700/60 uppercase">
                  UTC ACTIVE
                </div>
              </div>

              <div id="dashboard-header-utilities" className="flex items-center gap-3">
                {/* Search Simulation */}
                <div className="hidden md:flex items-center gap-2 bg-stone-950/50 border border-stone-800 px-3 py-1.5 rounded-xl w-64 text-stone-500">
                  <Search size={14} />
                  <input
                    id="input-dashboard-search"
                    placeholder="Search ledger ID, SKU..."
                    className="bg-transparent text-xs text-stone-300 focus:outline-none w-full"
                    readOnly
                  />
                </div>

                {/* Sound toggle panel */}
                <SoundSettings />

                {/* Notifications Panel Trigger */}
                <div className="relative">
                  <button
                    id="btn-dashboard-notifications-toggle"
                    onClick={() => setShowNotifications(!showNotifications)}
                    {...hoverProps}
                    className="p-2.5 rounded-xl border border-stone-800 bg-stone-950/60 text-stone-400 hover:text-white transition-all cursor-pointer relative"
                  >
                    <Bell size={18} />
                    {notifications.length > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-hotpink rounded-full animate-ping" />
                    )}
                  </button>

                  {showNotifications && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                      <div 
                        id="notifications-dropdown"
                        className="absolute right-0 mt-3 w-80 bg-stone-950 border border-stone-800 rounded-2xl p-4 shadow-xl z-50 animate-in fade-in slide-in-from-top-3"
                      >
                        <div className="flex items-center justify-between pb-2 border-b border-stone-800 mb-2">
                          <span className="text-xs font-semibold text-stone-300 font-display">Security & Ops Events</span>
                          <button 
                            onClick={() => addNotification('Operational Alert', 'Manual notification broadcasted to logistics.', 'info')}
                            className="text-[10px] text-orange-400 hover:underline cursor-pointer"
                          >
                            Trigger Demo
                          </button>
                        </div>
                        <div className="max-h-60 overflow-y-auto space-y-2 custom-scrollbar">
                          {notifications.length === 0 ? (
                            <div className="text-center py-6 text-xs text-stone-600">No active system feeds.</div>
                          ) : (
                            notifications.map(n => (
                              <div key={n.id} className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 flex flex-col gap-1 relative group">
                                <div className="flex justify-between items-start">
                                  <span className={`text-[10px] font-bold uppercase font-mono ${
                                    n.type === 'error' ? 'text-red-400' : n.type === 'success' ? 'text-emerald-400' : 'text-orange-400'
                                  }`}>{n.title}</span>
                                  <button 
                                    onClick={() => dismissNotification(n.id)}
                                    className="text-stone-500 hover:text-white text-xs opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                                  >
                                    <X size={10} />
                                  </button>
                                </div>
                                <p className="text-xs text-stone-300">{n.message}</p>
                                <span className="text-[9px] font-mono text-stone-500 self-end">{n.timestamp}</span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </header>

            {/* Primary content area */}
            <main id="dashboard-main" className="flex-1 p-6 sm:p-8 w-full">
              {children}
            </main>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* GLOBAL TELEMETRY TRACE LOGS CONSOLE PANEL */}
      {/* ========================================== */}
      <footer 
        id="global-system-footer"
        className="mt-auto border-t border-stone-200/50 dark:border-stone-800/80 bg-white/70 dark:bg-neutral-950/80 backdrop-blur-md relative z-30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-xs text-stone-400 font-mono">
              © {currentYear} SUNSET ENTERPRISE LTD. ALL RIGHTS RESERVED.
            </span>
            <div className="hidden md:flex items-center gap-1.5 text-xs text-stone-400">
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="font-mono">Engine Version: 1.0.4 - ACTIVE</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Logs console toggle */}
            <button
              id="btn-telemetry-console-toggle"
              onClick={() => setShowLogs(!showLogs)}
              {...hoverProps}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border font-mono text-xs font-semibold transition-all cursor-pointer ${
                showLogs 
                  ? 'bg-orange-600 border-orange-500 text-white shadow-md' 
                  : 'bg-stone-100 border-stone-200 text-stone-700 hover:bg-stone-200 dark:bg-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:bg-stone-850'
              }`}
            >
              <Terminal size={13} className={showLogs ? 'animate-pulse' : ''} />
              SYSTEM TELEMETRY CONSOLE ({systemLogs.length})
            </button>
          </div>
        </div>

        {/* Sliding logs drawer */}
        {showLogs && (
          <div 
            id="system-telemetry-console-panel"
            className="border-t border-stone-200/80 dark:border-stone-800 bg-stone-100 dark:bg-black/95 p-6 animate-in slide-in-from-bottom duration-300"
          >
            <div className="max-w-7xl mx-auto space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2 text-stone-800 dark:text-white font-display font-medium text-sm">
                  <Terminal size={16} className="text-orange-500 animate-pulse" />
                  <span>Real-Time Business Operation Logs</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-stone-400">Ledger traces captured via React context engine</span>
                  <button 
                    onClick={() => {
                      // Demo action to raise simulated log
                      addNotification('Diagnostics Check', 'Initiated standard trace query.', 'info');
                    }}
                    className="text-xs text-orange-500 hover:underline cursor-pointer"
                  >
                    Ping Kernel Trace
                  </button>
                </div>
              </div>

              <div className="bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-900 rounded-xl p-4 font-mono text-xs max-h-52 overflow-y-auto space-y-2.5 custom-scrollbar shadow-inner">
                {systemLogs.length === 0 ? (
                  <div className="text-center text-stone-400 py-6">Trace Buffer is currently empty. Initialize actions above.</div>
                ) : (
                  systemLogs.map(log => {
                    const levelColors = {
                      info: 'text-blue-400',
                      warn: 'text-amber-400 font-bold',
                      error: 'text-red-500 font-bold animate-pulse',
                      success: 'text-emerald-400',
                    };
                    return (
                      <div key={log.id} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 border-b border-stone-100 dark:border-stone-900/60 pb-1.5 last:border-0 last:pb-0">
                        <span className="text-stone-400 dark:text-stone-600 shrink-0 select-none">[{log.timestamp}]</span>
                        <span className="text-orange-500 shrink-0 font-semibold select-none">[{log.module.toUpperCase()}]</span>
                        <span className={`${levelColors[log.level]} shrink-0 uppercase select-none`}>[{log.level}]</span>
                        <span className="text-stone-700 dark:text-stone-300 break-all">{log.message}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </footer>
      <EnterpriseWidgets />
      <style>{printUtilityCss}</style>
    </div>
  );
}
