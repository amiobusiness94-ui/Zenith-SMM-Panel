/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { Settings as SettingsIcon, User, Shield, KeyRound, AlertCircle, CheckCircle2, Lock, Smartphone } from 'lucide-react';

export const Settings: React.FC = () => {
  const { currentUser, updateProfile } = useSMM();

  // Form states
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // Custom mock settings
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [notificationPreferences, setNotificationPreferences] = useState(true);

  // Operation feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!currentUser) return null;

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSubmitting(true);

    try {
      await updateProfile({ name, phone });
      setSuccessMsg("🎉 Profile settings updated successfully!");
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred during update.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!oldPassword || !newPassword) {
      setErrorMsg("Please enter both old and new passwords.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters.");
      return;
    }

    setSuccessMsg("🎉 Password updated successfully! Keep it confidential.");
    setOldPassword('');
    setNewPassword('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24 md:pb-6" id="settings-wrapper">
      {/* Profile form */}
      <div className="lg:col-span-2 bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl space-y-6" id="profile-settings-panel">
        <div className="flex items-center space-x-3 border-b border-gray-800 pb-4 mb-6">
          <User className="h-5 w-5 text-[#6366F1]" />
          <div>
            <h2 className="text-lg font-bold text-white">Profile Configurations</h2>
            <p className="text-xs text-gray-500">Manage your basic portal metadata and connection contact info</p>
          </div>
        </div>

        {/* Feedback alerts */}
        {errorMsg && (
          <div className="bg-red-950/40 border border-red-500/30 text-red-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5 animate-pulse" id="settings-alert-error">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-green-950/40 border border-green-500/30 text-green-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5" id="settings-alert-success">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleUpdateProfile} className="space-y-4" id="profile-actual-form">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">My Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Registered Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Registered Email Address (Locked)</label>
            <input
              type="email"
              disabled
              value={currentUser.email}
              className="w-full bg-[#0B1120]/40 border border-gray-800/60 text-xs sm:text-sm rounded-2xl py-3.5 px-4 text-gray-500 focus:outline-none font-semibold cursor-not-allowed"
            />
            <p className="text-[10px] text-gray-600 mt-1">To change your primary email address, open a verification support ticket.</p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg shadow-[#6366F1]/10 hover:brightness-110 active:scale-95 transition-all duration-150 cursor-pointer"
          >
            Save Profile Configurations
          </button>
        </form>

        {/* Change password section */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex items-center space-x-3 mb-4">
            <Lock className="h-4.5 w-4.5 text-[#8B5CF6]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Update Account Password</h3>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-4" id="password-actual-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Current Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">New Security Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-semibold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg shadow-[#8B5CF6]/10 hover:brightness-110 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              Update Security Password
            </button>
          </form>
        </div>
      </div>

      {/* 2FA and Security parameters card */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between" id="security-checklist-panel">
        <div className="space-y-6">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="h-5 w-5 text-[#6366F1]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Account Security</h3>
          </div>

          <div className="space-y-5">
            {/* 2FA Toggle */}
            <div className="bg-[#0B1120] border border-gray-800/80 p-4 rounded-2xl space-y-3 shadow-inner">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2.5">
                  <Smartphone className="h-5 w-5 text-[#6366F1]" />
                  <div>
                    <span className="text-xs font-extrabold text-white block">Two-Factor Authentication (2FA)</span>
                    <span className="text-[10px] text-gray-500 font-medium mt-0.5 block">Verify transaction OTP on login</span>
                  </div>
                </div>
                <button
                  onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                  className={`w-12 h-6.5 rounded-full p-1 transition-colors cursor-pointer focus:outline-none ${
                    twoFactorEnabled ? 'bg-[#22C55E]' : 'bg-gray-800'
                  }`}
                >
                  <div className={`bg-white w-4.5 h-4.5 rounded-full transition-transform ${twoFactorEnabled ? 'translate-x-5.5' : 'translate-x-0'}`}></div>
                </button>
              </div>
            </div>

            {/* Notification Toggle */}
            <div className="bg-[#0B1120] border border-gray-800/80 p-4 rounded-2xl space-y-3 shadow-inner">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2.5">
                  <Smartphone className="h-5 w-5 text-indigo-400" />
                  <div>
                    <span className="text-xs font-extrabold text-white block">Push Notifications</span>
                    <span className="text-[10px] text-gray-500 font-medium mt-0.5 block">Get campaign order finish notifications</span>
                  </div>
                </div>
                <button
                  onClick={() => setNotificationPreferences(!notificationPreferences)}
                  className={`w-12 h-6.5 rounded-full p-1 transition-colors cursor-pointer focus:outline-none ${
                    notificationPreferences ? 'bg-[#22C55E]' : 'bg-gray-800'
                  }`}
                >
                  <div className={`bg-white w-4.5 h-4.5 rounded-full transition-transform ${notificationPreferences ? 'translate-x-5.5' : 'translate-x-0'}`}></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
