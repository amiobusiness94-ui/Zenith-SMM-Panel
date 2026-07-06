/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { 
  Wallet, 
  QrCode, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  CreditCard,
  Plus,
  ArrowRight,
  FileText
} from 'lucide-react';
import { PaymentMethod } from '../types';

export const AddFunds: React.FC = () => {
  const { currentUser, transactions, addFunds } = useSMM();

  // Selected state
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('phonepe');
  const [amount, setAmount] = useState<number | ''>('');
  const [transactionId, setTransactionId] = useState('');
  
  // Screenshot Upload mock
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);

  // Operation feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!currentUser) return null;

  // Filter only current user's deposits
  const userTxns = transactions.filter(t => t.userId === currentUser.uid);

  // Quick preset amount helper
  const handlePresetAmount = (preset: number) => {
    setAmount(preset);
  };

  // Drag and drop / Manual selector
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshotFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!amount || amount <= 0) {
      setErrorMsg("Please enter a valid deposit amount.");
      return;
    }
    if (!transactionId.trim()) {
      setErrorMsg("Please enter the unique Transaction/Ref ID for verification.");
      return;
    }
    if (!screenshotPreview) {
      setErrorMsg("Please upload your transaction payment screenshot as proof.");
      return;
    }

    setIsSubmitting(true);

    try {
      addFunds(
        Number(amount),
        selectedMethod,
        transactionId,
        screenshotPreview
      );

      setSuccessMsg("🎉 Payout Request Received! Our administrators will verify the Transaction ID and credit your wallet shortly.");
      
      // Clear fields
      setAmount('');
      setTransactionId('');
      setScreenshotPreview(null);
      setScreenshotFile(null);
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong during submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const paymentMethods: { id: PaymentMethod; label: string; logo: string; details: string }[] = [
    { 
      id: 'phonepe', 
      label: 'PhonePe', 
      logo: 'https://images.unsplash.com/photo-1616077168712-fc6c788bc4ee?auto=format&fit=crop&w=100&q=80', 
      details: 'Pay directly via PhonePe UPI to: smmpanel@ybl' 
    },
    { 
      id: 'gpay', 
      label: 'Google Pay (UPI)', 
      logo: 'https://images.unsplash.com/photo-1596526139081-b3c48b7ec45a?auto=format&fit=crop&w=100&q=80', 
      details: 'Pay directly via Google Pay to: smmpanel@okaxis' 
    },
    { 
      id: 'paytm', 
      label: 'Paytm UPI', 
      logo: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=100&q=80', 
      details: 'Pay directly via Paytm to: smmpanel@paytm' 
    },
    { 
      id: 'upi_qr', 
      label: 'UPI QR Payment', 
      logo: 'https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=100&q=80', 
      details: 'Scan the secure dynamic QR Code to pay instantly' 
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24 md:pb-6" id="add-funds-wrapper">
      {/* Deposit Panel */}
      <div className="lg:col-span-2 bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between" id="add-funds-form-panel">
        <div>
          <div className="flex items-center space-x-3 border-b border-gray-800 pb-4 mb-6">
            <div className="bg-[#22C55E]/10 text-[#22C55E] p-2.5 rounded-xl border border-[#22C55E]/10">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Add Funds to Wallet</h2>
              <p className="text-xs text-gray-500">Secure automated wallet credits. Indian UPI support</p>
            </div>
          </div>

          {/* Feedback */}
          {errorMsg && (
            <div className="mb-5 bg-red-950/40 border border-red-500/30 text-red-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-2" id="funds-alert-error">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-5 bg-green-950/40 border border-green-500/30 text-green-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-2" id="funds-alert-success">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-green-400" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Method Selector */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">1. Select Payment Method</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" id="payment-gateways-grid">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-3 border rounded-2xl flex flex-col items-center text-center justify-center transition-all cursor-pointer hover:scale-102 ${
                    selectedMethod === method.id
                      ? 'bg-[#6366F1]/10 border-[#6366F1] text-white'
                      : 'bg-[#0B1120] border-gray-800/80 text-gray-400 hover:border-gray-700'
                  }`}
                  id={`gateway-${method.id}`}
                >
                  <span className="text-xs font-extrabold">{method.label}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleDepositSubmit} className="space-y-5" id="add-funds-actual-form">
            {/* Payment instructions details */}
            <div className="bg-[#0B1120] border border-gray-800/80 p-4 rounded-2xl text-xs text-gray-400 font-medium">
              <p className="text-gray-300 font-bold mb-1">Gateway Guide:</p>
              <p>{paymentMethods.find(m => m.id === selectedMethod)?.details}</p>
            </div>

            {/* If QR code method selected, show QR in center */}
            {selectedMethod === 'upi_qr' && (
              <div className="flex flex-col items-center bg-[#0B1120] p-6 rounded-3xl border border-gray-800/80 max-w-sm mx-auto shadow-inner" id="payment-qr-display-container">
                <QrCode className="h-8 w-8 text-[#6366F1] mb-2" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">SCAN TO PAY UPI</span>
                
                {/* Simulated high-fidelity QR Code image */}
                <div className="bg-white p-3 rounded-2xl shadow-xl mt-4 border border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=300&q=80" 
                    alt="UPI Payment QR Code" 
                    className="w-44 h-44 object-contain"
                  />
                </div>
                
                <span className="text-xs font-mono font-bold text-gray-300 mt-4">UPI ID: pay@smmpanelpro</span>
                <p className="text-[10px] text-gray-500 text-center mt-2">Supports PhonePe, GPay, Paytm, BHIM and all major banking apps.</p>
              </div>
            )}

            {/* Amount & Presets */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">2. Enter Deposit Amount (INR)</label>
              <div className="relative flex items-center">
                <span className="absolute left-4 font-extrabold text-gray-400">₹</span>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="Minimum ₹100 INR"
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-sm rounded-2xl py-3.5 px-4 pl-8 text-white focus:outline-none font-bold"
                />
              </div>

              {/* Presets badges */}
              <div className="flex space-x-2 mt-3" id="deposit-presets-badges">
                {[100, 200, 500, 1000].map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handlePresetAmount(val)}
                    className="px-3 py-1 bg-gray-800 hover:bg-gray-700/80 text-[10px] sm:text-xs font-bold text-gray-300 rounded-lg active:scale-95 transition cursor-pointer"
                  >
                    + ₹{val}
                  </button>
                ))}
              </div>
            </div>

            {/* Transaction ID */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">3. UPI Transaction ID / Ref Number</label>
              <input
                type="text"
                required
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="Enter 12-digit UTR/Ref Number"
                className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3.5 py-4 px-4 text-white focus:outline-none font-semibold font-mono"
              />
            </div>

            {/* Screenshot proof uploader */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">4. Upload Payment Screenshot</label>
              <div className="relative border-2 border-dashed border-gray-800 hover:border-[#6366F1]/50 rounded-2xl p-6 transition flex flex-col items-center justify-center text-center bg-[#0B1120]/40" id="screenshot-uploader-zone">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                {screenshotPreview ? (
                  <div className="space-y-3" id="payout-screenshot-preview">
                    <img 
                      src={screenshotPreview} 
                      alt="Uploaded screenshot preview" 
                      className="max-h-40 rounded-xl object-contain border border-gray-800 shadow-md mx-auto"
                    />
                    <p className="text-[10px] text-green-400 font-semibold flex items-center justify-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Screenshot uploaded successfully</span>
                    </p>
                  </div>
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-gray-600 mb-2" />
                    <span className="text-xs font-bold text-gray-400">Drag & Drop or Click to Upload</span>
                    <span className="text-[10px] text-gray-600 mt-1">Accepts PNG, JPG, JPEG formats</span>
                  </>
                )}
              </div>
            </div>

            {/* Submit deposit trigger */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-[#22C55E] to-emerald-600 hover:brightness-110 active:scale-95 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/10 transition-all duration-150 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              id="deposit-submit-btn"
            >
              <span>Submit Payment Request</span>
            </button>
          </form>
        </div>
      </div>

      {/* Wallet Deposit History Logs */}
      <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between" id="add-funds-history-panel">
        <div>
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-[#6366F1]" />
            <span>Deposit History Logs</span>
          </h3>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1" id="deposit-logs-scroller">
            {userTxns.length === 0 ? (
              <div className="text-center py-10 bg-[#0B1120]/40 border border-dashed border-gray-800 rounded-2xl" id="deposit-history-empty">
                <p className="text-xs text-gray-500">No deposit requests logged yet.</p>
              </div>
            ) : (
              userTxns.map((tx) => (
                <div key={tx.id} className="bg-[#0B1120] border border-gray-800/80 rounded-2xl p-4 space-y-3 shadow-inner" id={`deposit-log-${tx.id}`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs font-black text-white">₹{tx.amount.toFixed(2)}</span>
                      <span className="text-[9px] text-gray-500 font-mono block uppercase mt-0.5">{tx.method.toUpperCase()} GATEWAY</span>
                    </div>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border ${
                      tx.status === 'approved'
                        ? 'bg-green-950/40 text-green-400 border-green-500/10'
                        : tx.status === 'pending'
                        ? 'bg-amber-950/40 text-amber-500 border-amber-500/10'
                        : 'bg-red-950/40 text-red-400 border-red-500/10'
                    }`}>
                      {tx.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-1.5 border-t border-gray-800/60 pt-2.5 text-[10px]">
                    <div className="flex justify-between text-gray-400">
                      <span>UTR/Ref:</span>
                      <span className="font-mono font-bold text-gray-200">{tx.transactionId}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Submitted:</span>
                      <span className="text-gray-200">{new Date(tx.createdAt).toLocaleDateString()}</span>
                    </div>
                    {tx.notes && (
                      <p className="text-[9px] text-indigo-400 bg-indigo-950/20 p-1.5 rounded border border-indigo-900/10 mt-1.5">{tx.notes}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
