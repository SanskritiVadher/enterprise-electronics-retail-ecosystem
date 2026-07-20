/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { CoreProvider, useCore } from './providers/CoreProvider';
import { GlobalLayout } from './components/layout/GlobalLayout';
import { StoreHome } from './components/store/StoreHome';
import { StoreProductListing } from './components/store/StoreProductListing';
import { StoreProductDetails } from './components/store/StoreProductDetails';
import { StoreCustomerAccount } from './components/store/StoreCustomerAccount';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { DashboardProducts } from './components/dashboard/DashboardProducts';
import { DashboardOrders } from './components/dashboard/DashboardOrders';
import { DashboardCRM } from './components/dashboard/DashboardCRM';
import { InteractiveBible } from './components/common/InteractiveBible';
import { Celebrations } from './components/common/Celebrations';
import { StoreAiAssistant } from './components/store/StoreAiAssistant';
import { SplitScreenLayout } from './components/layout/SplitScreenLayout';

function AppContent() {
  const { 
    layoutMode, 
    storeRoute, 
    dashboardRoute, 
    selectedProductId 
  } = useCore();

  const renderStoreView = (routeId: string) => {
    switch (routeId) {
      case 'store_home':
        return <StoreHome />;
      case 'store_product':
        if (selectedProductId) {
          return <StoreProductDetails />;
        }
        return <StoreProductListing />;
      case 'store_account':
        return <StoreCustomerAccount />;
      default:
        return <StoreHome />;
    }
  };

  const renderDashboardView = (routeId: string) => {
    switch (routeId) {
      case 'dashboard_home':
        return <DashboardOverview />;
      case 'dashboard_warehouse':
        return <DashboardProducts />;
      case 'dashboard_crm':
        return <DashboardCRM />;
      case 'dashboard_analytics':
        return <DashboardOrders />;
      case 'dashboard_admin':
        return <InteractiveBible />;
      default:
        return <DashboardOverview />;
    }
  };

  if (layoutMode === 'split') {
    return (
      <div id="split-screen-mode-active" className="w-screen h-screen overflow-hidden relative">
        <SplitScreenLayout
          leftChildren={
            <GlobalLayout forceTheme="store" forceRoute={storeRoute}>
              {renderStoreView(storeRoute)}
            </GlobalLayout>
          }
          rightChildren={
            <GlobalLayout forceTheme="dashboard" forceRoute={dashboardRoute}>
              {renderDashboardView(dashboardRoute)}
            </GlobalLayout>
          }
        />
        <Celebrations />
        <StoreAiAssistant />
      </div>
    );
  }

  if (layoutMode === 'store') {
    return (
      <div id="store-only-mode-active" className="min-h-screen">
        <GlobalLayout forceTheme="store" forceRoute={storeRoute}>
          {renderStoreView(storeRoute)}
        </GlobalLayout>
        <Celebrations />
        <StoreAiAssistant />
      </div>
    );
  }

  // Dashboard Only Mode
  return (
    <div id="dashboard-only-mode-active" className="min-h-screen">
      <GlobalLayout forceTheme="dashboard" forceRoute={dashboardRoute}>
        {renderDashboardView(dashboardRoute)}
      </GlobalLayout>
      <Celebrations />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CoreProvider>
        <AppContent />
      </CoreProvider>
    </ErrorBoundary>
  );
}


