/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSMM } from '../context/SMMContext';
import { Search, Star, Sparkles, Filter, Info, Eye, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onSelectService?: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { categories, services, favoriteServices, toggleFavoriteService, currentUser } = useSMM();
  
  const [selectedCat, setSelectedCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [activeInfoSrv, setActiveInfoSrv] = useState<string | null>(null);

  // Dynamic filter lists
  const filteredServices = services.filter(srv => {
    const matchesCategory = selectedCat === 'all' || srv.categoryId === selectedCat;
    const matchesSearch = srv.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          srv.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFavorite = !onlyFavorites || favoriteServices.includes(srv.id);
    return matchesCategory && matchesSearch && matchesFavorite && srv.active;
  });

  return (
    <div className="space-y-6 pb-24 md:pb-6" id="services-catalog-wrapper">
      {/* Title & Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#111827] border border-gray-800 p-6 rounded-3xl gap-4 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-1.5">
            <Sparkles className="h-5 w-5 text-[#6366F1]" />
            <span>SMM Service Catalog</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">Explore our fully verified list of social platform optimization APIs</p>
        </div>

        {/* Total counters */}
        <div className="flex space-x-4">
          <div className="bg-[#0B1120] border border-gray-800 px-4 py-2.5 rounded-2xl text-center">
            <span className="text-[9px] text-gray-500 font-bold block uppercase">VERIFIED APIS</span>
            <span className="text-sm font-black text-white">{services.length} active</span>
          </div>
          <div className="bg-[#0B1120] border border-gray-800 px-4 py-2.5 rounded-2xl text-center">
            <span className="text-[9px] text-[#8B5CF6] font-bold block uppercase">MY FAVORITES</span>
            <span className="text-sm font-black text-[#8B5CF6]">{favoriteServices.length} saved</span>
          </div>
        </div>
      </div>

      {/* Filter and Search controls bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="services-controls-bar">
        {/* Search */}
        <div className="md:col-span-2 relative flex items-center">
          <Search className="absolute left-3.5 h-4 w-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search followers, likes, watch hours, views..."
            className="w-full bg-[#111827] border border-gray-800 focus:border-[#6366F1] text-xs sm:text-sm rounded-2xl py-3 px-4 pl-10 text-white focus:outline-none"
          />
        </div>

        {/* Category selector */}
        <div className="relative">
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="w-full bg-[#111827] border border-[#111827] hover:border-gray-800 text-xs sm:text-sm text-gray-200 rounded-2xl py-3 px-4 focus:outline-none cursor-pointer font-bold"
          >
            <option value="all">All Platforms</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name.split(' (')[0]}</option>
            ))}
          </select>
        </div>

        {/* Favorites filter toggle */}
        <button
          onClick={() => setOnlyFavorites(!onlyFavorites)}
          className={`px-4 py-3 border rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition cursor-pointer ${
            onlyFavorites 
              ? 'bg-[#8B5CF6]/10 border-[#8B5CF6] text-[#8B5CF6]' 
              : 'bg-[#111827] border-[#111827] hover:border-gray-800 text-gray-400'
          }`}
        >
          <Star className={`h-4 w-4 ${onlyFavorites ? 'fill-current' : ''}`} />
          <span>My Favorite Services</span>
        </button>
      </div>

      {/* Services Grid list */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl overflow-hidden shadow-xl" id="services-table-grid">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-[#111827]">
                <th className="py-3.5 px-4 w-10">Fav</th>
                <th className="py-3.5 px-4 w-16">ID</th>
                <th className="py-3.5 px-4">Service Details</th>
                <th className="py-3.5 px-4 text-center w-28">Rate / 1K</th>
                <th className="py-3.5 px-4 text-center w-24">Min / Max</th>
                <th className="py-3.5 px-4 text-center w-24">Avg Speed</th>
                {currentUser && <th className="py-3.5 px-4 text-center w-28">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/40 text-xs">
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-gray-500 font-semibold">
                    No active services match your filters or search terms.
                  </td>
                </tr>
              ) : (
                filteredServices.map((srv) => {
                  const isFavorite = favoriteServices.includes(srv.id);
                  const isInfoOpen = activeInfoSrv === srv.id;
                  
                  return (
                    <React.Fragment key={srv.id}>
                      <tr className="hover:bg-gray-800/10 transition">
                        <td className="py-4 px-4 text-center">
                          <button
                            onClick={() => toggleFavoriteService(srv.id)}
                            className="text-gray-600 hover:text-amber-400 transition focus:outline-none cursor-pointer"
                          >
                            <Star className={`h-4.5 w-4.5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                          </button>
                        </td>
                        <td className="py-4 px-4 font-mono font-bold text-gray-400 text-[10px]">{srv.id}</td>
                        <td className="py-4 px-4 max-w-sm sm:max-w-md">
                          <div className="flex flex-col">
                            <span className="font-extrabold text-white text-xs sm:text-sm leading-snug">{srv.name}</span>
                            <div className="flex items-center space-x-3 mt-1.5">
                              <button 
                                onClick={() => setActiveInfoSrv(isInfoOpen ? null : srv.id)}
                                className="text-[10px] text-indigo-400 font-semibold hover:text-indigo-300 flex items-center space-x-1 cursor-pointer"
                              >
                                <Info className="h-3 w-3" />
                                <span>{isInfoOpen ? "Hide Description" : "View Details"}</span>
                              </button>
                              
                              {srv.refillSupport && (
                                <span className="text-[9px] font-bold text-green-400 bg-green-950/20 px-1.5 py-0.5 rounded border border-green-500/10">REFILL</span>
                              )}
                              {srv.cancelSupport && (
                                <span className="text-[9px] font-bold text-blue-400 bg-blue-950/20 px-1.5 py-0.5 rounded border border-blue-500/10">CANCEL</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="text-sm font-extrabold text-[#22C55E]">₹{srv.ratePer1000.toFixed(2)}</span>
                          <span className="text-[9px] text-gray-500 block">per 1000 units</span>
                        </td>
                        <td className="py-4 px-4 text-center text-gray-300 font-mono text-[10px]">
                          <div>Min: {srv.minQty.toLocaleString()}</div>
                          <div className="text-gray-500">Max: {srv.maxQty.toLocaleString()}</div>
                        </td>
                        <td className="py-4 px-4 text-center text-gray-300 font-bold">{srv.averageTime}</td>
                        {currentUser && (
                          <td className="py-4 px-4 text-center">
                            {onSelectService ? (
                              <button
                                onClick={() => onSelectService(srv.id)}
                                className="px-3 py-1.5 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 text-white font-extrabold text-xs rounded-xl active:scale-95 cursor-pointer transition shadow-sm flex items-center justify-center space-x-1 mx-auto"
                              >
                                <span>Order</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            ) : null}
                          </td>
                        )}
                      </tr>

                      {/* Expandable description block */}
                      {isInfoOpen && (
                        <tr className="bg-[#0B1120]/40">
                          <td colSpan={currentUser ? 7 : 6} className="py-4 px-8 border-t border-b border-gray-800/60">
                            <div className="bg-[#0B1120] border border-gray-800 rounded-2xl p-5 text-xs sm:text-sm text-gray-400 whitespace-pre-line font-mono leading-relaxed relative">
                              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Instructions & Specifications</span>
                              {srv.description}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
