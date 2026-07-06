/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { Terminal, Key, Copy, RefreshCw, CheckCircle2, ChevronRight, Settings, Info } from 'lucide-react';

export const APIPage: React.FC = () => {
  const { currentUser, regenerateApiKey } = useSMM();
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyKey = () => {
    if (!currentUser) return;
    navigator.clipboard.writeText(currentUser.apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 1500);
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 1500);
  };

  const codeSnippets = {
    addOrder: `{
  "key": "${currentUser?.apiKey || 'YOUR_API_KEY_HERE'}",
  "action": "add",
  "service": "SRV_INSTA_01",
  "link": "https://www.instagram.com/virat.kohli",
  "quantity": 1000
}`,
    checkStatus: `{
  "key": "${currentUser?.apiKey || 'YOUR_API_KEY_HERE'}",
  "action": "status",
  "order": "ORD_12343"
}`,
    checkBalance: `{
  "key": "${currentUser?.apiKey || 'YOUR_API_KEY_HERE'}",
  "action": "balance"
}`
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-24 md:pb-6" id="api-doc-wrapper">
      {/* API Key Controller panel */}
      <div className="lg:col-span-1 space-y-6" id="api-key-panel">
        <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl">
          <div className="flex items-center space-x-3 mb-5 border-b border-gray-800 pb-3">
            <Key className="h-5 w-5 text-[#6366F1]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">My Reseller API Key</h3>
          </div>

          {currentUser ? (
            <div className="space-y-4">
              <p className="text-xs text-gray-400 leading-relaxed">
                Use your unique API Key below to authenticate and post growth orders securely from your own website panels. Keep this key strictly confidential.
              </p>

              {/* API Key box */}
              <div className="bg-[#0B1120] border border-gray-800 p-3 rounded-2xl flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-gray-300 truncate max-w-[160px]">{currentUser.apiKey}</span>
                <button 
                  onClick={handleCopyKey}
                  className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg hover:text-white transition cursor-pointer"
                  title="Copy API Key"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>

              {copiedKey && (
                <p className="text-[10px] text-green-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>API Key copied to clipboard!</span>
                </p>
              )}

              {/* Regenerate Trigger */}
              <button
                onClick={regenerateApiKey}
                className="w-full py-2.5 bg-indigo-950/40 hover:bg-indigo-950/80 border border-indigo-900/60 text-xs font-bold text-indigo-400 rounded-xl transition flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Regenerate API Key</span>
              </button>
            </div>
          ) : (
            <p className="text-xs text-gray-500">Sign Up / Login to generate and review your reseller credentials.</p>
          )}
        </div>

        {/* API Info Board */}
        <div className="bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl">
          <h4 className="text-xs font-bold text-white mb-3 uppercase tracking-wider flex items-center gap-1">
            <Info className="h-4 w-4 text-[#8B5CF6]" />
            <span>Connection Details</span>
          </h4>
          <ul className="space-y-3 text-xs text-gray-400">
            <li className="flex items-start gap-2">
              <ChevronRight className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
              <span>HTTP Format: <strong className="text-gray-200">POST Request</strong> only</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
              <span>Content-Type: <strong className="text-gray-200">application/json</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
              <span>Endpoints Base URL: <br />
                <code className="text-indigo-400 font-mono text-[10px] bg-[#0B1120] p-1 rounded inline-block mt-1">https://smm.pro/api/v2</code>
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* REST Endpoints documentation panel */}
      <div className="lg:col-span-2 bg-[#111827] border border-gray-800 p-6 rounded-3xl shadow-xl space-y-6" id="api-docs-panel">
        <div className="flex items-center space-x-3 border-b border-gray-800 pb-4 mb-6">
          <Terminal className="h-5 w-5 text-[#6366F1]" />
          <div>
            <h2 className="text-lg font-bold text-white">REST API Documentation</h2>
            <p className="text-xs text-gray-500">Integrate and fully automate SMM panel reselling via standard APIs</p>
          </div>
        </div>

        {/* 1. Place Order endpoint */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span className="px-2 py-0.5 bg-green-950 text-green-400 rounded text-[10px] font-mono border border-green-900/30">POST</span>
              <span>1. Place New SMM Order</span>
            </h4>
            <button 
              onClick={() => handleCopyCode('addOrder', codeSnippets.addOrder)}
              className="text-[10px] font-bold text-[#6366F1] hover:text-[#8B5CF6] flex items-center gap-1 transition cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copiedCode === 'addOrder' ? 'Copied' : 'Copy Payload'}</span>
            </button>
          </div>
          <div className="bg-[#0B1120] p-4 rounded-2xl border border-gray-800/80">
            <pre className="text-xs text-gray-300 font-mono overflow-x-auto whitespace-pre">{codeSnippets.addOrder}</pre>
          </div>
        </div>

        {/* 2. Check Order Status */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span className="px-2 py-0.5 bg-green-950 text-green-400 rounded text-[10px] font-mono border border-green-900/30">POST</span>
              <span>2. Check Order Status</span>
            </h4>
            <button 
              onClick={() => handleCopyCode('checkStatus', codeSnippets.checkStatus)}
              className="text-[10px] font-bold text-[#6366F1] hover:text-[#8B5CF6] flex items-center gap-1 transition cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copiedCode === 'checkStatus' ? 'Copied' : 'Copy Payload'}</span>
            </button>
          </div>
          <div className="bg-[#0B1120] p-4 rounded-2xl border border-gray-800/80">
            <pre className="text-xs text-gray-300 font-mono overflow-x-auto whitespace-pre">{codeSnippets.checkStatus}</pre>
          </div>
        </div>

        {/* 3. Check Wallet Balance */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span className="px-2 py-0.5 bg-green-950 text-green-400 rounded text-[10px] font-mono border border-green-900/30">POST</span>
              <span>3. Check Account Balance</span>
            </h4>
            <button 
              onClick={() => handleCopyCode('checkBalance', codeSnippets.checkBalance)}
              className="text-[10px] font-bold text-[#6366F1] hover:text-[#8B5CF6] flex items-center gap-1 transition cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copiedCode === 'checkBalance' ? 'Copied' : 'Copy Payload'}</span>
            </button>
          </div>
          <div className="bg-[#0B1120] p-4 rounded-2xl border border-gray-800/80">
            <pre className="text-xs text-gray-300 font-mono overflow-x-auto whitespace-pre">{codeSnippets.checkBalance}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
