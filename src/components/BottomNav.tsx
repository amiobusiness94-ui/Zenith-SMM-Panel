/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Plus, 
  List, 
  User, 
  Wallet 
} from 'lucide-react';
import { useSMM } from '../context/SMMContext';

interface BottomNavProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activePage, onNavigate }) => {
  const { currentUser } = useSMM();

  if (!currentUser) return null; // Only show bottom navigation for logged in users

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'floating-funds', label: 'Add Funds', icon: Plus, isFloating: true },
    { id: 'services', label: 'Services', icon: List },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#111827]/95 backdrop-blur-lg border-t border-gray-800 md:hidden px-4 pb-safe-bottom" id="smm-mobile-bottom-nav">
      <div className="flex items-center justify-around h-16 relative">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id || (item.id === 'orders' && activePage === 'order-history');

          if (item.isFloating) {
            return (
              <div key={item.id} className="relative -top-5 flex flex-col items-center">
                <button
                  onClick={() => onNavigate('add-funds')}
                  className="bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] text-white p-3.5 rounded-full shadow-lg shadow-[#6366F1]/30 hover:scale-105 active:scale-95 transition-all duration-150 border-4 border-[#0B1120] cursor-pointer"
                  aria-label="Add Funds Quick Action"
                  id="mobile-nav-add-funds-floating-btn"
                >
                  <Icon className="h-6 w-6" />
                </button>
                <span className="text-[10px] font-bold text-gray-400 mt-1">Add Funds</span>
              </div>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-150 cursor-pointer ${
                isActive 
                  ? 'text-[#6366F1] scale-105' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
              id={`mobile-nav-item-${item.id}`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-bold mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
