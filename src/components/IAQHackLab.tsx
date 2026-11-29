import React, { useState } from 'react';
import { Hammer, Wind, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, Layers, Sliders, DollarSign, Volume2, Sparkles, Flame, Droplets, Info } from 'lucide-react';
import { CorsiRosenthalConfig, CorsiRosenthalResult } from '../types';
import { calculateCorsiRosenthal } from '../services/impactCalculator';
import { IAQ_HACKS, MYTH_BUSTERS } from '../data/iaqKnowledge';

export const IAQHackLab: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'cr_box' | 'hacks_guide' | 'mythbusters'>('cr_box');

  // Corsi-Rosenthal Box Interactive State
  const [crConfig, setCrConfig] = useState<CorsiRosenthalConfig>({
    fanDiameterInches: 20,
    fanSpeed: 'medium',
    filterCount: 4,
    mervRating: 13,
    roomAreaSqFt: 350,
    ceilingHeightFt: 9,
  });

  const crResult: CorsiRosenthalResult = calculateCorsiRosenthal(crConfig);

  return (
    <div className="space-y-6">
      
      {/* Sub-tab Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('cr_box')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeSubTab === 'cr_box'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Hammer className="w-4 h-4" />
          <span>DIY Corsi-Rosenthal Purifier Studio</span>
        </button>

        <button
          onClick={() => setActiveSubTab('hacks_guide')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeSubTab === 'hacks_guide'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Indoor IAQ Hacks & Protocols</span>
        </button>

        <button
          onClick={() => setActiveSubTab('mythbusters')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeSubTab === 'mythbusters'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Smog Myth-Busters (Plants, Incense & Ozone)</span>
        </button>
      </div>

      {/* 1. DIY Corsi-Rosenthal Purifier Studio */}
      {activeSubTab === 'cr_box' && (
        <div className="space-y-6">
          
          <div className="rounded-3xl glass-panel p-6 border border-slate-800">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
                    <Hammer className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">Interactive Corsi-Rosenthal Box Calculator</h3>
                    <p className="text-xs text-slate-400">
                      Rivals a $600 commercial HEPA air purifier for $40–$60. Engineered by environmental scientists Dr. Richard Corsi & Jim Rosenthal.
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-800">
                  Open-Source Science
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Interactive Builder Controls (5 cols) */}
            <div className="lg:col-span-5 rounded-3xl glass-panel p-6 border border-slate-800 space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider pb-2 border-b border-slate-800">
                <Sliders className="w-4 h-4 text-cyan-400" /> Configure Your Build
              </div>

              {/* Fan Diameter */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Box Fan Size
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setCrConfig({ ...crConfig, fanDiameterInches: 20 })}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      crConfig.fanDiameterInches === 20
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>20-inch Box Fan (Standard)</span>
                  </button>
                  <button
                    onClick={() => setCrConfig({ ...crConfig, fanDiameterInches: 16 })}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      crConfig.fanDiameterInches === 16
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>16-inch Compact Fan</span>
                  </button>
                </div>
              </div>

              {/* Filter Configuration */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Filter Configuration & Surface Area
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setCrConfig({ ...crConfig, filterCount: 4 })}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-center transition-all ${
                      crConfig.filterCount === 4
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <div>4-Filter Cube</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Most Popular</div>
                  </button>

                  <button
                    onClick={() => setCrConfig({ ...crConfig, filterCount: 5 })}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-center transition-all ${
                      crConfig.filterCount === 5
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <div>5-Filter Comp-Cube</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Max Airflow</div>
                  </button>

                  <button
                    onClick={() => setCrConfig({ ...crConfig, filterCount: 2 })}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-center transition-all ${
                      crConfig.filterCount === 2
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <div>2-Filter Wedge</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Narrow Space</div>
                  </button>
                </div>
              </div>

              {/* MERV Rating */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Filter Efficiency Rating
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setCrConfig({ ...crConfig, mervRating: 13 })}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-medium transition-all ${
                      crConfig.mervRating === 13
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    MERV-13 (Recommended)
                  </button>
                  <button
                    onClick={() => setCrConfig({ ...crConfig, mervRating: 14 })}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-medium transition-all ${
                      crConfig.mervRating === 14
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    MERV-14 (Ultra Fine)
                  </button>
                  <button
                    onClick={() => setCrConfig({ ...crConfig, mervRating: 11 })}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-medium transition-all ${
                      crConfig.mervRating === 11
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    MERV-11 (Budget)
                  </button>
                </div>
              </div>

              {/* Fan Speed */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Operating Fan Speed
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as const).map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setCrConfig({ ...crConfig, fanSpeed: spd })}
                      className={`py-1.5 capitalize rounded-xl border text-xs font-medium transition-all ${
                        crConfig.fanSpeed === spd
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {spd} ({spd === 'low' ? '44 dB' : spd === 'medium' ? '52 dB' : '61 dB'})
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Room Area */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-300 mb-1.5">
                  <span>Target Room Area:</span>
                  <span className="font-bold text-cyan-400">{crConfig.roomAreaSqFt} sq ft</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="25"
                  value={crConfig.roomAreaSqFt}
                  onChange={(e) => setCrConfig({ ...crConfig, roomAreaSqFt: Number(e.target.value) })}
                  className="w-full accent-cyan-500 bg-slate-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>Small Bedroom (150 sq ft)</span>
                  <span>Living Room (500 sq ft)</span>
                  <span>Large Hall (1000 sq ft)</span>
                </div>
              </div>

            </div>

            {/* Calculated Output & Metrics (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Big CADR & ACH Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 shadow-lg">
                  <div className="text-[10px] text-cyan-300 uppercase tracking-wider font-semibold">Clean Air Delivery Rate</div>
                  <div className="text-3xl font-extrabold text-cyan-200 mt-1">
                    {crResult.cadrCfm} <span className="text-xs font-normal text-cyan-400">CFM</span>
                  </div>
                  <div className="text-[10px] text-cyan-400/80 mt-1">Cubic Feet per Minute</div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 shadow-lg">
                  <div className="text-[10px] text-emerald-300 uppercase tracking-wider font-semibold">Air Changes / Hour</div>
                  <div className="text-3xl font-extrabold text-emerald-200 mt-1">
                    {crResult.airChangesPerHour} <span className="text-xs font-normal text-emerald-400">ACH</span>
                  </div>
                  <div className="text-[10px] text-emerald-400/80 mt-1">Target for Smog: &gt;5.0 ACH</div>
                </div>

                <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 shadow-lg">
                  <div className="text-[10px] text-amber-300 uppercase tracking-wider font-semibold">Cost Comparison</div>
                  <div className="text-2xl font-extrabold text-amber-200 mt-1">
                    ${crResult.estimatedCostUsd} <span className="text-xs font-normal text-slate-400 line-through">${crResult.commercialEquivCostUsd}</span>
                  </div>
                  <div className="text-[10px] text-amber-400/80 mt-1">Saves ${crResult.savingsUsd} vs Commercial HEPA</div>
                </div>
              </div>

              {/* Detailed Performance Breakdown */}
              <div className="rounded-3xl glass-panel p-5 border border-slate-800 space-y-4">
                <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" /> Filtration Performance in Your Room
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-300">Expected PM2.5 Indoor Drop after 45 Mins:</span>
                    <span className="font-bold text-emerald-400">{crResult.pm25ReductionPercent}% cleaner air</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-300">Max Room Coverage at Ideal 5 ACH:</span>
                    <span className="font-bold text-cyan-300">{crResult.recommendedRoomMaxSqFt} sq ft</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-300">Filter Replacement Lifespan:</span>
                    <span className="font-bold text-amber-300">~{crResult.filterLifespanMonths} months of winter use</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-300">Acoustic Noise Level:</span>
                    <span className="font-bold text-slate-200">{crResult.estimatedNoiseDb} dB (Library Whisper)</span>
                  </div>
                </div>

                {/* The Shroud Secret Callout */}
                <div className="rounded-2xl bg-cyan-950/30 border border-cyan-800/60 p-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <div className="font-bold text-cyan-200">The Secret: The Cardboard Fan Shroud</div>
                      <p className="text-slate-300 leading-relaxed">
                        A typical box fan has dead space in the corners where air naturally recirculates backwards into the fan blade tips. Adding a simple cardboard shroud with a 15-inch circular hole on the front grill eliminates this vortex, <strong>increasing airflow through the filters by up to 35%</strong>.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

      {/* 2. Indoor IAQ Hacks & Protocols */}
      {activeSubTab === 'hacks_guide' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {IAQ_HACKS.map((hack) => (
            <div key={hack.id} className="rounded-3xl glass-panel p-6 border border-slate-800 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {hack.category.replace('_', ' ')}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400">
                    Effectiveness: {hack.effectivenessScore}/10
                  </span>
                </div>

                <h4 className="text-base font-bold text-white">{hack.title}</h4>
                <p className="text-xs text-slate-300 mt-1">{hack.summary}</p>

                <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                  <span>Cost: <strong className="text-slate-200">{hack.costEstimate}</strong></span>
                  <span>•</span>
                  <span>Effort: <strong className="text-slate-200">{hack.difficulty}</strong></span>
                </div>

                {/* Steps List */}
                <div className="mt-4 space-y-2">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">How to Execute:</div>
                  <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                    {hack.steps.map((st, i) => (
                      <li key={i} className="leading-snug">{st}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mechanism & Pitfall */}
              <div className="pt-3 border-t border-slate-800/80 space-y-2 text-[11px]">
                <div className="text-slate-400">
                  <strong className="text-cyan-400">Scientific Principle:</strong> {hack.scientificMechanism}
                </div>
                <div className="text-rose-300 bg-rose-950/30 p-2 rounded-xl border border-rose-900/40">
                  <strong className="text-rose-400">Common Pitfall:</strong> {hack.commonPitfall}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Smog Mythbusters */}
      {activeSubTab === 'mythbusters' && (
        <div className="space-y-6">
          <div className="rounded-3xl glass-panel p-6 border border-slate-800">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" /> Scientific Myth-Busting for Winter Smog
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Misleading hacks and commercial pseudosciences waste family money and expose children to harmful fine particulates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MYTH_BUSTERS.map((mb) => (
              <div
                key={mb.id}
                className={`rounded-3xl p-6 border flex flex-col justify-between space-y-4 ${
                  mb.verdict === 'Dangerous Practice'
                    ? 'bg-rose-950/30 border-rose-600/40'
                    : 'bg-slate-900/70 border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      mb.verdict === 'Dangerous Practice'
                        ? 'bg-rose-500 text-slate-950'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}>
                      {mb.verdict}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-100">"{mb.claim}"</h4>
                  <p className="text-xs text-slate-300 mt-2 font-medium">{mb.shortExplanation}</p>

                  <div className="mt-4 p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-400 leading-relaxed">
                    <strong className="text-slate-200 block mb-1">Aerosol Science Reality:</strong>
                    {mb.scientificReality}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300">
                  <strong className="text-emerald-400 block mb-0.5">What You Should Do Instead:</strong>
                  {mb.betterAlternative}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
