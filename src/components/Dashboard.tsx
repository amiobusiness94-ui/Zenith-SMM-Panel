/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useSMM } from '../context/SMMContext';
import { 
  Wallet, 
  ShoppingBag, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  PlusCircle, 
  Send, 
  Flame, 
  Coins, 
  LifeBuoy, 
  ListOrdered,
  BellRing
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { currentUser, orders, announcements, transactions } = useSMM();

  if (!currentUser) return null;

  // Filter orders for active user
  const userOrders = orders.filter(o => o.userId === currentUser.uid);
  const completedOrders = userOrders.filter(o => o.status === 'completed').length;
  const pendingOrders = userOrders.filter(o => o.status === 'pending' || o.status === 'processing').length;
  const totalSpent = userOrders.reduce((sum, o) => sum + o.charge, 0);

  // Generate 7-day spending dataset for Recharts
  const chartData = [
    { day: 'Mon', amount: 80 },
    { day: 'Tue', amount: 150 },
    { day: 'Wed', amount: totalSpent > 200 ? 210 : 120 },
    { day: 'Thu', amount: totalSpent > 400 ? 340 : 180 },
    { day: 'Fri', amount: totalSpent > 600 ? 510 : 220 },
    { day: 'Sat', amount: totalSpent > 800 ? 730 : 310 },
    { day: 'Sun', amount: totalSpent > 0 ? Number(totalSpent.toFixed(0)) : 1250 }
  ];

  return (
    <div className="space-y-6 pb-24 md:pb-6" id="user-dashboard-wrapper">
      {/* Header Greeting & Referral Link */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[#111827] border border-gray-800 p-6 rounded-3xl gap-4 shadow-xl" id="dashboard-header-greet">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Welcome back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">{currentUser.name}</span>
            <Flame className="h-5 w-5 text-amber-500 animate-bounce" />
          </h1>
          <p className="text-xs text-gray-400 mt-1">Ready to scale your social media presence? View your live balance & campaigns below.</p>
        </div>

        {/* Affiliate Quick Link */}
        <div className="w-full md:w-auto bg-[#0B1120] border border-gray-800/80 p-3 rounded-2xl flex items-center justify-between gap-4">
          <div>
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">YOUR REFERRAL LINK</span>
            <span className="text-xs font-mono font-bold text-[#6366F1] truncate max-w-[200px] block">https://smm.pro/ref/{currentUser.referralCode}</span>
          </div>
          <button 
            onClick={() => onNavigate('affiliate')}
            className="p-2 bg-gradient-to-tr from-[#6366F1]/10 to-[#8B5CF6]/10 text-[#6366F1] hover:text-white border border-[#6366F1]/20 hover:bg-[#6366F1]/40 rounded-xl transition cursor-pointer"
            title="Manage Affiliates"
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Broadcast ticker announcement */}
      {announcements.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-950/40 via-[#111827] to-[#111827] border-l-4 border-[#6366F1] p-4 rounded-r-2xl flex items-center justify-between" id="dashboard-announcement-ticker">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-900/40 text-[#6366F1] rounded-xl">
              <BellRing className="h-4 w-4 animate-swing" />
            </div>
            <div>
              <span className="text-xs font-bold text-gray-200 block">{announcements[0].title}</span>
              <p className="text-[11px] text-gray-400 truncate max-w-[250px] sm:max-w-xl mt-0.5">{announcements[0].content}</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('landing')}
            className="text-xs font-bold text-[#6366F1] hover:text-[#8B5CF6] px-3 py-1 bg-indigo-950/40 border border-indigo-900 rounded-lg cursor-pointer transition"
          >
            View FAQ
          </button>
        </div>
      )}

      {/* Overview Stat Widgets */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6" id="dashboard-overview-counters">
        {/* Balance Card */}
        <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl flex flex-col justify-between shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#22C55E]/5 rounded-full blur-2xl group-hover:bg-[#22C55E]/10 transition"></div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Wallet Balance</span>
            <div className="p-2 bg-green-950/40 text-[#22C55E] rounded-xl border border-green-500/10">
              <Wallet className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">₹{currentUser.walletBalance.toFixed(2)}</span>
            <button 
              onClick={() => onNavigate('add-funds')}
              className="mt-3 w-full py-1.5 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-1 shadow-md shadow-[#6366F1]/10 active:scale-95 transition cursor-pointer"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Add Funds</span>
            </button>
          </div>
        </div>

        {/* Total Spent Card */}
        <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Spent</span>
            <div className="p-2 bg-indigo-950/40 text-[#6366F1] rounded-xl border border-indigo-500/10">
              <Coins className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">₹{totalSpent.toFixed(2)}</span>
            <p className="text-[10px] text-gray-400 mt-2">📊 Across {userOrders.length} orders placed</p>
          </div>
        </div>

        {/* Completed Campaigns Card */}
        <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Completed Orders</span>
            <div className="p-2 bg-green-950/40 text-green-400 rounded-xl border border-green-500/10">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">{completedOrders}</span>
            <p className="text-[10px] text-green-400 mt-2">🚀 100% Filled successfully</p>
          </div>
        </div>

        {/* Pending Campaigns Card */}
        <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Pending</span>
            <div className="p-2 bg-amber-950/40 text-amber-500 rounded-xl border border-amber-500/10">
              <Clock className="h-4 w-4 animate-spin-slow" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">{pendingOrders}</span>
            <p className="text-[10px] text-amber-500 mt-2">⚙️ Processing in system servers</p>
          </div>
        </div>
      </div>

      {/* Analytics Graph & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-analytics-grid">
        {/* Spend Graph Card */}
        <div className="lg:col-span-2 bg-[#111827] border border-gray-800 p-5 sm:p-6 rounded-3xl shadow-xl flex flex-col" id="dashboard-chart-card">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Spend Overview</h3>
              <p className="text-[11px] text-gray-500">Track your weekly SMM campaign expenses</p>
            </div>
            <span className="text-xs font-bold text-green-400 bg-green-950/40 border border-green-500/20 px-2.5 py-1 rounded-lg">₹{totalSpent > 0 ? '+15%' : '0%'}</span>
          </div>
          
          {/* Recharts wrapper */}
          <div className="flex-1 h-64 min-h-[250px]" id="dashboard-chart-canvas">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#111827" />
                <XAxis dataKey="day" stroke="#4B5563" fontSize={11} tickLine={false} />
                <YAxis stroke="#4B5563" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px' }}
                  labelStyle={{ color: '#9CA3AF', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#FFF', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorSpent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick buttons & Referral Card */}
        <div className="space-y-6" id="dashboard-side-widgets">
          {/* Quick Buttons Grid */}
          <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl shadow-xl">
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => onNavigate('new-order')}
                className="p-4 bg-[#0B1120] border border-gray-800 hover:border-[#6366F1] hover:bg-[#6366F1]/5 rounded-2xl flex flex-col items-center justify-center text-center group transition cursor-pointer"
              >
                <Flame className="h-5 w-5 text-indigo-400 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-gray-300 mt-2">New Order</span>
              </button>
              
              <button 
                onClick={() => onNavigate('add-funds')}
                className="p-4 bg-[#0B1120] border border-gray-800 hover:border-[#6366F1] hover:bg-[#6366F1]/5 rounded-2xl flex flex-col items-center justify-center text-center group transition cursor-pointer"
              >
                <Wallet className="h-5 w-5 text-green-400 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-gray-300 mt-2">Add Funds</span>
              </button>

              <button 
                onClick={() => onNavigate('services')}
                className="p-4 bg-[#0B1120] border border-gray-800 hover:border-[#6366F1] hover:bg-[#6366F1]/5 rounded-2xl flex flex-col items-center justify-center text-center group transition cursor-pointer"
              >
                <ListOrdered className="h-5 w-5 text-[#8B5CF6] group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-gray-300 mt-2">Services</span>
              </button>

              <button 
                onClick={() => onNavigate('tickets')}
                className="p-4 bg-[#0B1120] border border-gray-800 hover:border-[#6366F1] hover:bg-[#6366F1]/5 rounded-2xl flex flex-col items-center justify-center text-center group transition cursor-pointer"
              >
                <LifeBuoy className="h-5 w-5 text-amber-500 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-gray-300 mt-2">Support</span>
              </button>
            </div>
          </div>

          {/* Referral card */}
          <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl shadow-xl relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#8B5CF6]/5 rounded-full blur-xl group-hover:bg-[#8B5CF6]/10 transition"></div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 bg-purple-950/40 text-[#8B5CF6] rounded-xl border border-purple-500/10">
                <Coins className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Affiliate Earnings</h4>
                <p className="text-[10px] text-gray-400">Invite friends & get 5% lifetime bonus</p>
              </div>
            </div>
            <div className="bg-[#0B1120] border border-gray-800/60 p-4 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-gray-500 block">AVAILABLE COMMISSION</span>
                <span className="text-xl font-black text-white">₹{currentUser.referralEarnings.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => onNavigate('affiliate')}
                className="text-xs font-bold text-white bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-4 py-2 rounded-xl active:scale-95 cursor-pointer transition shadow-sm"
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-5 sm:p-6 shadow-xl" id="dashboard-recent-orders">
        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="text-base font-bold text-white">Recent SMM Campaigns</h3>
            <p className="text-[11px] text-gray-500">Track and monitor your latest orders real-time</p>
          </div>
          <button 
            onClick={() => onNavigate('orders')}
            className="text-xs font-bold text-[#6366F1] hover:text-[#8B5CF6] cursor-pointer transition"
          >
            See All Orders
          </button>
        </div>

        {userOrders.length === 0 ? (
          <div className="text-center py-10 bg-[#0B1120]/40 border border-dashed border-gray-800 rounded-2xl" id="dashboard-empty-state">
            <ShoppingBag className="h-10 w-10 text-gray-600 mx-auto mb-3" />
            <p className="text-sm font-semibold text-gray-400">No campaigns launched yet!</p>
            <p className="text-[10px] text-gray-500 mt-1">Get started by launching a high-speed SMM campaign on our New Order page.</p>
            <button 
              onClick={() => onNavigate('new-order')}
              className="mt-4 px-4 py-2 bg-[#6366F1] hover:bg-[#8B5CF6] text-white text-xs font-bold rounded-xl active:scale-95 cursor-pointer transition"
            >
              Launch First Campaign
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto" id="dashboard-orders-table-container">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Campaign Name</th>
                  <th className="py-3 px-4">Quantity</th>
                  <th className="py-3 px-4">Cost</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/40 text-xs">
                {userOrders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-gray-800/10 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-gray-300">{order.id}</td>
                    <td className="py-3.5 px-4 max-w-[220px] truncate">
                      <span className="font-semibold text-white block">{order.serviceName}</span>
                      <a href={order.link} target="_blank" rel="noopener noreferrer" className="text-[10px] text-indigo-400 truncate hover:underline block mt-0.5">{order.link}</a>
                    </td>
                    <td className="py-3.5 px-4 text-gray-300 font-medium">{order.quantity.toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-white font-extrabold">₹{order.charge.toFixed(2)}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
