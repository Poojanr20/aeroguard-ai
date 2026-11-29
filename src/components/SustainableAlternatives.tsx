import React, { useState } from 'react';
import { Flame, Car, Leaf, ArrowRight, ShieldCheck, AlertOctagon, CheckCircle2, Zap, DollarSign, TrendingDown } from 'lucide-react';
import { HEATING_OPTIONS, TRANSIT_OPTIONS } from '../data/iaqKnowledge';
import { FamilyProfile } from '../types';

interface SustainableAlternativesProps {
  profile: FamilyProfile;
  activeHacks: {
    switchedToCleanHeating: boolean;
    switchedToSharedTransit: boolean;
  };
  onToggleHack: (key: 'switchedToCleanHeating' | 'switchedToSharedTransit') => void;
  onNavigateToTab: (tabId: string) => void;
}

export const SustainableAlternatives: React.FC<SustainableAlternativesProps> = ({
  profile,
  activeHacks,
  onToggleHack,
  onNavigateToTab,
}) => {
  const [selectedHeatingId, setSelectedHeatingId] = useState<string>(
    profile.lifestyle.heatingSource === 'wood_biomass'
      ? 'wood_dung_biomass'
      : profile.lifestyle.heatingSource === 'gas_heater'
      ? 'flueless_gas_heater'
      : 'inverter_heat_pump'
  );

  const [selectedTransitId, setSelectedTransitId] = useState<string>(
    profile.lifestyle.commuteMode === 'two_wheeler' ? 'two_wheeler_bike' : 'carpool_ev'
  );

  const selectedHeating = HEATING_OPTIONS.find((h) => h.id === selectedHeatingId) || HEATING_OPTIONS[0];
  const selectedTransit = TRANSIT_OPTIONS.find((t) => t.id === selectedTransitId) || TRANSIT_OPTIONS[0];

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400">
                <Leaf className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">Sustainable Alternatives & Fuel Switcher</h3>
                <p className="text-xs text-slate-400">
                  Cut emissions at the source. Eliminate dangerous indoor combustion and slash personal toxic exposure during winter smog.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigateToTab('ledger')}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-lg shadow-emerald-950/40"
            >
              <span>View Impact Ledger</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 1. Winter Heating Fuel Switcher */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h4 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-400" /> Winter Heating Source Analyzer
            </h4>
            <p className="text-xs text-slate-400">
              Select what your family currently uses to see direct indoor emissions, carbon output, and recommended upgrades.
            </p>
          </div>

          {/* Quick Toggle for Active Switch */}
          <button
            onClick={() => onToggleHack('switchedToCleanHeating')}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
              activeHacks.switchedToCleanHeating
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${activeHacks.switchedToCleanHeating ? 'text-emerald-400' : 'text-slate-500'}`} />
            <span>Mark Clean Heating Active</span>
          </button>
        </div>

        {/* Heating Option Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {HEATING_OPTIONS.map((opt) => {
            const isSelected = opt.id === selectedHeatingId;
            return (
              <button
                key={opt.id}
                onClick={() => setSelectedHeatingId(opt.id)}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-500 ring-1 ring-cyan-500/50 shadow-lg'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      opt.isGreen ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'
                    }`}>
                      {opt.isGreen ? 'Clean' : 'Combustion'}
                    </span>
                  </div>
                  <div className="font-bold text-slate-200 text-xs sm:text-sm mt-1 leading-tight">{opt.name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 truncate">{opt.fuelType}</div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800 text-[11px]">
                  <span className="text-slate-400">Indoor PM2.5:</span>{' '}
                  <strong className={opt.pm25IndoorContribution > 0 ? 'text-rose-400' : 'text-emerald-400'}>
                    +{opt.pm25IndoorContribution} µg/m³
                  </strong>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Heating Detailed Analysis & Tradeoffs */}
        <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-slate-400">Selected Analysis:</span>
              <span className="font-bold text-white text-base">{selectedHeating.name}</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {selectedHeating.sustainableSwitchNotes}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">CO Asphyxiation Risk:</span>
                <span className={`font-bold uppercase ${
                  selectedHeating.coRisk === 'none' ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {selectedHeating.coRisk}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">Relative Running Cost:</span>
                <span className="font-bold text-slate-200">~${selectedHeating.relativeCostPerMonth}/month</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Recommended Sustainable Switch:
            </div>
            <div className="font-bold text-slate-100 text-sm">
              {selectedHeating.recommendedCleanAlternative}
            </div>
            <div className="text-[11px] text-slate-400">
              Zero direct indoor soot, zero carbon monoxide danger, and dramatically cleaner neighborhood air.
            </div>
          </div>
        </div>

      </div>

      {/* 2. Winter Commute & Transit Switcher */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h4 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <Car className="w-4 h-4 text-cyan-400" /> Commute Exposure & Inhalation Calculator
            </h4>
            <p className="text-xs text-slate-400">
              Two-wheeler riders inhale 1.45x more direct particulate than ambient air due to tailpipe proximity.
            </p>
          </div>

          <button
            onClick={() => onToggleHack('switchedToSharedTransit')}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
              activeHacks.switchedToSharedTransit
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${activeHacks.switchedToSharedTransit ? 'text-cyan-400' : 'text-slate-500'}`} />
            <span>Mark Shared Transit Active</span>
          </button>
        </div>

        {/* Transit Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TRANSIT_OPTIONS.map((t) => {
            const isSelected = t.id === selectedTransitId;
            return (
              <button
                key={t.id}
                onClick={() => setSelectedTransitId(t.id)}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-500 ring-1 ring-cyan-500/50 shadow-lg'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      t.suitabilityForWinterSmog === 'best'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : t.suitabilityForWinterSmog === 'recommended'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                        : t.suitabilityForWinterSmog === 'caution'
                        ? 'bg-amber-950 text-amber-300 border border-amber-800'
                        : 'bg-rose-950 text-rose-300 border border-rose-800'
                    }`}>
                      {t.suitabilityForWinterSmog.toUpperCase()}
                    </span>
                  </div>

                  <div className="font-bold text-slate-200 text-sm mt-1">{t.name}</div>
                  <div className="text-xs text-slate-400 mt-2">
                    Inhalation Exposure: <strong className={t.inhalationExposureFactor > 1 ? 'text-rose-400' : 'text-emerald-400'}>{t.inhalationExposureFactor}x</strong>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex justify-between">
                  <span>Carbon Footprint:</span>
                  <span className="font-semibold text-slate-300">{t.emissionsPerKmGramsCO2} g CO2/km</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Transit Analysis */}
        <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <div className="font-bold text-slate-200">Winter Commute Protocol: {selectedTransit.name}</div>
              <p className="text-slate-300 leading-relaxed">{selectedTransit.smogTips}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
