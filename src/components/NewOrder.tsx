/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSMM } from '../context/SMMContext';
import { 
  Sparkles, 
  HelpCircle, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  Calculator, 
  Zap, 
  Clock, 
  RotateCw, 
  XSquare 
} from 'lucide-react';

interface NewOrderProps {
  onNavigateToHistory: () => void;
  onNavigateToFunds: () => void;
  preSelectedServiceId?: string;
  clearPreSelectedService?: () => void;
}

export const NewOrder: React.FC<NewOrderProps> = ({ 
  onNavigateToHistory, 
  onNavigateToFunds,
  preSelectedServiceId,
  clearPreSelectedService
}) => {
  const { categories, services, placeOrder, applyCoupon } = useSMM();

  // Selected state
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [link, setLink] = useState('');
  const [quantity, setQuantity] = useState<number | ''>('');
  
  // Coupon
  const [couponCode, setCouponCode] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<any>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Calculations
  const [totalCharge, setTotalCharge] = useState(0);

  // Operation feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle pre-selected service from public service catalog or home page
  useEffect(() => {
    if (preSelectedServiceId) {
      const selectedSrv = services.find(s => s.id === preSelectedServiceId);
      if (selectedSrv) {
        setSelectedCategoryId(selectedSrv.categoryId);
        setSelectedServiceId(selectedSrv.id);
        if (clearPreSelectedService) clearPreSelectedService();
      }
    } else if (categories.length > 0 && !selectedCategoryId) {
      // Set default category
      setSelectedCategoryId(categories[0].id);
    }
  }, [preSelectedServiceId, categories, services]);

  // Handle category change -> auto-select first service under new category
  useEffect(() => {
    if (selectedCategoryId) {
      const categoryServices = services.filter(s => s.categoryId === selectedCategoryId && s.active);
      if (categoryServices.length > 0) {
        // Only override if the current selected service is NOT in the new category
        const currentSrv = services.find(s => s.id === selectedServiceId);
        if (!currentSrv || currentSrv.categoryId !== selectedCategoryId) {
          setSelectedServiceId(categoryServices[0].id);
        }
      } else {
        setSelectedServiceId('');
      }
    }
  }, [selectedCategoryId, services]);

  const activeService = services.find(s => s.id === selectedServiceId);

  // Recalculate cost when quantity or active service or coupon changes
  useEffect(() => {
    if (activeService && typeof quantity === 'number' && quantity > 0) {
      const baseCharge = (activeService.ratePer1000 / 1000) * quantity;
      if (activeCoupon) {
        const discount = (baseCharge * activeCoupon.discountPercent) / 100;
        setTotalCharge(Number((baseCharge - discount).toFixed(2)));
      } else {
        setTotalCharge(Number(baseCharge.toFixed(2)));
      }
    } else {
      setTotalCharge(0);
    }
  }, [quantity, activeService, activeCoupon]);

  // Validate and Apply Coupon
  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    if (!couponCode.trim()) return;

    const coupon = applyCoupon(couponCode);
    if (coupon) {
      setActiveCoupon(coupon);
      setCouponSuccess(`Coupon approved! ${coupon.discountPercent}% discount applied successfully.`);
    } else {
      setActiveCoupon(null);
      setCouponError("Invalid, expired, or fully exhausted coupon code.");
    }
  };

  const handlePlaceOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!selectedServiceId) {
      setErrorMsg("Please select a valid service to launch campaign.");
      return;
    }
    if (!link.trim()) {
      setErrorMsg("Please provide your target social link/username.");
      return;
    }
    if (typeof quantity !== 'number' || quantity <= 0) {
      setErrorMsg("Please enter a valid order quantity.");
      return;
    }

    setIsSubmitting(true);

    try {
      await placeOrder(selectedServiceId, link, quantity, activeCoupon?.code);
      setSuccessMsg(`🚀 SMM Campaign Launched! Your order has been placed in our automated queue. cost: ₹${totalCharge.toFixed(2)}`);
      
      // Clear fields
      setLink('');
      setQuantity('');
      setCouponCode('');
      setActiveCoupon(null);
      setCouponSuccess('');
      
      // Auto-navigate to history after 2s
      setTimeout(() => {
        onNavigateToHistory();
      }, 2000);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred during order submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredServices = services.filter(s => s.categoryId === selectedCategoryId && s.active);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24 md:pb-6" id="new-order-container">
      {/* Place Order Form Panel */}
      <div className="lg:col-span-2 bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between" id="order-form-panel">
        <div>
          <div className="flex items-center space-x-3 border-b border-gray-800 pb-4 mb-6">
            <div className="bg-[#6366F1]/10 text-[#6366F1] p-2.5 rounded-xl border border-[#6366F1]/10">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Create SMM Campaign</h2>
              <p className="text-xs text-gray-500">Launch real-time digital growth campaigns in seconds</p>
            </div>
          </div>

          {/* Feedback alerts */}
          {errorMsg && (
            <div className="mb-5 bg-red-950/40 border border-red-500/30 text-red-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-2" id="order-alert-error">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <p>{errorMsg}</p>
                {errorMsg.includes("Insufficient funds") && (
                  <button 
                    onClick={onNavigateToFunds}
                    className="mt-2 text-xs font-bold text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg cursor-pointer transition"
                  >
                    Quick Deposit Money
                  </button>
                )}
              </div>
            </div>
          )}

          {successMsg && (
            <div className="mb-5 bg-green-950/40 border border-green-500/30 text-green-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-2" id="order-alert-success">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-green-400" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handlePlaceOrderSubmit} className="space-y-5" id="new-order-actual-form">
            {/* Category Dropdown */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">1. Select Social Platform</label>
              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-sm text-gray-200 rounded-2xl py-3.5 px-4 focus:outline-none font-semibold cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Service Dropdown */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">2. Select Specific SMM Service</label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm text-gray-200 rounded-2xl py-3.5 px-4 focus:outline-none font-semibold cursor-pointer"
              >
                {filteredServices.length === 0 ? (
                  <option value="">No active services in this category</option>
                ) : (
                  filteredServices.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.name} (₹{srv.ratePer1000.toFixed(2)}/1K)
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Target Link input */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">3. Target Link / URL</label>
              <input
                type="url"
                required
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="e.g. https://www.instagram.com/p/yourposturl or username"
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-medium"
              />
            </div>

            {/* Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">4. Order Quantity</label>
                <input
                  type="number"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="e.g. 1000"
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-medium"
                />
              </div>

              {/* Coupon System */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Apply Coupon (Optional)</label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="e.g. WELCOME10"
                    className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-sm rounded-2xl py-3.5 px-4 text-white focus:outline-none font-medium uppercase pr-20"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="absolute right-2 px-3 py-1.5 bg-[#6366F1]/20 hover:bg-[#6366F1]/40 border border-[#6366F1]/30 text-xs font-bold text-white rounded-lg transition cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[10px] text-red-400 font-semibold mt-1">{couponError}</p>}
                {couponSuccess && <p className="text-[10px] text-green-400 font-semibold mt-1">{couponSuccess}</p>}
              </div>
            </div>

            {/* Charge Display Board */}
            {activeService && quantity && quantity > 0 ? (
              <div className="bg-[#0B1120] border border-gray-800/80 p-4 rounded-2xl flex items-center justify-between" id="new-order-calculator-board">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-950 text-[#6366F1] rounded-xl border border-indigo-900/40">
                    <Calculator className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">TOTAL ORDER CHARGE</span>
                    <p className="text-xs text-gray-400 mt-0.5">₹{(activeService.ratePer1000 / 1000).toFixed(4)} per unit</p>
                  </div>
                </div>
                <div className="text-right">
                  {activeCoupon && (
                    <span className="text-[10px] text-gray-500 line-through mr-1.5 block">₹{((activeService.ratePer1000 / 1000) * quantity).toFixed(2)}</span>
                  )}
                  <span className="text-2xl font-black text-[#22C55E]">₹{totalCharge.toFixed(2)}</span>
                </div>
              </div>
            ) : null}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting || !activeService}
              className="w-full py-4 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 text-white font-bold rounded-2xl shadow-lg shadow-[#6366F1]/15 transition-all duration-150 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              id="place-order-submit-btn"
            >
              <span>Launch SMM Campaign</span>
            </button>
          </form>
        </div>
      </div>

      {/* Service Attributes & Descriptions Panel */}
      <div className="space-y-6" id="order-description-panel">
        <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl">
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-1.5">
            <Info className="h-4 w-4 text-[#6366F1]" />
            <span>Service Details</span>
          </h3>

          {activeService ? (
            <div className="space-y-5" id="active-service-info-board">
              <div>
                <span className="text-[10px] font-bold text-[#6366F1] block uppercase tracking-wider">Service Name</span>
                <p className="text-sm font-extrabold text-white mt-1 leading-snug">{activeService.name}</p>
              </div>

              {/* Grid of specifications */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#0B1120] border border-gray-800 p-3 rounded-xl">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Min Limit</span>
                  <span className="text-sm font-black text-white block mt-1">{activeService.minQty.toLocaleString()}</span>
                </div>
                <div className="bg-[#0B1120] border border-gray-800 p-3 rounded-xl">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Max Limit</span>
                  <span className="text-sm font-black text-white block mt-1">{activeService.maxQty.toLocaleString()}</span>
                </div>
                <div className="bg-[#0B1120] border border-gray-800 p-3 rounded-xl flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-[#8B5CF6] shrink-0" />
                  <div>
                    <span className="text-[9px] font-bold text-gray-500 block uppercase">Avg Time</span>
                    <span className="text-xs font-bold text-white mt-0.5 block">{activeService.averageTime}</span>
                  </div>
                </div>
                <div className="bg-[#0B1120] border border-gray-800 p-3 rounded-xl flex items-center space-x-2">
                  <Zap className="h-4 w-4 text-[#22C55E] shrink-0" />
                  <div>
                    <span className="text-[9px] font-bold text-gray-500 block uppercase">Rate / 1K</span>
                    <span className="text-xs font-extrabold text-[#22C55E] mt-0.5 block">₹{activeService.ratePer1000.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Guarantees */}
              <div className="space-y-2 border-t border-gray-800 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Refill Support:</span>
                  <span className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] ${activeService.refillSupport ? 'bg-green-950/40 text-green-400 border border-green-500/10' : 'bg-red-950/40 text-red-400 border border-red-500/10'}`}>
                    {activeService.refillSupport ? 'SUPPORTED' : 'UNSUPPORTED'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Instant Cancellation:</span>
                  <span className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] ${activeService.cancelSupport ? 'bg-green-950/40 text-green-400 border border-green-500/10' : 'bg-red-950/40 text-red-400 border border-red-500/10'}`}>
                    {activeService.cancelSupport ? 'SUPPORTED' : 'UNSUPPORTED'}
                  </span>
                </div>
              </div>

              {/* Raw description */}
              <div className="border-t border-gray-800 pt-4">
                <span className="text-[10px] font-bold text-gray-500 uppercase block tracking-wider mb-2">Description Instructions</span>
                <div className="bg-[#0B1120] p-4 rounded-2xl text-xs text-gray-400 leading-relaxed font-mono whitespace-pre-line border border-gray-800/60 max-h-48 overflow-y-auto">
                  {activeService.description}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10" id="active-service-info-empty">
              <HelpCircle className="h-10 w-10 text-gray-600 mx-auto mb-3" />
              <p className="text-xs font-semibold text-gray-500">Select a service to view dynamic specifications, refill support, and speed statistics.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
