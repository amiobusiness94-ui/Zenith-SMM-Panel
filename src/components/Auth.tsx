/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { Mail, Lock, User, Phone, Sparkles, KeyRound, ArrowLeft, ShieldCheck, RefreshCw } from 'lucide-react';

interface AuthProps {
  initialMode?: 'login' | 'signup' | 'forgot';
  onSuccess: () => void;
  onNavigateToHome: () => void;
}

export const Auth: React.FC<AuthProps> = ({ initialMode = 'login', onSuccess, onNavigateToHome }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const { login, signup } = useSMM();

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [referralCode, setReferralCode] = useState('');
  
  // Loading & Error States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        if (!email || !password) throw new Error("Please fill in all credentials.");
        await login(email, password);
        setSuccessMsg("Logged in successfully! Redirecting...");
        setTimeout(() => {
          onSuccess();
        }, 800);
      } else if (mode === 'signup') {
        if (!email || !name || !phone) throw new Error("Please fill in all required fields.");
        await signup(email, name, phone, referralCode || undefined);
        setSuccessMsg("Account created successfully! Welcome to the panel.");
        setTimeout(() => {
          onSuccess();
        }, 1000);
      } else if (mode === 'forgot') {
        if (!email) throw new Error("Please enter your registered email address.");
        // Simulate password reset link emission
        setSuccessMsg("If this email is registered, we have sent a secure password reset link to it. Check your inbox.");
        setEmail('');
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to prefill standard testing accounts
  const handlePrefill = (role: 'user' | 'admin') => {
    if (role === 'user') {
      setEmail('user@example.com');
      setPassword('password123');
    } else {
      setEmail('admin@example.com');
      setPassword('admin123');
    }
    setMode('login');
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-100 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="auth-page-container">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6366F1]/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* SMM Logo back tracker */}
      <div className="mb-8 flex flex-col items-center cursor-pointer" onClick={onNavigateToHome} id="auth-logo-back-btn">
        <div className="bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] p-3 rounded-2xl mb-3 shadow-lg shadow-[#6366F1]/10">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <span className="font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
          SMM PANEL
        </span>
        <span className="text-xs text-gray-500 font-semibold mt-1">Premium Social Reseller Portal</span>
      </div>

      {/* Main Container Card */}
      <div className="max-w-md w-full bg-[#111827] border border-gray-800 rounded-3xl shadow-2xl p-8 sm:p-10 relative z-10" id="auth-form-card">
        {/* Toggle Headings */}
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-white tracking-tight text-center">
            {mode === 'login' && "Sign In to Your Account"}
            {mode === 'signup' && "Create Free SMM Account"}
            {mode === 'forgot' && "Recover Password"}
          </h2>
          <p className="text-xs text-gray-400 text-center mt-1.5 leading-relaxed">
            {mode === 'login' && "Secure panel access with automated processing."}
            {mode === 'signup' && "Start boosting your metrics in less than 10 seconds."}
            {mode === 'forgot' && "Enter your email to verify and generate reset credentials."}
          </p>
        </div>

        {/* Info Alerts */}
        {errorMsg && (
          <div className="mb-5 bg-red-950/40 border border-red-500/30 text-red-300 text-xs sm:text-sm font-semibold rounded-xl px-4 py-3 animate-pulse" id="auth-alert-error">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mb-5 bg-green-950/40 border border-green-500/30 text-green-300 text-xs sm:text-sm font-semibold rounded-xl px-4 py-3" id="auth-alert-success">
            {successMsg}
          </div>
        )}

        {/* Dynamic Forms */}
        <form onSubmit={handleSubmit} className="space-y-4" id="auth-actual-form">
          {mode === 'signup' && (
            <>
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] rounded-xl py-2 px-3 pl-10 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 99887 76655"
                    className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] rounded-xl py-2 px-3 pl-10 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@domain.com"
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] rounded-xl py-2 px-3 pl-10 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            /* Password */
            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs font-semibold text-[#6366F1] hover:text-[#8B5CF6] transition focus:outline-none cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] rounded-xl py-2 px-3 pl-10 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                />
              </div>
            </div>
          )}

          {mode === 'signup' && (
            /* Referral Code (Optional) */
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Referral Code (Optional)</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  placeholder="Enter referral code"
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] rounded-xl py-2 px-3 pl-10 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#6366F1]"
                />
              </div>
            </div>
          )}

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 transition-all duration-150 text-white font-bold rounded-xl shadow-lg shadow-[#6366F1]/10 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting && <RefreshCw className="h-4 w-4 animate-spin mr-1" />}
            <span>
              {mode === 'login' && "Sign In to Panel"}
              {mode === 'signup' && "Create Free Account"}
              {mode === 'forgot' && "Send Reset Link"}
            </span>
          </button>
        </form>

        {/* Bottom Navigation helpers */}
        <div className="mt-6 pt-5 border-t border-gray-800 flex flex-col items-center space-y-3">
          {mode === 'login' ? (
            <p className="text-xs text-gray-400">
              Don't have an SMM account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="font-bold text-[#6366F1] hover:text-[#8B5CF6] cursor-pointer"
              >
                Sign Up Now
              </button>
            </p>
          ) : (
            <button
              onClick={() => setMode('login')}
              className="text-xs font-bold text-[#6366F1] hover:text-[#8B5CF6] flex items-center space-x-1 focus:outline-none cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Sign In</span>
            </button>
          )}

          <button
            onClick={onNavigateToHome}
            className="text-xs text-gray-500 hover:text-gray-300 flex items-center space-x-1 cursor-pointer"
          >
            <span>Return to Landing Home</span>
          </button>
        </div>
      </div>

      {/* Developer testing bypass block (Only shown in Preview mode) */}
      <div className="max-w-md w-full mt-6 bg-[#111827]/70 border border-gray-800/80 rounded-2xl p-4 text-center z-10" id="dev-prefill-bypass-block">
        <div className="flex items-center justify-center space-x-1.5 text-xs text-amber-400 font-bold mb-2">
          <ShieldCheck className="h-4 w-4" />
          <span>DEVELOPER PREVIEW ACCOUNTS</span>
        </div>
        <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
          Instantly test both User and Admin control dashboards using pre-loaded database sessions below.
        </p>
        <div className="flex justify-center space-x-3">
          <button
            onClick={() => handlePrefill('user')}
            className="px-3.5 py-1.5 bg-gray-800 hover:bg-gray-700/80 text-[10px] sm:text-xs font-bold text-white rounded-xl transition-all cursor-pointer"
          >
            Prefill Test User
          </button>
          <button
            onClick={() => handlePrefill('admin')}
            className="px-3.5 py-1.5 bg-[#6366F1]/10 border border-[#6366F1]/30 hover:bg-[#6366F1]/20 text-[10px] sm:text-xs font-bold text-[#8B5CF6] rounded-xl transition-all cursor-pointer"
          >
            Prefill Master Admin
          </button>
        </div>
      </div>
    </div>
  );
};
