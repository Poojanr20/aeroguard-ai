import React from 'react';
import { Award, TrendingDown, Cigarette, Droplets, Shield, HeartPulse, Sparkles, CheckCircle2, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AirQualityData, FamilyProfile } from '../types';
import { calculateImpactLedger } from '../services/impactCalculator';

interface ImpactLedgerProps {
  airQuality: AirQualityData;
  profile: FamilyProfile;
  activeHacks: {
    usesCorsiRosenthal: boolean;
    usesN95Commute: boolean;
    sealedWindowDrafts: boolean;
    middayMicroVentilation: boolean;
    switchedToCleanHeating: boolean;
    switchedToSharedTransit: boolean;
  };
  onToggleHack: (key: keyof ImpactLedgerProps['activeHacks']) => void;
}

export const ImpactLedger: React.FC<ImpactLedgerProps> = ({
  airQuality,
  profile,
  activeHacks,
  onToggleHack,
}) => {
  const metrics = calculateImpactLedger(airQuality, profile, activeHacks);

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">My Clean Air Ledger — Direct Family & Community Impact</h3>
                <p className="text-xs text-slate-400">
                  Evidence-based quantification of toxic particulates blocked, cigarettes avoided, and carbon emissions eliminated by your daily choices.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={triggerCelebration}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-950/50"
            >
              <Sparkles className="w-4 h-4" />
              <span>Celebrate Streak</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 4 Hero Impact Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Cigarettes Avoided */}
        <div className="rounded-3xl bg-gradient-to-b from-rose-950/40 to-slate-900 border border-rose-600/40 p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-rose-300 mb-2">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Berkeley Earth Metric</span>
              <Cigarette className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-4xl font-extrabold text-white tracking-tight">
              {metrics.cigarettesAvoidedDaily}
            </div>
            <div className="text-xs font-semibold text-rose-300 mt-0.5">
              Cigarettes Equiv. Avoided / Day
            </div>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Based on the 22 µg/m³ PM2.5 = 1 cigarette rule. Your mitigations keep this massive toxic burden out of your family's bloodstream.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-rose-950 text-[10px] text-rose-400/80 font-medium">
            ~{Math.round(metrics.cigarettesAvoidedDaily * 30)} cigarettes saved every month
          </div>
        </div>

        {/* Metric 2: Particulate Blocked */}
        <div className="rounded-3xl bg-gradient-to-b from-cyan-950/40 to-slate-900 border border-cyan-500/40 p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-cyan-300 mb-2">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Alveolar Lung Defense</span>
              <Droplets className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-4xl font-extrabold text-white tracking-tight">
              {metrics.pm25InhaledBlockedMicrograms.toLocaleString()}
            </div>
            <div className="text-xs font-semibold text-cyan-300 mt-0.5">
              µg of PM2.5 Blocked / Day
            </div>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Total physical mass of heavy metals, carbon soot, and acidic sulfates intercepted before entering your family's lungs.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-cyan-950 text-[10px] text-cyan-400/80 font-medium">
            Calculated across {profile.familyMembers.schoolKids + profile.familyMembers.toddlersOrInfants + profile.familyMembers.adults + profile.familyMembers.seniors} family members
          </div>
        </div>

        {/* Metric 3: Indoor Air Quality Transformation */}
        <div className="rounded-3xl bg-gradient-to-b from-emerald-950/40 to-slate-900 border border-emerald-500/40 p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-emerald-300 mb-2">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Indoor PM2.5 Cleanout</span>
              <Shield className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-white tracking-tight flex items-baseline gap-2">
              <span className="text-slate-400 line-through text-xl">{metrics.indoorPMAverageBaseline}</span>
              <span className="text-emerald-400">{metrics.indoorPMAverageMitigated}</span>
              <span className="text-xs font-normal text-slate-400">µg/m³</span>
            </div>
            <div className="text-xs font-semibold text-emerald-300 mt-0.5">
              {Math.round(((metrics.indoorPMAverageBaseline - metrics.indoorPMAverageMitigated) / Math.max(1, metrics.indoorPMAverageBaseline)) * 100)}% Particulate Reduction
            </div>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Your home stays a safe clean-air sanctuary even while outdoor winter smog exceeds hazardous thresholds.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-950 text-[10px] text-emerald-400/80 font-medium">
            WHO Safe Target: &lt;15 µg/m³
          </div>
        </div>

        {/* Metric 4: Health Risk Drop */}
        <div className="rounded-3xl bg-gradient-to-b from-purple-950/40 to-slate-900 border border-purple-500/40 p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-purple-300 mb-2">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Cardiorespiratory Risk</span>
              <HeartPulse className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-4xl font-extrabold text-white tracking-tight">
              -{metrics.familyHealthRiskDropPercent}%
            </div>
            <div className="text-xs font-semibold text-purple-300 mt-0.5">
              Acute Health Risk Drop
            </div>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Quantified reduction in bronchial inflammation, acute asthma flare-up probabilities, and cardiovascular oxidative stress.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-purple-950 text-[10px] text-purple-400/80 font-medium">
            {profile.familyMembers.hasAsthmaOrRespiratory ? 'Asthma-weighted protection' : 'Standard family protection'}
          </div>
        </div>

      </div>

      {/* Community Emissions Avoided & Habit Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Community & Climate Dividend (6 cols) */}
        <div className="lg:col-span-6 rounded-3xl glass-panel p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-white text-base">Community Air & Carbon Dividend</h4>
            <span className="text-xs text-emerald-400 font-semibold bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-800">
              Zero-Combustion Impact
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            When your household chooses clean heating and shared transit, you don't just protect yourselves—you stop pumping toxic soot into your neighbors' bedroom windows.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Carbon Prevented</div>
              <div className="text-2xl font-extrabold text-cyan-300 mt-1">
                {metrics.co2PreventedKgMonth} <span className="text-xs font-normal text-slate-400">kg CO2/mo</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Equivalent to planting {Math.round(metrics.co2PreventedKgMonth / 20)} mature trees</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Active Daily Safeguards</div>
              <div className="text-2xl font-extrabold text-emerald-300 mt-1">
                {metrics.activeHacksCount} <span className="text-xs font-normal text-slate-400">/ 6 active</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">{metrics.daysStreakCleanAir} days clean streak</div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Active Safeguards Checklist (6 cols) */}
        <div className="lg:col-span-6 rounded-3xl glass-panel p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-white text-base">Toggle Active Family Safeguards</h4>
            <span className="text-xs text-slate-400">Click to recalculate ledger</span>
          </div>

          <div className="space-y-2">
            {[
              { key: 'usesCorsiRosenthal' as const, label: 'Run Corsi-Rosenthal Box / HEPA Purifier Indoors', badge: '-82% PM2.5' },
              { key: 'usesN95Commute' as const, label: 'Wear Certified N95 / KF94 Masks for Commutes & School Runs', badge: '-92% Inhaled Soot' },
              { key: 'sealedWindowDrafts' as const, label: 'Tape Window Drafts & Use Bottom Door Draft Snakes', badge: '-35% Stack Infiltration' },
              { key: 'middayMicroVentilation' as const, label: 'Ventilate Strictly During Midday Inversion Break (1-3 PM)', badge: 'Flush CO2 Safely' },
              { key: 'switchedToCleanHeating' as const, label: 'Switch to Electric Oil Radiator or Mini-Split Heat Pump', badge: '0 Indoor Soot' },
              { key: 'switchedToSharedTransit' as const, label: 'Carpool or Ride Electric Metro instead of Two-Wheeler', badge: '-60% Traffic Inhalation' },
            ].map((item) => {
              const isActive = activeHacks[item.key];
              return (
                <button
                  key={item.key}
                  onClick={() => onToggleHack(item.key)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    isActive
                      ? 'bg-slate-900/90 border-cyan-500/60 text-slate-100 shadow-md'
                      : 'bg-slate-900/30 border-slate-800/80 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-600'}`} />
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ml-2 ${
                    isActive ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
