/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { LayoutGrid, Globe, Shield, RefreshCw, CheckCircle2, AlertCircle, ShoppingCart } from 'lucide-react';

export const ChildPanel: React.FC = () => {
  const { currentUser, placeOrder } = useSMM();

  const [domain, setDomain] = useState('');
  const [currency, setCurrency] = useState('INR');
  
  // Submit feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!currentUser) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!domain.trim()) {
      setErrorMsg("Please enter a valid domain name.");
      return;
    }

    if (currentUser.walletBalance < 1000) {
      setErrorMsg("Insufficient wallet balance. SMM reseller panels cost ₹1,000/month. Please deposit funds first.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Deduct funds by creating a special Child Panel order
      // Using first service or generic SMM service
      await placeOrder("SRV_INSTA_01", `Child Panel Setup: ${domain}`, 1000);
      setSuccessMsg(`🎉 SMM Child Panel Requested! Your white-label reseller panel setup for domain "${domain}" is under processing. Our DevOps engineers will point nameservers within 24 hours.`);
      setDomain('');
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred during setup.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24 md:pb-6" id="child-panel-wrapper">
      {/* Form configuration panel */}
      <div className="lg:col-span-2 bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between" id="child-panel-form-box">
        <div>
          <div className="flex items-center space-x-3 border-b border-gray-800 pb-4 mb-6">
            <div className="bg-[#6366F1]/10 text-[#6366F1] p-2.5 rounded-xl border border-[#6366F1]/10">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Order SMM Child Panel</h2>
              <p className="text-xs text-gray-500">Launch your own branded white-label SMM reselling business</p>
            </div>
          </div>

          {/* Feedback alerts */}
          {errorMsg && (
            <div className="mb-5 bg-red-950/40 border border-red-500/30 text-red-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5 animate-pulse">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-5 bg-green-950/40 border border-green-500/30 text-green-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" id="child-panel-actual-form">
            {/* Domain input */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">1. Your Custom Domain</label>
              <input
                type="text"
                required
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="e.g. www.virsocials.com (Buy from Namecheap/GoDaddy)"
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-semibold"
              />
              <p className="text-[10px] text-gray-500 mt-1.5 font-mono">Point your domain Nameservers to: <code className="text-indigo-400 font-bold bg-[#0B1120] p-0.5 rounded">ns1.smmpro.net</code> and <code className="text-indigo-400 font-bold bg-[#0B1120] p-0.5 rounded">ns2.smmpro.net</code></p>
            </div>

            {/* Currency */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">2. Portal Default Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-sm text-gray-200 rounded-2xl py-3.5 px-4 focus:outline-none font-semibold cursor-pointer"
              >
                <option value="INR">INR (Indian Rupee - ₹)</option>
                <option value="USD">USD (US Dollar - $)</option>
              </select>
            </div>

            {/* Hosting cost overview card */}
            <div className="bg-[#0B1120] border border-gray-800 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[9px] font-bold text-gray-500 uppercase">MONTHLY HOSTING COST</span>
                <p className="text-xs text-gray-400 mt-1">Includes secure SSL, databases & unlimited bandwidth</p>
              </div>
              <span className="text-xl font-black text-[#22C55E]">₹1,000 / month</span>
            </div>

            {/* Submit buying trigger */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 text-white font-bold rounded-2xl shadow-lg shadow-[#6366F1]/10 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              id="buy-child-panel-btn"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Purchase Branded Child Panel</span>
            </button>
          </form>
        </div>
      </div>

      {/* Child Panel Benefits catalog */}
      <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between" id="child-panel-benefits-box">
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1">
            <Shield className="h-4 w-4 text-[#8B5CF6]" />
            <span>Reseller Perks</span>
          </h3>

          <ul className="space-y-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="p-1 bg-[#6366F1]/10 text-[#6366F1] rounded border border-[#6366F1]/20 mt-0.5 shrink-0 text-[10px] font-bold font-mono">01</span>
              <div>
                <strong className="text-gray-200 block">Fully Branded Platform</strong>
                Your panel runs under your own domain name with no SMM branding visible anywhere.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="p-1 bg-[#6366F1]/10 text-[#6366F1] rounded border border-[#6366F1]/20 mt-0.5 shrink-0 text-[10px] font-bold font-mono">02</span>
              <div>
                <strong className="text-gray-200 block">Auto Sync Services</strong>
                All of our categories, pricing structures, and API connections sync seamlessly to your backend.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="p-1 bg-[#6366F1]/10 text-[#6366F1] rounded border border-[#6366F1]/20 mt-0.5 shrink-0 text-[10px] font-bold font-mono">03</span>
              <div>
                <strong className="text-gray-200 block">Own Markup Profit Margins</strong>
                Set custom percentage pricing markups (e.g., +20% cost) and profit directly on auto-pilot.
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
