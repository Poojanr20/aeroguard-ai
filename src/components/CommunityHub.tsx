import React, { useState } from 'react';
import { Users, Copy, Check, MessageSquare, MapPin, ShieldAlert, Heart, Car, Sparkles, Building2, Flame } from 'lucide-react';
import { COMMUNITY_ANTI_BURN_TEMPLATES } from '../data/iaqKnowledge';

export const CommunityHub: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'anti_burn' | 'carpool' | 'safe_havens'>('anti_burn');

  const copyTemplate = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">Community Smog Defense & Neighborhood Action Hub</h3>
                <p className="text-xs text-slate-400">
                  Clean air is a collective right. Organize school carpools, stop neighborhood leaf burning respectfully, and share filtered safe zones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Community Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('anti_burn')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === 'anti_burn'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Flame className="w-4 h-4 text-orange-400" />
          <span>Anti-Burning Community Notices</span>
        </button>

        <button
          onClick={() => setActiveTab('carpool')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === 'carpool'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Car className="w-4 h-4 text-cyan-400" />
          <span>School Run Carpool Board</span>
        </button>

        <button
          onClick={() => setActiveTab('safe_havens')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === 'safe_havens'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Building2 className="w-4 h-4 text-emerald-400" />
          <span>Clean Air Havens & Shelters</span>
        </button>
      </div>

      {/* 1. Anti-Burn Notices */}
      {activeTab === 'anti_burn' && (
        <div className="space-y-5">
          <div className="text-xs text-slate-300">
            Winter leaf and trash burning in alleys creates localized PM2.5 spikes exceeding 800 µg/m³. Share these respectful, scientifically grounded notices on your neighborhood WhatsApp or building noticeboard.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMMUNITY_ANTI_BURN_TEMPLATES.map((tmpl, idx) => (
              <div key={idx} className="rounded-3xl glass-panel p-6 border border-slate-800 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {tmpl.language}
                    </span>
                    <button
                      onClick={() => copyTemplate(tmpl.text, idx)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 px-3 py-1 rounded-xl bg-cyan-950/60 border border-cyan-800/80 transition-colors"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy for WhatsApp / Noticeboard</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h4 className="font-bold text-slate-100 text-sm sm:text-base">{tmpl.title}</h4>
                  
                  <div className="mt-3 p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-line leading-relaxed max-h-64 overflow-y-auto">
                    {tmpl.text}
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-rose-400" />
                  <span>Emphasizes child health and composting alternatives without blaming or hostility.</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. School Carpool Board */}
      {activeTab === 'carpool' && (
        <div className="rounded-3xl glass-panel p-6 border border-slate-800 space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-bold text-white text-base">Neighborhood School Run Smog Shield</h4>
              <p className="text-xs text-slate-400">
                School gates during 7:30 - 8:30 AM experience severe tailpipe particulate pooling. Coordinate carpools to eliminate 75% of vehicle congestion.
              </p>
            </div>
            <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-3 py-1 rounded-xl border border-cyan-800">
              Active Community Route
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">Sector 14 ⇄ St. Xavier School</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full font-bold">4 Kids Joined</span>
              </div>
              <p className="text-xs text-slate-400">EV SUV with HEPA cabin filter installed. Departure 7:40 AM.</p>
              <div className="text-[10px] text-cyan-300">Driver: Sharma Family (Seats Available: 2)</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">Greenwood Enclave ⇄ DPS</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full font-bold">3 Kids Joined</span>
              </div>
              <p className="text-xs text-slate-400">Recirculate HVAC active. Departure 7:25 AM.</p>
              <div className="text-[10px] text-cyan-300">Driver: Khan Family (Seats Available: 1)</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-dashed border-slate-700 flex flex-col items-center justify-center p-6 text-center">
              <Car className="w-6 h-6 text-slate-500 mb-2" />
              <div className="text-xs font-bold text-slate-300">Propose a New School Carpool</div>
              <p className="text-[10px] text-slate-500 mt-1">Connect with 3-4 families living within 1 km</p>
            </div>
          </div>
        </div>
      )}

      {/* 3. Clean Air Havens */}
      {activeTab === 'safe_havens' && (
        <div className="rounded-3xl glass-panel p-6 border border-slate-800 space-y-5">
          <div>
            <h4 className="font-bold text-white text-base">Public Clean Air Sanctuaries & Safe Havens</h4>
            <p className="text-xs text-slate-400">
              For families in drafty rentals or without high-CADR home filtration, these public facilities maintain continuously filtered indoor air.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <Building2 className="w-4 h-4 text-cyan-400" /> City Central Public Library
              </div>
              <p className="text-xs text-slate-400">Central AHU with MERV-14 commercial filtration. Indoor PM2.5 maintained below 25 µg/m³.</p>
              <div className="text-[10px] text-emerald-400 font-semibold">Free Public Entry • 9 AM - 8 PM</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <Building2 className="w-4 h-4 text-cyan-400" /> Underground Metro Interchange Stations
              </div>
              <p className="text-xs text-slate-400">Deep subterranean stations sheltered from ground-level inversion smog. Excellent for study or transit.</p>
              <div className="text-[10px] text-emerald-400 font-semibold">Climate-Controlled • Continuous Air Scrubbing</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <Building2 className="w-4 h-4 text-cyan-400" /> Community Health Centers
              </div>
              <p className="text-xs text-slate-400">Equipped with medical-grade HEPA filtration and nebulizer support for asthmatic emergencies.</p>
              <div className="text-[10px] text-rose-400 font-semibold">24/7 Respiratory Assistance</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
