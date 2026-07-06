/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { ShoppingBag, Search, ExternalLink, Calendar, PlusCircle, Sparkles } from 'lucide-react';
import { OrderStatus } from '../types';

interface OrderHistoryProps {
  onNavigateToNewOrder: () => void;
}

export const OrderHistory: React.FC<OrderHistoryProps> = ({ onNavigateToNewOrder }) => {
  const { currentUser, orders } = useSMM();
  const [activeTab, setActiveTab] = useState<'all' | OrderStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!currentUser) return null;

  // Filter only current user's orders
  const userOrders = orders.filter(o => o.userId === currentUser.uid);

  const filteredOrders = userOrders.filter(order => {
    const matchesTab = activeTab === 'all' || order.status === activeTab;
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          order.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          order.link.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const tabs: { id: 'all' | OrderStatus; label: string; count: number }[] = [
    { id: 'all', label: 'All Orders', count: userOrders.length },
    { id: 'pending', label: 'Pending', count: userOrders.filter(o => o.status === 'pending').length },
    { id: 'processing', label: 'Processing', count: userOrders.filter(o => o.status === 'processing').length },
    { id: 'completed', label: 'Completed', count: userOrders.filter(o => o.status === 'completed').length },
    { id: 'cancelled', label: 'Cancelled', count: userOrders.filter(o => o.status === 'cancelled').length }
  ];

  return (
    <div className="space-y-6 pb-24 md:pb-6" id="order-history-wrapper">
      {/* Header card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#111827] border border-gray-800 p-6 rounded-3xl gap-4 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-1.5">
            <ShoppingBag className="h-5 w-5 text-[#6366F1]" />
            <span>My Campaign History</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">Track and monitor your social growth orders real-time</p>
        </div>

        <button
          onClick={onNavigateToNewOrder}
          className="px-4 py-2.5 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 text-white font-bold text-xs rounded-xl flex items-center space-x-1 shadow-lg shadow-[#6366F1]/10 cursor-pointer transition"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>Launch SMM Campaign</span>
        </button>
      </div>

      {/* Tabs list & Search bar */}
      <div className="bg-[#111827] border border-gray-800 p-4 rounded-3xl space-y-4 shadow-lg">
        {/* Horizontal tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none" id="order-tabs-scroll-container">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#6366F1] text-white'
                  : 'bg-[#0B1120] border border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-black ${activeTab === tab.id ? 'bg-white text-[#6366F1]' : 'bg-gray-800 text-gray-400'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex items-center">
          <Search className="absolute left-3.5 h-4 w-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search campaigns by Order ID, keywords, or target link URL..."
            className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3 px-4 pl-10 text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Main Campaign List Table */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl overflow-hidden shadow-xl" id="orders-history-table-container">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3.5 px-4 w-28">Order ID</th>
                <th className="py-3.5 px-4">Campaign Target Details</th>
                <th className="py-3.5 px-4 text-center">Platform/Category</th>
                <th className="py-3.5 px-4 text-center w-28">Quantity</th>
                <th className="py-3.5 px-4 text-center w-24">Charge</th>
                <th className="py-3.5 px-4 text-center w-24">Delivery Speed</th>
                <th className="py-3.5 px-4 text-center w-28">Campaign Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/40 text-xs">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-gray-500 font-semibold">
                    <ShoppingBag className="h-10 w-10 text-gray-600 mx-auto mb-3" />
                    <span>No matching campaigns found under this status filter.</span>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-800/10 transition">
                    <td className="py-4.5 px-4 font-mono font-extrabold text-gray-300">
                      <div>{order.id}</div>
                      <span className="text-[9px] text-gray-500 font-normal flex items-center gap-1 mt-1">
                        <Calendar className="h-2.5 w-2.5" />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="py-4.5 px-4 max-w-sm">
                      <div className="flex flex-col">
                        <span className="font-extrabold text-white text-xs sm:text-sm leading-snug">{order.serviceName}</span>
                        <a 
                          href={order.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-[10px] text-indigo-400 truncate hover:underline flex items-center space-x-1 mt-1 font-medium"
                        >
                          <span className="truncate max-w-xs">{order.link}</span>
                          <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                        </a>
                      </div>
                    </td>
                    <td className="py-4.5 px-4 text-center text-gray-400 font-semibold max-w-[120px] truncate">
                      {order.categoryName.split(' (')[0]}
                    </td>
                    <td className="py-4.5 px-4 text-center text-white font-extrabold font-mono">
                      {order.quantity.toLocaleString()}
                    </td>
                    <td className="py-4.5 px-4 text-center text-[#22C55E] font-black text-sm">
                      ₹{order.charge.toFixed(2)}
                    </td>
                    <td className="py-4.5 px-4 text-center text-gray-400 font-bold">
                      {order.averageTime}
                    </td>
                    <td className="py-4.5 px-4 text-center">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black border ${
                        order.status === 'completed' 
                          ? 'bg-green-950/40 text-green-400 border-green-500/20' 
                          : order.status === 'pending'
                          ? 'bg-blue-950/40 text-blue-400 border-blue-500/20'
                          : order.status === 'processing'
                          ? 'bg-amber-950/40 text-amber-400 border-amber-500/20'
                          : 'bg-red-950/40 text-red-400 border-red-500/20'
                      }`}>
                        {order.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
