/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { 
  ShieldCheck, 
  Users, 
  ShoppingBag, 
  Coins, 
  LifeBuoy, 
  PlusCircle, 
  Check, 
  X, 
  Trash2, 
  Volume2, 
  Lock, 
  Unlock, 
  Edit,
  Eye,
  Send,
  AlertCircle
} from 'lucide-react';
import { OrderStatus, TicketStatus } from '../types';

export const AdminPanel: React.FC = () => {
  const { 
    currentUser, 
    users, 
    services, 
    categories, 
    orders, 
    transactions, 
    tickets, 
    announcements, 
    addService, 
    deleteService, 
    updateOrderStatus, 
    approveTransaction, 
    rejectTransaction, 
    setUserBannedState, 
    updateUserWallet,
    adminReplyTicket, 
    closeTicket, 
    createAnnouncement 
  } = useSMM();

  // Selected sub-tab
  const [activeSubTab, setActiveSubTab] = useState<'metrics' | 'services' | 'orders' | 'deposits' | 'support' | 'users' | 'broadcast'>('metrics');

  // 1. Service Manager Form States
  const [srvCategory, setSrvCategory] = useState('');
  const [srvName, setSrvName] = useState('');
  const [srvRate, setSrvRate] = useState<number | ''>('');
  const [srvMin, setSrvMin] = useState<number | ''>('');
  const [srvMax, setSrvMax] = useState<number | ''>('');
  const [srvDesc, setSrvDesc] = useState('');
  const [srvRefill, setSrvRefill] = useState(true);
  const [srvCancel, setSrvCancel] = useState(true);

  // 2. Broadcast Announcement State
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  // 3. User Wallet Adjuster States
  const [adjustingUserId, setAdjustingUserId] = useState<string | null>(null);
  const [walletAmount, setWalletAmount] = useState<number | ''>('');

  // 4. Ticket Resolver States
  const [activeTicketId, setActiveTicketId] = useState<string | null>(null);
  const [ticketReplyText, setTicketReplyText] = useState('');

  // 5. Image preview overlay state
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-[400px] flex flex-col justify-center items-center text-center p-8 bg-[#111827] border border-gray-800 rounded-3xl" id="admin-forbidden-view">
        <Lock className="h-12 w-12 text-red-500 mb-4 animate-pulse" />
        <h2 className="text-xl font-bold text-white">Administrative Entry Restricted</h2>
        <p className="text-xs text-gray-500 mt-1 max-w-sm">Please log in using credentials admin@example.com / admin123 to unlock full admin capabilities.</p>
      </div>
    );
  }

  // Derived Metrics
  const totalUsers = users.length;
  const totalOrders = orders.length;
  const platformRevenue = transactions.filter(t => t.status === 'approved').reduce((sum, t) => sum + t.amount, 0);
  const pendingDepositsCount = transactions.filter(t => t.status === 'pending').length;
  const unansweredTicketsCount = tickets.filter(t => t.status === 'open').length;

  // Handle Add Service Form Submit
  const handleAddServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!srvCategory || !srvName || !srvRate || !srvMin || !srvMax) return;

    addService({
      categoryId: srvCategory,
      name: srvName,
      ratePer1000: Number(srvRate),
      minQty: Number(srvMin),
      maxQty: Number(srvMax),
      description: srvDesc || 'Instant premium fulfillment delivery.',
      averageTime: 'Instant - 1 Hour',
      refillSupport: srvRefill,
      cancelSupport: srvCancel,
      active: true
    });

    // Reset Form
    setSrvName('');
    setSrvRate('');
    setSrvMin('');
    setSrvMax('');
    setSrvDesc('');
    alert("SMM Service Added successfully to public catalog!");
  };

  // Handle Broadcast Announcement Submit
  const handleBroadcastSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;

    createAnnouncement(annTitle, annContent);
    setAnnTitle('');
    setAnnContent('');
    alert("Alert ticker broadcasted successfully on all client panels!");
  };

  // Handle Admin Ticket Reply Submit
  const handleTicketReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicketId || !ticketReplyText.trim()) return;

    adminReplyTicket(activeTicketId, ticketReplyText);
    setTicketReplyText('');
  };

  // Handle wallet adjustment submit
  const handleWalletAdjustSubmit = (userId: string) => {
    if (walletAmount === '' || typeof walletAmount !== 'number') return;
    updateUserWallet(userId, walletAmount);
    setAdjustingUserId(null);
    setWalletAmount('');
    alert("User wallet balance adjusted successfully!");
  };

  return (
    <div className="space-y-6 pb-24 md:pb-6" id="admin-panel-wrapper">
      {/* Admin Title Board */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gradient-to-r from-[#111827] to-slate-900 border border-gray-800 p-6 rounded-3xl gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-[#6366F1]/10 text-[#6366F1] rounded-2xl border border-[#6366F1]/10">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Master Administration Board</h2>
            <p className="text-xs text-gray-500 mt-1">Configure APIs, verify payouts, answer chats, and monitor metrics</p>
          </div>
        </div>

        {/* Dynamic metrics quick badges */}
        <div className="flex space-x-2">
          <span className="text-[10px] font-bold text-amber-400 bg-amber-950/40 border border-amber-500/20 px-2.5 py-1.5 rounded-xl">
            {pendingDepositsCount} deposits pending
          </span>
          <span className="text-[10px] font-bold text-blue-400 bg-blue-950/40 border border-blue-500/20 px-2.5 py-1.5 rounded-xl">
            {unansweredTicketsCount} tickets open
          </span>
        </div>
      </div>

      {/* Admin Navigation Sub-Tabs */}
      <div className="bg-[#111827] border border-gray-800 p-3 rounded-2xl flex flex-wrap gap-2 shadow-lg" id="admin-subtabs-bar">
        {[
          { id: 'metrics', label: 'Overview Metrics', icon: Users },
          { id: 'services', label: 'Service Catalog', icon: PlusCircle },
          { id: 'orders', label: 'Orchestrate Orders', icon: ShoppingBag },
          { id: 'deposits', label: 'Payout Requests', icon: Coins },
          { id: 'support', label: 'Resolve Chats', icon: LifeBuoy },
          { id: 'users', label: 'User Toggles', icon: Users },
          { id: 'broadcast', label: 'Broadcast System', icon: Volume2 }
        ].map(sub => {
          const Icon = sub.icon;
          return (
            <button
              key={sub.id}
              onClick={() => {
                setActiveSubTab(sub.id as any);
                if (sub.id === 'services' && categories.length > 0 && !srvCategory) {
                  setSrvCategory(categories[0].id);
                }
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition cursor-pointer shrink-0 ${
                activeSubTab === sub.id
                  ? 'bg-[#6366F1] text-white'
                  : 'bg-[#0B1120] border border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{sub.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. OVERVIEW METRICS TAB */}
      {activeSubTab === 'metrics' && (
        <div className="space-y-6" id="admin-tab-metrics">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl text-center shadow-md">
              <Users className="h-6 w-6 text-indigo-400 mx-auto mb-2" />
              <span className="text-[10px] text-gray-500 font-bold uppercase block">Total Platform Users</span>
              <span className="text-2xl font-black text-white mt-1 block">{totalUsers}</span>
            </div>
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl text-center shadow-md">
              <ShoppingBag className="h-6 w-6 text-purple-400 mx-auto mb-2" />
              <span className="text-[10px] text-gray-500 font-bold uppercase block">All-Time SMM Orders</span>
              <span className="text-2xl font-black text-white mt-1 block">{totalOrders}</span>
            </div>
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl text-center shadow-md">
              <Coins className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <span className="text-[10px] text-gray-500 font-bold uppercase block">Cumulative Revenue</span>
              <span className="text-2xl font-black text-white mt-1 block">₹{platformRevenue.toLocaleString()}</span>
            </div>
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl text-center shadow-md">
              <LifeBuoy className="h-6 w-6 text-amber-500 mx-auto mb-2" />
              <span className="text-[10px] text-gray-500 font-bold uppercase block">Unanswered Tickets</span>
              <span className="text-2xl font-black text-white mt-1 block">{unansweredTicketsCount}</span>
            </div>
          </div>

          {/* Detailed statistics table on users signup logs */}
          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Latest Registration Timeline</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-3 px-4">UID</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Wallet Balance</th>
                    <th className="py-3 px-4 text-center">Banned Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/40">
                  {users.slice(0, 8).map(u => (
                    <tr key={u.uid} className="hover:bg-gray-800/10 transition">
                      <td className="py-3 px-4 font-mono font-bold text-gray-400">{u.uid}</td>
                      <td className="py-3 px-4 font-semibold text-white">{u.name} {u.role === 'admin' && <span className="text-[8px] bg-[#6366F1]/20 border border-[#6366F1]/30 text-[#6366F1] font-bold px-1.5 py-0.2 rounded ml-1">MASTER</span>}</td>
                      <td className="py-3 px-4 text-gray-400 font-medium">{u.email}</td>
                      <td className="py-3 px-4 font-extrabold text-white">₹{u.walletBalance.toFixed(2)}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.banned ? 'bg-red-950/40 text-red-400 border border-red-500/10' : 'bg-green-950/40 text-green-400 border border-green-500/10'}`}>
                          {u.banned ? 'BANNED' : 'ACTIVE'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. SERVICES CATALOG MANAGER */}
      {activeSubTab === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="admin-tab-services">
          {/* Create Service form */}
          <div className="lg:col-span-1 bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl h-fit">
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Add SMM Service</h3>
            
            <form onSubmit={handleAddServiceSubmit} className="space-y-4" id="admin-add-service-form">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Category</label>
                <select
                  value={srvCategory}
                  onChange={(e) => setSrvCategory(e.target.value)}
                  className="w-full bg-[#0B1120] border border-gray-800 text-xs rounded-xl py-2 px-3 text-white focus:outline-none focus:border-[#6366F1] font-semibold"
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Service Name</label>
                <input
                  type="text"
                  required
                  value={srvName}
                  onChange={(e) => setSrvName(e.target.value)}
                  placeholder="e.g. Instagram Followers High Speed HQ"
                  className="w-full bg-[#0B1120] border border-gray-800 text-xs rounded-xl py-2 px-3 text-white focus:outline-none focus:border-[#6366F1] font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Rate per 1,000 units (INR)</label>
                <input
                  type="number"
                  required
                  value={srvRate}
                  onChange={(e) => setSrvRate(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="e.g. 150.50"
                  className="w-full bg-[#0B1120] border border-gray-800 text-xs rounded-xl py-2 px-3 text-white focus:outline-none focus:border-[#6366F1] font-semibold font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Min Qty</label>
                  <input
                    type="number"
                    required
                    value={srvMin}
                    onChange={(e) => setSrvMin(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 100"
                    className="w-full bg-[#0B1120] border border-gray-800 text-xs rounded-xl py-2 px-3 text-white focus:outline-none focus:border-[#6366F1] font-semibold font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Max Qty</label>
                  <input
                    type="number"
                    required
                    value={srvMax}
                    onChange={(e) => setSrvMax(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 50000"
                    className="w-full bg-[#0B1120] border border-gray-800 text-xs rounded-xl py-2 px-3 text-white focus:outline-none focus:border-[#6366F1] font-semibold font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Technical Specs & Description</label>
                <textarea
                  rows={4}
                  value={srvDesc}
                  onChange={(e) => setSrvDesc(e.target.value)}
                  placeholder="Start Time: 0-1h&#10;Speed: 10K/Day&#10;Drop: No Drop"
                  className="w-full bg-[#0B1120] border border-gray-800 text-xs rounded-xl py-2 px-3 text-white focus:outline-none focus:border-[#6366F1] font-mono resize-none"
                />
              </div>

              {/* Refill cancel toggles */}
              <div className="flex space-x-4 pt-2 text-xs">
                <label className="flex items-center space-x-2 text-gray-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={srvRefill}
                    onChange={(e) => setSrvRefill(e.target.checked)}
                    className="rounded border-gray-800 bg-[#0B1120] text-[#6366F1] focus:ring-0"
                  />
                  <span>Refill Support</span>
                </label>
                <label className="flex items-center space-x-2 text-gray-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={srvCancel}
                    onChange={(e) => setSrvCancel(e.target.checked)}
                    className="rounded border-gray-800 bg-[#0B1120] text-[#6366F1] focus:ring-0"
                  />
                  <span>Cancel Support</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Launch Active Service
              </button>
            </form>
          </div>

          {/* Services list with deletion controller */}
          <div className="lg:col-span-2 bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl">
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Active Services Directory</h3>
            <div className="overflow-y-auto max-h-[500px] space-y-3 pr-1" id="admin-services-list-container">
              {services.map(srv => (
                <div key={srv.id} className="bg-[#0B1120] border border-gray-800/80 rounded-2xl p-4 flex justify-between items-center" id={`admin-service-row-${srv.id}`}>
                  <div>
                    <span className="text-[9px] font-mono font-bold text-gray-500 uppercase">{srv.id}</span>
                    <h4 className="text-xs sm:text-sm font-extrabold text-white mt-1">{srv.name}</h4>
                    <div className="flex items-center space-x-3 text-[10px] text-gray-400 mt-2">
                      <span>Rate: <strong className="text-[#22C55E]">₹{srv.ratePer1000.toFixed(2)}</strong></span>
                      <span>Min/Max: <strong>{srv.minQty}-{srv.maxQty}</strong></span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm("Are you sure you want to delete this service permanently?")) {
                        deleteService(srv.id);
                      }
                    }}
                    className="p-2.5 bg-red-950/40 text-red-400 hover:bg-red-950 border border-red-500/20 hover:text-white rounded-xl active:scale-95 transition cursor-pointer"
                    title="Delete SMM Service"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. ORDERS ORCHESTRATOR */}
      {activeSubTab === 'orders' && (
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl" id="admin-tab-orders">
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">System Orders Orchestrator</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Campaign Name</th>
                  <th className="py-3 px-4">Target Destination</th>
                  <th className="py-3 px-4">Quantity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Modify State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/40">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-500 font-semibold">No active SMM orders placed in system.</td>
                  </tr>
                ) : (
                  orders.map(ord => (
                    <tr key={ord.id} className="hover:bg-gray-800/10 transition">
                      <td className="py-3.5 px-4 font-mono font-bold text-gray-300">{ord.id}</td>
                      <td className="py-3.5 px-4 font-bold text-white max-w-[180px] truncate">{ord.serviceName}</td>
                      <td className="py-3.5 px-4 text-indigo-400 truncate max-w-[180px] font-medium">{ord.link}</td>
                      <td className="py-3.5 px-4 font-bold text-gray-300 font-mono">{ord.quantity.toLocaleString()}</td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          ord.status === 'completed' ? 'bg-green-950/40 text-green-400' :
                          ord.status === 'pending' ? 'bg-blue-950/40 text-blue-400' :
                          ord.status === 'processing' ? 'bg-amber-950/40 text-amber-500' : 'bg-red-950/40 text-red-400'
                        }`}>
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex justify-center space-x-1.5">
                          {(['pending', 'processing', 'completed', 'cancelled'] as OrderStatus[]).map((st) => (
                            <button
                              key={st}
                              onClick={() => updateOrderStatus(ord.id, st)}
                              className={`px-2 py-1 text-[9px] font-bold rounded cursor-pointer ${
                                ord.status === st
                                  ? 'bg-[#6366F1] text-white'
                                  : 'bg-[#0B1120] border border-gray-800 text-gray-400 hover:text-white'
                              }`}
                            >
                              {st.substring(0, 4)}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. DEPOSITS/WALLET REQUESTS APPROVER */}
      {activeSubTab === 'deposits' && (
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl" id="admin-tab-deposits">
          <h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">Deposits & Payout Verification Desk</h3>
          
          <div className="space-y-4" id="admin-deposit-approvals-container">
            {transactions.filter(t => t.status === 'pending').length === 0 ? (
              <div className="text-center py-12 bg-[#0B1120]/40 border border-dashed border-gray-800 rounded-2xl">
                <p className="text-xs text-gray-500 font-semibold">No pending wallet deposit receipts at this hour.</p>
              </div>
            ) : (
              transactions.filter(t => t.status === 'pending').map(tx => (
                <div key={tx.id} className="bg-[#0B1120] border border-gray-800/80 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4" id={`admin-txn-card-${tx.id}`}>
                  <div className="flex items-start gap-4 flex-1">
                    {/* screenshot preview thumbnail */}
                    {tx.proofScreenshot && (
                      <div 
                        onClick={() => setPreviewImageUrl(tx.proofScreenshot)}
                        className="w-16 h-16 rounded-xl border border-gray-800 overflow-hidden cursor-pointer relative group bg-black shrink-0"
                        title="Click to zoom screenshot"
                      >
                        <img src={tx.proofScreenshot} alt="screenshot receipt" className="w-full h-full object-cover group-hover:scale-105 transition" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-[9px] text-white font-bold">Zoom</div>
                      </div>
                    )}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-black text-white">₹{tx.amount.toFixed(2)}</span>
                        <span className="text-[10px] text-[#6366F1] bg-[#6366F1]/10 px-2 py-0.2 rounded font-semibold uppercase">{tx.method} gateway</span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-1 font-semibold">UTR/Ref: <strong className="font-mono text-gray-200">{tx.transactionId}</strong></p>
                      <p className="text-[10px] text-gray-500 mt-1">Submitted: {new Date(tx.createdAt).toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex space-x-3.5 w-full md:w-auto">
                    <button
                      onClick={() => approveTransaction(tx.id)}
                      className="flex-1 md:flex-none px-4 py-2 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] hover:bg-[#22C55E] hover:text-white text-xs font-bold rounded-xl active:scale-95 cursor-pointer transition flex items-center justify-center gap-1"
                    >
                      <Check className="h-4 w-4" />
                      <span>Approve Deposit</span>
                    </button>
                    <button
                      onClick={() => rejectTransaction(tx.id)}
                      className="flex-1 md:flex-none px-4 py-2 bg-red-950/40 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white text-xs font-bold rounded-xl active:scale-95 cursor-pointer transition flex items-center justify-center gap-1"
                    >
                      <X className="h-4 w-4" />
                      <span>Reject Deposit</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 5. SUPPORT TICKETS RESOLVER */}
      {activeSubTab === 'support' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="admin-tab-support">
          {/* Active tickets list */}
          <div className="lg:col-span-1 bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl h-fit">
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Inquiries inbox</h3>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {tickets.map(tk => (
                <button
                  key={tk.id}
                  onClick={() => {
                    setActiveTicketId(tk.id);
                    setTicketReplyText('');
                  }}
                  className={`w-full text-left bg-[#0B1120] border p-4 rounded-2xl space-y-2 block transition cursor-pointer ${
                    activeTicketId === tk.id ? 'border-[#6366F1] bg-[#6366F1]/5' : 'border-gray-800/80 hover:border-gray-700/80'
                  }`}
                  id={`admin-ticket-btn-${tk.id}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-500 font-bold uppercase">{tk.id}</span>
                    <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${tk.status === 'open' ? 'bg-blue-950 text-blue-400' : 'bg-green-950 text-green-400'}`}>{tk.status}</span>
                  </div>
                  <h4 className="text-xs font-extrabold text-white truncate pr-2">{tk.subjectText}</h4>
                  <div className="flex justify-between text-[9px] text-gray-500 pt-1 border-t border-gray-800/60 mt-1.5">
                    <span>Messages: {tk.messages.length}</span>
                    <span>{new Date(tk.createdAt).toLocaleDateString()}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Ticket Chat Box */}
          <div className="lg:col-span-2 bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between" id="admin-ticket-chatbox">
            {activeTicketId ? (
              (() => {
                const tk = tickets.find(t => t.id === activeTicketId);
                if (!tk) return null;
                return (
                  <div className="flex flex-col h-[520px]">
                    <div className="flex justify-between items-center border-b border-gray-800 pb-4 mb-4">
                      <div>
                        <h3 className="text-sm font-extrabold text-white">{tk.subjectText}</h3>
                        <p className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">TICKET ID: {tk.id} • STATUS: {tk.status.toUpperCase()}</p>
                      </div>
                      
                      {tk.status !== 'closed' && (
                        <button
                          onClick={() => {
                            closeTicket(tk.id);
                            alert("Ticket marked as closed successfully!");
                          }}
                          className="px-3 py-1.5 bg-red-950/40 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white text-[10px] font-bold rounded-lg transition cursor-pointer"
                        >
                          Close Ticket
                        </button>
                      )}
                    </div>

                    {/* Chat scroller */}
                    <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2 bg-[#0B1120]/40 rounded-2xl border border-gray-800/60 shadow-inner">
                      {tk.messages.map((m, idx) => {
                        const isAdmin = m.sender === 'admin';
                        return (
                          <div key={idx} className={`flex ${isAdmin ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm ${
                              isAdmin 
                                ? 'bg-[#6366F1] text-white rounded-tr-none shadow-md shadow-[#6366F1]/10' 
                                : 'bg-[#111827] border border-gray-800 text-gray-100 rounded-tl-none'
                            }`}>
                              <div className="flex justify-between text-[10px] opacity-75 font-bold mb-1">
                                <span>{isAdmin ? 'Master Support Tech' : 'Client User'}</span>
                                <span>{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                              <p className="leading-relaxed whitespace-pre-line">{m.message}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Input Reply bar */}
                    {tk.status !== 'closed' ? (
                      <form onSubmit={handleTicketReplySubmit} className="relative flex items-center">
                        <input
                          type="text"
                          required
                          value={ticketReplyText}
                          onChange={(e) => setTicketReplyText(e.target.value)}
                          placeholder="Type administrative support response..."
                          className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-4 px-4 pr-16 text-white focus:outline-none font-semibold"
                        />
                        <button
                          type="submit"
                          className="absolute right-2.5 p-2.5 bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] text-white rounded-xl active:scale-95 transition cursor-pointer"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      </form>
                    ) : (
                      <div className="text-center py-3 bg-red-950/20 border border-red-500/20 rounded-xl">
                        <span className="text-xs text-red-400 font-bold">This support ticket has been closed. No further replies allowed.</span>
                      </div>
                    )}
                  </div>
                );
              })()
            ) : (
              <div className="text-center py-20">
                <LifeBuoy className="h-10 w-10 text-gray-600 mx-auto mb-3 animate-spin-slow" />
                <p className="text-xs text-gray-500">Select an active support ticket in the left inbox list to resolve queries and chat with client users.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. USER ACCOUNTS CONTROLLER */}
      {activeSubTab === 'users' && (
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl" id="admin-tab-users">
          <h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">User Account Operations</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4">UID</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Wallet Balance</th>
                  <th className="py-3 px-4 text-center">Banned State</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/40">
                {users.map(u => (
                  <tr key={u.uid} className="hover:bg-gray-800/10 transition">
                    <td className="py-4 px-4 font-mono font-bold text-gray-400">{u.uid}</td>
                    <td className="py-4 px-4 font-semibold text-white">{u.name}</td>
                    <td className="py-4 px-4 text-gray-400 font-medium">{u.email}</td>
                    <td className="py-4 px-4 font-mono">
                      {adjustingUserId === u.uid ? (
                        <div className="flex items-center space-x-1.5 max-w-[140px]">
                          <span className="text-gray-400 font-bold">₹</span>
                          <input
                            type="number"
                            value={walletAmount}
                            onChange={(e) => setWalletAmount(e.target.value === '' ? '' : Number(e.target.value))}
                            placeholder="Amount"
                            className="w-16 bg-[#0B1120] border border-gray-800 p-1 text-[11px] rounded text-white focus:outline-none"
                          />
                          <button
                            onClick={() => handleWalletAdjustSubmit(u.uid)}
                            className="px-1.5 py-1 bg-green-600 text-white rounded text-[9px] font-bold"
                          >
                            Set
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span className="font-extrabold text-white">₹{u.walletBalance.toFixed(2)}</span>
                          <button
                            onClick={() => {
                              setAdjustingUserId(u.uid);
                              setWalletAmount(u.walletBalance);
                            }}
                            className="text-[9px] text-indigo-400 font-bold hover:underline"
                          >
                            Adjust
                          </button>
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.banned 
                          ? 'bg-red-950 text-red-400 border border-red-500/10' 
                          : 'bg-green-950 text-green-400 border border-green-500/10'
                      }`}>
                        {u.banned ? 'Banned' : 'Active'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => setUserBannedState(u.uid, !u.banned)}
                          className={`px-3 py-1 text-[10px] font-bold rounded-xl active:scale-95 cursor-pointer transition ${
                            u.banned 
                              ? 'bg-green-950 text-green-400 border border-green-500/10 hover:bg-green-600 hover:text-white' 
                              : 'bg-red-950 text-red-400 border border-red-500/10 hover:bg-red-500 hover:text-white'
                          }`}
                        >
                          {u.banned ? 'Unban User' : 'Ban User'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 7. BROADCAST SYSTEM */}
      {activeSubTab === 'broadcast' && (
        <div className="max-w-2xl bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl" id="admin-tab-broadcast">
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Platform Alert Broadcasting</h3>
          <p className="text-xs text-gray-400 mb-5 leading-relaxed">
            Create a top-level alert ticker banner that scrolls across all registered platform users' dashboards instantly in real-time.
          </p>

          <form onSubmit={handleBroadcastSubmit} className="space-y-4" id="broadcast-ann-form">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Alert Ticker Title</label>
              <input
                type="text"
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="e.g. Paytm UPI server upgrades complete! 🚀"
                className="w-full bg-[#0B1120] border border-gray-800 text-xs sm:text-sm rounded-xl py-3 px-4 text-white focus:outline-none focus:border-[#6366F1] font-semibold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Scrolling Alert Content (Instructions / Guidance)</label>
              <textarea
                required
                rows={3}
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                placeholder="Paytm gateways are fully automated. Refill orders speed up +15%."
                className="w-full bg-[#0B1120] border border-gray-800 text-xs sm:text-sm rounded-xl py-3 px-4 text-white focus:outline-none focus:border-[#6366F1] font-medium resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 text-white font-bold text-xs rounded-xl transition cursor-pointer"
            >
              Broadcast Alert Ticker Now
            </button>
          </form>
        </div>
      )}

      {/* Screenshot Zoom modal overlay */}
      {previewImageUrl && (
        <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 transition" id="screenshot-zoom-overlay">
          <div className="relative max-w-xl w-full bg-[#111827] border border-gray-800 rounded-3xl p-4 shadow-2xl">
            <button
              onClick={() => setPreviewImageUrl(null)}
              className="absolute -top-3 -right-3 p-2 bg-[#111827] border border-gray-800 text-gray-400 hover:text-white rounded-full transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={previewImageUrl} alt="UTR Deposit Screen Zoomed" className="max-h-[500px] w-full object-contain rounded-2xl border border-gray-800" />
            <span className="text-[10px] text-gray-500 font-semibold block text-center mt-3">Zoom preview mode. Close using the close icon top right.</span>
          </div>
        </div>
      )}
    </div>
  );
};
