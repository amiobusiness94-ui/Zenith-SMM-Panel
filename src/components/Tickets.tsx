/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { LifeBuoy, AlertCircle, CheckCircle2, MessageSquare, Send, ChevronRight, RefreshCw, Mail } from 'lucide-react';
import { TicketSubject, TicketMessage } from '../types';

export const Tickets: React.FC = () => {
  const { currentUser, tickets, createTicket, addTicketMessage } = useSMM();

  // Create ticket form
  const [subject, setSubject] = useState<TicketSubject>('order');
  const [orderId, setOrderId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [messageText, setMessageText] = useState('');

  // Selected ticket for direct live chat
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');

  // Operations feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!currentUser) return null;

  // Filter only current user's tickets
  const userTickets = tickets.filter(t => t.userId === currentUser.uid);
  const activeTicket = tickets.find(t => t.id === selectedTicketId);

  const handleCreateTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!messageText.trim()) {
      setErrorMsg("Please type in a detailed message describing your support inquiry.");
      return;
    }

    setIsSubmitting(true);
    try {
      const customSubjectText = 
        subject === 'order' ? `Order Issue (ID: ${orderId || 'General'})` :
        subject === 'payment' ? `Payment Verify (${paymentMethod || 'UPI/Card'})` :
        subject === 'service' ? 'SMM Service Feedback' : 'Other general SMM query';

      const newTicket = await createTicket(subject, customSubjectText, messageText);
      setSuccessMsg("🎉 Support Ticket Opened! Our tech executives will respond inside this portal shortly.");
      
      // Reset form
      setOrderId('');
      setPaymentMethod('');
      setMessageText('');
      
      // Auto-open newly created ticket
      setSelectedTicketId(newTicket.id);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred during ticket creation.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId || !chatInput.trim()) return;

    try {
      await addTicketMessage(selectedTicketId, chatInput);
      setChatInput('');
    } catch (err: any) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24 md:pb-6" id="tickets-support-wrapper">
      {/* Create Ticket Form or active live Chat dialog */}
      <div className="lg:col-span-2 bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between" id="tickets-main-panel">
        {selectedTicketId && activeTicket ? (
          /* LIVE TICKET CHAT INTERFACE */
          <div className="flex flex-col h-[520px]" id="live-chat-panel">
            {/* Chat header */}
            <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-[#6366F1]/10 text-[#6366F1] rounded-xl">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white">{activeTicket.subjectText}</h3>
                  <p className="text-[10px] text-gray-500 font-bold uppercase">TICKET ID: {activeTicket.id} • STATUS: {activeTicket.status.toUpperCase()}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTicketId(null)}
                className="text-xs font-bold text-[#6366F1] hover:text-[#8B5CF6] px-3 py-1.5 bg-indigo-950/40 border border-indigo-900 rounded-lg cursor-pointer transition"
              >
                New Ticket
              </button>
            </div>

            {/* Chat messages scroller */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2 bg-[#0B1120]/40 rounded-2xl border border-gray-800/60 shadow-inner" id="chat-messages-container">
              {activeTicket.messages.map((msg: TicketMessage, idx: number) => {
                const isAdmin = msg.senderRole === 'admin';
                return (
                  <div key={idx} className={`flex ${isAdmin ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm ${
                      isAdmin 
                        ? 'bg-[#111827] border border-gray-800 text-gray-100 rounded-tl-none' 
                        : 'bg-[#6366F1] text-white rounded-tr-none shadow-md shadow-[#6366F1]/10'
                    }`}>
                      <div className="flex items-center justify-between text-[10px] opacity-75 font-bold mb-1.5">
                        <span>{isAdmin ? 'Master Support Tech' : currentUser.name}</span>
                        <span>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="leading-relaxed font-sans whitespace-pre-line">{msg.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Message input bar */}
            {activeTicket.status !== 'closed' ? (
              <form onSubmit={handleSendChatMessage} className="relative flex items-center" id="chat-input-bar">
                <input
                  type="text"
                  required
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type your support message response..."
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-4 px-4 pr-16 text-white focus:outline-none font-semibold"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 p-2.5 bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] hover:brightness-110 text-white rounded-xl active:scale-95 transition cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="text-center py-3 bg-red-950/20 border border-red-500/20 rounded-xl">
                <span className="text-xs text-red-400 font-bold">This support ticket has been closed by admin. Open a new ticket if issue persists.</span>
              </div>
            )}
          </div>
        ) : (
          /* CREATE TICKET INTERFACE FORM */
          <div>
            <div className="flex items-center space-x-3 border-b border-gray-800 pb-4 mb-6">
              <div className="bg-[#6366F1]/10 text-[#6366F1] p-2.5 rounded-xl border border-[#6366F1]/10">
                <LifeBuoy className="h-5 w-5 animate-spin-slow" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Create Support Ticket</h2>
                <p className="text-xs text-gray-500">Instant expert resolutions for all portal inquiries</p>
              </div>
            </div>

            {/* Feedback alerts */}
            {errorMsg && (
              <div className="mb-5 bg-red-950/40 border border-red-500/30 text-red-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5 animate-pulse" id="ticket-alert-error">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mb-5 bg-green-950/40 border border-green-500/30 text-green-400 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-start gap-1.5" id="ticket-alert-success">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleCreateTicketSubmit} className="space-y-4" id="new-ticket-actual-form">
              {/* Subject selector */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Support Subject Inquiry</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['order', 'payment', 'service', 'other'] as TicketSubject[]).map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSubject(subj)}
                      className={`p-3 border rounded-2xl text-xs font-bold capitalize transition cursor-pointer ${
                        subject === subj
                          ? 'bg-[#6366F1]/10 border-[#6366F1] text-white'
                          : 'bg-[#0B1120] border-gray-800/80 text-gray-400'
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject dependent inputs */}
              {subject === 'order' && (
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Order ID (Optional)</label>
                  <input
                    type="text"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="e.g. ORD_77651 (Find in Order History)"
                    className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3 px-4 text-white focus:outline-none font-semibold font-mono"
                  />
                </div>
              )}

              {subject === 'payment' && (
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Payment Gateway Method</label>
                  <input
                    type="text"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    placeholder="e.g. Paytm UPI / PhonePe Wallet Deposit"
                    className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3 px-4 text-white focus:outline-none font-semibold"
                  />
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Detailed Support Message</label>
                <textarea
                  required
                  rows={5}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Describe your issue with order links, screenshots, or questions. Our team will verify database stats."
                  className="w-full bg-[#0B1120] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3 px-4 text-white focus:outline-none font-medium resize-none"
                />
              </div>

              {/* Submit trigger */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 active:scale-95 text-white font-bold rounded-2xl shadow-lg shadow-[#6366F1]/10 transition-all duration-150 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                id="create-ticket-submit-btn"
              >
                {isSubmitting && <RefreshCw className="h-4 w-4 animate-spin mr-1" />}
                <span>Launch Support Ticket</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Ticket History listing card */}
      <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between" id="tickets-history-panel">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Mail className="h-4.5 w-4.5 text-[#6366F1]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">My Support Tickets</h3>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1" id="tickets-list-scroller">
            {userTickets.length === 0 ? (
              <div className="text-center py-12 bg-[#0B1120]/40 border border-dashed border-gray-800 rounded-2xl" id="tickets-history-empty">
                <p className="text-xs text-gray-500 font-semibold">No support tickets opened yet.</p>
              </div>
            ) : (
              userTickets.map((tk) => (
                <button
                  key={tk.id}
                  onClick={() => setSelectedTicketId(tk.id)}
                  className={`w-full text-left bg-[#0B1120] border hover:border-gray-700/80 p-4 rounded-2xl space-y-2 shadow-inner transition cursor-pointer relative block ${
                    selectedTicketId === tk.id ? 'border-[#6366F1] bg-[#6366F1]/5' : 'border-gray-800/80'
                  }`}
                  id={`ticket-log-btn-${tk.id}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-500 font-bold uppercase">{tk.id}</span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                      tk.status === 'open'
                        ? 'bg-blue-950/40 text-blue-400 border-blue-500/10'
                        : tk.status === 'answered'
                        ? 'bg-green-950/40 text-green-400 border-green-500/10'
                        : 'bg-red-950/40 text-red-400 border-red-500/10'
                    }`}>
                      {tk.status.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs font-extrabold text-white truncate pr-4">{tk.subjectText}</p>
                  
                  <div className="flex justify-between items-center text-[10px] text-gray-500 font-semibold pt-1 border-t border-gray-800/60 mt-2">
                    <span>Messages: {tk.messages.length}</span>
                    <span>{new Date(tk.createdAt).toLocaleDateString()}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
