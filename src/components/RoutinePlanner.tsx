import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, Shield, AlertCircle, ArrowRight, Sparkles, Filter, Leaf, Car, Coffee, Moon, Sun, Wind } from 'lucide-react';
import { AirQualityData, FamilyProfile, DailyRoutineSlot } from '../types';
import { generatePersonalizedRoutine } from '../services/geminiService';

interface RoutinePlannerProps {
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
  onToggleHack: (key: keyof RoutinePlannerProps['activeHacks']) => void;
  onNavigateToTab: (tabId: string) => void;
}

export const RoutinePlanner: React.FC<RoutinePlannerProps> = ({
  airQuality,
  profile,
  activeHacks,
  onToggleHack,
  onNavigateToTab,
}) => {
  const routineSlots: DailyRoutineSlot[] = generatePersonalizedRoutine(airQuality, profile);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('slot-1');

  const selectedSlot = routineSlots.find((s) => s.id === selectedSlotId) || routineSlots[0];

  const getSlotIcon = (id: string) => {
    switch (id) {
      case 'slot-1': return <Car className="w-4 h-4 text-amber-400" />;
      case 'slot-2': return <Coffee className="w-4 h-4 text-cyan-400" />;
      case 'slot-3': return <Sun className="w-4 h-4 text-emerald-400" />;
      case 'slot-4': return <Wind className="w-4 h-4 text-orange-400" />;
      case 'slot-5': return <Leaf className="w-4 h-4 text-rose-400" />;
      case 'slot-6': return <Moon className="w-4 h-4 text-indigo-400" />;
      default: return <Clock className="w-4 h-4 text-cyan-400" />;
    }
  };

  const getRiskBadge = (level: DailyRoutineSlot['smogRiskLevel']) => {
    switch (level) {
      case 'critical':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">Critical Smog Risk</span>;
      case 'high':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">High Inversion</span>;
      case 'moderate':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">Moderate Exposure</span>;
      default:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Low Risk</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Info Banner */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
                <Calendar className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">Personalized Low-Emission Daily Routine</h3>
                <p className="text-xs text-slate-400">
                  Customized for {profile.name} ({profile.familyMembers.schoolKids} kids, {profile.familyMembers.seniors} seniors) in {airQuality.city}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Active Habits Toggles Summary */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium mr-1">Active Safeguards:</span>
            <button
              onClick={() => onToggleHack('usesN95Commute')}
              className={`text-xs px-2.5 py-1 rounded-xl border transition-all ${
                activeHacks.usesN95Commute
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              😷 N95 Commute
            </button>
            <button
              onClick={() => onToggleHack('usesCorsiRosenthal')}
              className={`text-xs px-2.5 py-1 rounded-xl border transition-all ${
                activeHacks.usesCorsiRosenthal
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              🌀 Air Purifiers On
            </button>
            <button
              onClick={() => onToggleHack('switchedToCleanHeating')}
              className={`text-xs px-2.5 py-1 rounded-xl border transition-all ${
                activeHacks.switchedToCleanHeating
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              🔥 Clean Heating
            </button>
          </div>
        </div>
      </div>

      {/* Main Routine Layout: Interactive Schedule Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Timeline Slots List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 px-1">
            Today's Inversion-Optimized Schedule
          </div>

          <div className="space-y-2">
            {routineSlots.map((slot) => {
              const isSelected = slot.id === selectedSlotId;
              return (
                <button
                  key={slot.id}
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-slate-900/90 border-cyan-500/60 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/40'
                      : 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/70 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/80 shrink-0 mt-0.5">
                      {getSlotIcon(slot.id)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-cyan-300">{slot.timeWindow}</span>
                        {slot.ventilationSafe && (
                          <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-1.5 py-0.2 rounded font-medium">
                            15m Vent
                          </span>
                        )}
                      </div>
                      <div className="font-bold text-slate-200 text-sm mt-0.5">{slot.activity}</div>
                      <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">{slot.typicalSmogState}</div>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col items-end">
                    {getRiskBadge(slot.smogRiskLevel)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Slot Deep-Dive & Action Plan (7 cols) */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl glass-panel p-6 border border-slate-800 space-y-6 sticky top-24">
            
            {/* Slot Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-700 text-cyan-400">
                  {getSlotIcon(selectedSlot.id)}
                </div>
                <div>
                  <div className="text-xs text-cyan-400 font-mono font-semibold">{selectedSlot.timeWindow}</div>
                  <h4 className="text-lg font-extrabold text-white">{selectedSlot.activity}</h4>
                  <p className="text-xs text-slate-400">{selectedSlot.typicalSmogState}</p>
                </div>
              </div>

              <div>
                {getRiskBadge(selectedSlot.smogRiskLevel)}
              </div>
            </div>

            {/* Recommended Action Card */}
            <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <Shield className="w-4 h-4 text-cyan-400" /> Protective Health Protocol
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedSlot.recommendedAction}
              </p>
            </div>

            {/* Low-Emission Alternative Card */}
            <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <Sparkles className="w-4 h-4 text-emerald-400" /> Low-Emission & Sustainable Alternative
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedSlot.lowEmissionAlternative}
              </p>
            </div>

            {/* Gear & Tools Checklist */}
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Required Gear & Safeguards
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedSlot.gearRequired.map((gear, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> {gear}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick action buttons linked to other tabs */}
            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                onClick={() => onNavigateToTab('iaq')}
                className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
              >
                <span>Explore IAQ Hacks & Purifier Builder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onNavigateToTab('alternatives')}
                className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
              >
                <span>Compare Heating & Transit Impact</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
