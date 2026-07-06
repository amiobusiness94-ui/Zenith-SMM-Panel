/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { 
  Menu, 
  X, 
  Wallet, 
  User as UserIcon, 
  LogOut, 
  ShieldAlert, 
  LayoutDashboard, 
  Settings, 
  Sparkles,
  Bell
} from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  const { currentUser, logout } = useSMM();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const navItems = currentUser 
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'new-order', label: 'New Order', icon: Sparkles },
        { id: 'services', label: 'Services', icon: Wallet },
      ]
    : [
        { id: 'landing', label: 'Home' },
        { id: 'services-public', label: 'Services' },
        { id: 'api-doc', label: 'API Docs' },
      ];

  return (
    <nav className="sticky top-0 z-50 bg-[#0B1120]/80 backdrop-blur-md border-b border-[#111827] shadow-lg" id="smm-main-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick(currentUser ? 'dashboard' : 'landing')} id="smm-logo-container">
            <div className="bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] p-2 rounded-xl mr-3 shadow-md">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
              SMM PANEL
            </span>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center space-x-1" id="smm-nav-items-desktop">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activePage === item.id 
                    ? 'text-white bg-[#111827] border-b-2 border-[#6366F1]' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop User Right Side */}
          <div className="hidden md:flex items-center space-x-4" id="smm-nav-user-desktop">
            {currentUser ? (
              <div className="flex items-center space-x-4">
                {/* Admin Mode Quick Access */}
                {currentUser.role === 'admin' && (
                  <button
                    onClick={() => handleNavClick('admin')}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold text-red-400 bg-red-950/40 border border-red-500/30 hover:bg-red-900/40 transition-all cursor-pointer"
                    id="nav-admin-btn"
                  >
                    <ShieldAlert className="h-4 w-4 text-red-400" />
                    <span>ADMIN MODE</span>
                  </button>
                )}

                {/* Wallet Balance Display */}
                <div 
                  className="flex items-center space-x-2 bg-[#111827] border border-gray-800 hover:border-[#6366F1]/50 px-3.5 py-1.5 rounded-xl cursor-pointer transition-all shadow-inner group"
                  onClick={() => handleNavClick('add-funds')}
                  id="nav-wallet-display"
                >
                  <Wallet className="h-4 w-4 text-[#22C55E] group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold text-gray-400">Balance:</span>
                  <span className="text-sm font-extrabold text-white">₹{currentUser.walletBalance.toFixed(2)}</span>
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserDropdown(!showUserDropdown)}
                    className="flex items-center space-x-2 p-1 rounded-full border border-gray-800 hover:border-[#6366F1]/60 focus:outline-none transition cursor-pointer"
                    id="nav-profile-dropdown-btn"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" 
                      alt="User avatar" 
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  </button>

                  {showUserDropdown && (
                    <div className="absolute right-0 mt-2 w-56 bg-[#111827] border border-gray-800 rounded-2xl shadow-xl overflow-hidden py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150" id="nav-profile-dropdown-menu">
                      <div className="px-4 py-3 border-b border-gray-800">
                        <p className="text-xs text-gray-400">Welcome back,</p>
                        <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
                        <p className="text-xs text-[#6366F1] font-semibold truncate mt-0.5">{currentUser.email}</p>
                      </div>

                      <button
                        onClick={() => { setShowUserDropdown(false); handleNavClick('profile'); }}
                        className="flex items-center space-x-2 w-full px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition text-left cursor-pointer"
                      >
                        <UserIcon className="h-4 w-4 text-gray-400" />
                        <span>My Profile</span>
                      </button>

                      <button
                        onClick={() => { setShowUserDropdown(false); handleNavClick('tickets'); }}
                        className="flex items-center space-x-2 w-full px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition text-left cursor-pointer"
                      >
                        <Bell className="h-4 w-4 text-gray-400" />
                        <span>Support Tickets</span>
                      </button>

                      <button
                        onClick={() => { setShowUserDropdown(false); handleNavClick('settings'); }}
                        className="flex items-center space-x-2 w-full px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition text-left cursor-pointer"
                      >
                        <Settings className="h-4 w-4 text-gray-400" />
                        <span>Settings</span>
                      </button>

                      <div className="border-t border-gray-800 my-1"></div>

                      <button
                        onClick={() => { setShowUserDropdown(false); logout(); handleNavClick('landing'); }}
                        className="flex items-center space-x-2 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-950/20 hover:text-red-300 transition text-left cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleNavClick('login')}
                  className="px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white transition cursor-pointer"
                  id="nav-login-btn"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick('signup')}
                  className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 transition-all duration-150 rounded-xl shadow-md shadow-[#6366F1]/10 cursor-pointer"
                  id="nav-signup-btn"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            {currentUser && (
              <div 
                className="flex items-center space-x-1 bg-[#111827] border border-gray-800 px-2 py-1 rounded-xl cursor-pointer"
                onClick={() => handleNavClick('add-funds')}
              >
                <Wallet className="h-3.5 w-3.5 text-[#22C55E]" />
                <span className="text-xs font-bold text-white">₹{currentUser.walletBalance.toFixed(0)}</span>
              </div>
            )}
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#111827] focus:outline-none cursor-pointer"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B1120] border-b border-gray-800/80 px-2 pt-2 pb-4 space-y-1 shadow-2xl" id="mobile-nav-dropdown">
          {currentUser && currentUser.role === 'admin' && (
            <button
              onClick={() => handleNavClick('admin')}
              className="flex items-center space-x-2 w-full px-3 py-2.5 rounded-xl text-sm font-bold text-red-400 bg-red-950/30 border border-red-500/20 cursor-pointer"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>ADMIN DASHBOARD</span>
            </button>
          )}

          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex items-center space-x-3 w-full px-4 py-2.5 rounded-xl text-base font-semibold transition cursor-pointer ${
                activePage === item.id 
                  ? 'text-white bg-[#111827] border-l-4 border-[#6366F1]' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/20'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}

          {currentUser ? (
            <div className="pt-4 pb-2 border-t border-gray-800/80 mt-2 space-y-1">
              <div className="px-4 py-2 mb-2">
                <p className="text-sm font-bold text-white">{currentUser.name}</p>
                <p className="text-xs text-gray-500">{currentUser.email}</p>
              </div>

              <button
                onClick={() => handleNavClick('profile')}
                className="flex items-center space-x-3 w-full px-4 py-2 text-sm font-semibold text-gray-400 hover:text-white cursor-pointer"
              >
                <UserIcon className="h-4 w-4" />
                <span>My Profile</span>
              </button>

              <button
                onClick={() => handleNavClick('tickets')}
                className="flex items-center space-x-3 w-full px-4 py-2 text-sm font-semibold text-gray-400 hover:text-white cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                <span>Support Tickets</span>
              </button>

              <button
                onClick={() => handleNavClick('settings')}
                className="flex items-center space-x-3 w-full px-4 py-2 text-sm font-semibold text-gray-400 hover:text-white cursor-pointer"
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </button>

              <button
                onClick={() => { logout(); handleNavClick('landing'); }}
                className="flex items-center space-x-3 w-full px-4 py-2.5 text-sm font-bold text-red-400 hover:bg-red-950/20 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-gray-800/80 mt-2 flex flex-col space-y-2 px-3">
              <button
                onClick={() => handleNavClick('login')}
                className="w-full py-2.5 text-sm font-semibold text-gray-300 hover:text-white text-center rounded-xl border border-gray-800 cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => handleNavClick('signup')}
                className="w-full py-2.5 text-sm font-bold text-white bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-center rounded-xl cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
