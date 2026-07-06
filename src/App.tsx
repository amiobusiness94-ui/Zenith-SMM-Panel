/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SMMProvider, useSMM } from './context/SMMContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { LandingPage } from './components/LandingPage';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Services } from './components/Services';
import { NewOrder } from './components/NewOrder';
import { OrderHistory } from './components/OrderHistory';
import { AddFunds } from './components/AddFunds';
import { APIPage } from './components/APIPage';
import { Affiliate } from './components/Affiliate';
import { ChildPanel } from './components/ChildPanel';
import { Tickets } from './components/Tickets';
import { Settings } from './components/Settings';
import { AdminPanel } from './components/AdminPanel';

type SMMPage = 
  | 'landing' 
  | 'login' 
  | 'signup' 
  | 'forgot' 
  | 'dashboard' 
  | 'services' 
  | 'new-order' 
  | 'orders' 
  | 'add-funds' 
  | 'api' 
  | 'affiliate' 
  | 'child-panel' 
  | 'tickets' 
  | 'settings' 
  | 'admin';

const MainAppContent: React.FC = () => {
  const { currentUser } = useSMM();
  const [currentPage, setCurrentPage] = useState<SMMPage>('landing');
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string | undefined>(undefined);

  // Navigate to auth with optional pre-selected service
  const handleAuthRedirect = (mode: 'login' | 'signup', serviceId?: string) => {
    if (serviceId) {
      setPreSelectedServiceId(serviceId);
    }
    setCurrentPage(mode);
  };

  const handleSelectServiceFromCatalog = (serviceId: string) => {
    if (currentUser) {
      setPreSelectedServiceId(serviceId);
      setCurrentPage('new-order');
    } else {
      handleAuthRedirect('login', serviceId);
    }
  };

  // Guard routing based on authentication
  const navigateTo = (page: string) => {
    const p = page as SMMPage;
    if (p === 'landing' || p === 'login' || p === 'signup' || p === 'forgot') {
      setCurrentPage(p);
      return;
    }
    
    // Protected Pages require login
    if (!currentUser) {
      setCurrentPage('login');
    } else {
      setCurrentPage(p);
    }
  };

  // Helper to determine active bottom nav tab
  const getBottomNavTab = (): 'home' | 'orders' | 'add-funds' | 'services' | 'settings' | null => {
    if (!currentUser) return null;
    if (currentPage === 'dashboard') return 'home';
    if (currentPage === 'orders') return 'orders';
    if (currentPage === 'add-funds') return 'add-funds';
    if (currentPage === 'services') return 'services';
    if (currentPage === 'settings') return 'settings';
    return null;
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans flex flex-col justify-between" id="applet-main-container">
      {/* 1. Global Navigation header (Hidden inside auth pages) */}
      {currentPage !== 'login' && currentPage !== 'signup' && currentPage !== 'forgot' && (
        <Navbar 
          onNavigate={navigateTo} 
          currentPage={currentPage}
        />
      )}

      {/* 2. Page Content Render Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Public Screens */}
        {currentPage === 'landing' && (
          <LandingPage 
            onNavigate={navigateTo} 
            onNavigateAuth={(mode) => handleAuthRedirect(mode)}
          />
        )}

        {(currentPage === 'login' || currentPage === 'signup' || currentPage === 'forgot') && (
          <Auth 
            initialMode={currentPage === 'login' ? 'login' : currentPage === 'signup' ? 'signup' : 'forgot'}
            onSuccess={() => {
              if (preSelectedServiceId) {
                setCurrentPage('new-order');
              } else {
                setCurrentPage('dashboard');
              }
            }}
            onNavigateToHome={() => setCurrentPage('landing')}
          />
        )}

        {/* Private Dashboard Screens */}
        {currentPage === 'dashboard' && (
          <Dashboard onNavigate={navigateTo} />
        )}

        {currentPage === 'services' && (
          <Services onSelectService={handleSelectServiceFromCatalog} />
        )}

        {currentPage === 'new-order' && (
          <NewOrder 
            onNavigateToHistory={() => setCurrentPage('orders')}
            onNavigateToFunds={() => setCurrentPage('add-funds')}
            preSelectedServiceId={preSelectedServiceId}
            clearPreSelectedService={() => setPreSelectedServiceId(undefined)}
          />
        )}

        {currentPage === 'orders' && (
          <OrderHistory onNavigateToNewOrder={() => setCurrentPage('new-order')} />
        )}

        {currentPage === 'add-funds' && (
          <AddFunds />
        )}

        {currentPage === 'api' && (
          <APIPage />
        )}

        {currentPage === 'affiliate' && (
          <Affiliate />
        )}

        {currentPage === 'child-panel' && (
          <ChildPanel />
        )}

        {currentPage === 'tickets' && (
          <Tickets />
        )}

        {currentPage === 'settings' && (
          <Settings />
        )}

        {currentPage === 'admin' && (
          <AdminPanel />
        )}
      </main>

      {/* 3. Mobile Specific Bottom Tab Bar (Visible only when logged in & not on auth screens) */}
      {currentUser && currentPage !== 'login' && currentPage !== 'signup' && currentPage !== 'forgot' && (
        <BottomNav 
          activeTab={getBottomNavTab() || 'home'} 
          onTabSelect={(tab) => {
            if (tab === 'home') navigateTo('dashboard');
            else if (tab === 'orders') navigateTo('orders');
            else if (tab === 'add-funds') navigateTo('add-funds');
            else if (tab === 'services') navigateTo('services');
            else if (tab === 'settings') navigateTo('settings');
          }}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <SMMProvider>
      <MainAppContent />
    </SMMProvider>
  );
}
