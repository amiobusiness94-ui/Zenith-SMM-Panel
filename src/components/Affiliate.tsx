/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { Share2, Users, Coins, ArrowUpRight, CheckCircle2, AlertCircle, Copy, Gift } from 'lucide-react';

export const Affiliate: React.FC = () => {
  const { currentUser, withdrawReferralEarnings } = useSMM();
  const [copiedLink, setCopiedLink] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState('');
  const [withdrawError, setWithdrawError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!currentUser) return null;

  const referralLink = `https://smm.pro/ref/${currentUser.referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1500);
  };

  const handleWithdraw = async () => {
    setWithdrawSuccess('');
    setWithdrawError('');

    if (currentUser.referralEarnings < 500) {
      setWithdrawError("Minimum withdrawal threshold is ₹500. Keep inviting friends to unlock payouts.");
      return;
    }

    setIsSubmitting(true);
    try {
      await withdrawReferralEarnings();
      setWithdrawSuccess("🎉 Withdrawal Request Submitted! The commissions have been added directly to your main wallet balance.");
    } catch (err: any) {
      setWithdrawError(err.message || "An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24 md:pb-6" id="affiliate-wrapper">
      {/* Invite stats overview */}
      <div className="lg:col-span-2 space-y-6" id="affiliate-main-panel">
        {/* Affiliate Greeting banner */}
        <div className="bg-gradient-to-r from-purple-950/40 via-[#111827] to-[#111827] border-l-4 border-[#8B5CF6] p-6 rounded-r-3xl shadow-xl flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Lifetime Affiliate Bonus</span>
              <Gift className="h-5 w-5 text-purple-400 animate-pulse" />
            </h2>
            <p className="text-xs text-gray-400">Invite friends using your link and get a <strong className="text-[#8B5CF6]">5% lifetime bonus</strong> on every single deposit they make.</p>
          </div>
        </div>

        {/* Counter cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="affiliate-counters-grid">
          <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl text-center shadow-md relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#8B5CF6]/5 rounded-full blur-xl group-hover:bg-[#8B5CF6]/10 transition"></div>
            <Users className="h-6 w-6 text-indigo-400 mx-auto mb-2" />
            <span className="text-[10px] text-gray-500 font-bold uppercase block">Total Referrals</span>
            <span className="text-2xl font-black text-white mt-1 block">{currentUser.referralsCount} users</span>
          </div>

          <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl text-center shadow-md">
            <Coins className="h-6 w-6 text-[#22C55E] mx-auto mb-2" />
            <span className="text-[10px] text-gray-500 font-bold uppercase block">Available Commission</span>
            <span className="text-2xl font-black text-white mt-1 block">₹{currentUser.referralEarnings.toFixed(2)}</span>
          </div>

          <div className="bg-[#111827] border border-gray-800 p-5 rounded-3xl text-center shadow-md">
            <ArrowUpRight className="h-6 w-6 text-amber-500 mx-auto mb-2" />
            <span className="text-[10px] text-gray-500 font-bold uppercase block">Payout Limit</span>
            <span className="text-xs font-semibold text-gray-400 mt-2 block">Min withdrawal: ₹500</span>
          </div>
        </div>

        {/* Affiliate links copying panel */}
        <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl">
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-1.5">
            <Share2 className="h-4 w-4 text-[#8B5CF6]" />
            <span>My Invite Credentials</span>
          </h3>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Referral Code</span>
              <div className="bg-[#0B1120] border border-gray-800 p-3.5 rounded-2xl flex justify-between items-center">
                <span className="text-sm font-mono font-bold text-white">{currentUser.referralCode}</span>
                <span className="text-[10px] text-indigo-400 font-bold bg-[#6366F1]/10 px-2.5 py-1 rounded-xl">ACTIVE</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Custom Referral Link</span>
              <div className="bg-[#0B1120] border border-gray-800 p-3.5 rounded-2xl flex justify-between items-center gap-4">
                <span className="text-xs font-mono font-medium text-gray-300 truncate">{referralLink}</span>
                <button
                  onClick={handleCopyLink}
                  className="px-4 py-1.5 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 text-white text-xs font-bold rounded-xl active:scale-95 transition cursor-pointer shrink-0"
                >
                  {copiedLink ? 'Copied' : 'Copy Link'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Withdrawal & payouts instructions panel */}
      <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between" id="affiliate-withdraw-panel">
        <div className="space-y-5">
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Commission Withdrawals</h3>
          
          <p className="text-xs text-gray-400 leading-relaxed">
            Submit a withdrawal request to add your referral earnings directly to your main wallet balance, allowing you to place SMM orders for free.
          </p>

          {/* Feedback */}
          {withdrawError && (
            <div className="bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5 animate-pulse">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{withdrawError}</span>
            </div>
          )}

          {withdrawSuccess && (
            <div className="bg-green-950/40 border border-green-500/30 text-green-400 text-xs font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
              <span>{withdrawSuccess}</span>
            </div>
          )}

          {/* Withdrawal detail box */}
          <div className="bg-[#0B1120] border border-gray-800 p-5 rounded-2xl space-y-3">
            <span className="text-[10px] text-gray-500 font-bold uppercase block tracking-wider">YOUR EARNED BALANCE</span>
            <span className="text-2xl font-black text-white block">₹{currentUser.referralEarnings.toFixed(2)}</span>
            <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] h-full"
                style={{ width: `${Math.min(100, (currentUser.referralEarnings / 500) * 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] text-gray-500 font-bold">
              <span>0% Progress</span>
              <span>₹500 Threshold</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleWithdraw}
          disabled={isSubmitting || currentUser.referralEarnings < 500}
          className="mt-6 w-full py-4 bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white font-bold rounded-2xl shadow-lg shadow-[#8B5CF6]/10 hover:brightness-110 disabled:opacity-50 active:scale-95 transition-all duration-150 cursor-pointer flex items-center justify-center space-x-2"
          id="withdraw-referral-btn"
        >
          <span>Request Wallet Credit</span>
        </button>
      </div>
    </div>
  );
};
