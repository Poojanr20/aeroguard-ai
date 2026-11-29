import React from 'react';
import { ShieldAlert, AlertTriangle, Wind, Droplets, Thermometer, Gauge, Clock, CheckCircle2, XCircle, ArrowUpRight, Flame, Info } from 'lucide-react';
import { AirQualityData, FamilyProfile } from '../types';

interface SmogRadarProps {
  airQuality: AirQualityData;
  profile: FamilyProfile;
  onNavigateToTab: (tabId: string) => void;
}

export const SmogRadar: React.FC<SmogRadarProps> = ({ airQuality, profile, onNavigateToTab }) => {
  const isSevere = airQuality.aqi > 250;
  const isAsthmatic = profile.familyMembers.hasAsthmaOrRespiratory;
  const hasKids = profile.familyMembers.schoolKids > 0 || profile.familyMembers.toddlersOrInfants > 0;
  const hasSeniors = profile.familyMembers.seniors > 0;

  // Background and border styles based on AQI
  const getCardBg = () => {
    if (airQuality.aqi <= 50) return 'from-emerald-950/40 to-slate-900/60 border-emerald-500/20';
    if (airQuality.aqi <= 100) return 'from-amber-950/40 to-slate-900/60 border-amber-500/20';
    if (airQuality.aqi <= 150) return 'from-orange-950/40 to-slate-900/60 border-orange-500/20';
    if (airQuality.aqi <= 200) return 'from-red-950/40 to-slate-900/60 border-red-500/20';
    if (airQuality.aqi <= 300) return 'from-purple-950/40 to-slate-900/60 border-purple-500/30';
    return 'from-rose-950/60 via-slate-900/80 to-slate-950 border-rose-500/40';
  };

  const getAqiColor = (aqi: number) => {
    if (aqi <= 50) return 'text-emerald-400';
    if (aqi <= 100) return 'text-amber-400';
    if (aqi <= 150) return 'text-orange-400';
    if (aqi <= 200) return 'text-red-400';
    if (aqi <= 300) return 'text-purple-400';
    return 'text-rose-400';
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Severe Smog & Family Vulnerability Alert */}
      {isSevere && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-950/90 via-red-950/70 to-slate-900 border border-rose-600/50 p-4 sm:p-5 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 shrink-0 mt-0.5">
                <AlertTriangle className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-white text-base sm:text-lg">Severe Winter Smog Episode Active</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-rose-500 text-slate-950">
                    High Vulnerability Advisory
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-rose-200/90 mt-1">
                  Atmospheric inversion lid is down at <strong>{airQuality.boundaryLayerHeight}m</strong>. Toxic PM2.5 is at <strong>{airQuality.pm25} µg/m³</strong> ({Math.round(airQuality.pm25 / 15)}x WHO 24h safety limit).
                  {isAsthmatic && ' Family member with asthma detected — keep emergency inhalers accessible and run indoor purifiers on continuous filtration.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => onNavigateToTab('iaq')}
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-rose-900/40"
              >
                <span>IAQ Defense Hacks</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Radar Grid: Big AQI Gauge + Thermal Inversion Physics card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: AQI Hero Gauge Card (5 cols) */}
        <div className={`lg:col-span-5 rounded-3xl bg-gradient-to-b ${getCardBg()} border p-6 flex flex-col justify-between shadow-xl backdrop-blur-md relative overflow-hidden`}>
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-cyan-400" /> Real-Time Air Quality
            </span>
            <span className="text-[11px] text-slate-400">Updated: {airQuality.lastUpdated}</span>
          </div>

          {/* Large Center AQI Value & Gauge */}
          <div className="my-6 text-center">
            <div className="relative inline-block">
              {/* Circular glow backdrop */}
              <div className="absolute inset-0 rounded-full blur-2xl opacity-20 bg-rose-500" />
              <div className="relative">
                <span className={`text-6xl sm:text-7xl font-extrabold tracking-tight ${getAqiColor(airQuality.aqi)}`}>
                  {airQuality.aqi}
                </span>
                <span className="text-sm sm:text-base font-semibold text-slate-400 ml-1">US AQI</span>
              </div>
            </div>

            <div className="mt-2">
              <span className={`inline-block font-bold text-sm sm:text-base px-3.5 py-1 rounded-full border ${
                airQuality.aqi > 300 
                  ? 'bg-rose-950 text-rose-300 border-rose-600'
                  : airQuality.aqi > 200
                  ? 'bg-purple-950 text-purple-300 border-purple-600'
                  : 'bg-amber-950 text-amber-300 border-amber-600'
              }`}>
                {airQuality.levelLabel}
              </span>
            </div>

            <div className="mt-3 text-xs text-slate-300 max-w-sm mx-auto">
              Dominant particulate: <span className="font-semibold text-white">{airQuality.dominantPollutant} ({airQuality.pm25} µg/m³)</span>.
              Breathing this air for 24h equals smoking ~<strong>{(airQuality.pm25 / 22).toFixed(1)} cigarettes</strong>.
            </div>
          </div>

          {/* Quick family advisory footer */}
          <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-slate-400 text-[10px]">Outdoor Mask</div>
              <div className="font-semibold text-slate-200 mt-0.5">
                {airQuality.aqi > 150 ? 'Certified N95 / FFP2' : 'Surgical / Mask'}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-slate-400 text-[10px]">Outdoor Exercise</div>
              <div className={`font-semibold mt-0.5 ${airQuality.aqi > 150 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {airQuality.aqi > 150 ? 'Prohibited / Move Inside' : 'Permissible with care'}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Thermal Inversion Physics & Meteorological Trap (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Thermal Inversion Explainer Box */}
          <div className="rounded-3xl glass-panel p-6 border border-slate-800 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200 text-sm sm:text-base">Winter Atmospheric Inversion Radar</h4>
                  <p className="text-xs text-slate-400">Why pollution is trapped like a lid over your city</p>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                airQuality.inversionRisk === 'severe'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              }`}>
                {airQuality.inversionRisk} Trap Risk
              </span>
            </div>

            {/* Inversion Mechanism Visualization diagram */}
            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 mb-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Warm Air Inversion Ceiling</div>
                  <div className="text-sm font-bold text-amber-300 flex items-center gap-1.5 justify-center sm:justify-start">
                    <span>Upper Warm Lid (~250m - 500m)</span>
                  </div>
                  <div className="text-[11px] text-slate-400">Prevents vertical dispersion of smoke & soot</div>
                </div>

                <div className="w-full sm:w-36 h-2 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400" />

                <div className="space-y-1 text-center sm:text-right">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Ground Boundary Layer Height</div>
                  <div className="text-sm font-bold text-cyan-300">
                    {airQuality.boundaryLayerHeight} meters
                  </div>
                  <div className="text-[11px] text-slate-400">Normal summer layer: &gt;1,200m</div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-800/80 text-[11px] text-slate-300 flex items-start gap-2">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Scientific Fact</strong>: During clear winter nights, ground soil cools rapidly by thermal radiation. The cold ground cools the bottom air layer faster than the upper air, creating an "inverted" temperature profile. Exhaust, wood smoke, and dust are squashed below {airQuality.boundaryLayerHeight}m directly into your family's lungs until midday sunlight breaks the layer.
                </span>
              </div>
            </div>

            {/* Environmental Sensors Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                  <Droplets className="w-3 h-3 text-cyan-400" /> PM2.5 Fine
                </div>
                <div className="text-base font-bold text-slate-100 mt-1">{airQuality.pm25} <span className="text-[10px] text-slate-400">µg/m³</span></div>
                <div className="text-[10px] text-rose-400 mt-0.5">{Math.round((airQuality.pm25 / 15) * 100)}% of limit</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                  <Flame className="w-3 h-3 text-orange-400" /> Nitrogen NO2
                </div>
                <div className="text-base font-bold text-slate-100 mt-1">{airQuality.no2} <span className="text-[10px] text-slate-400">µg/m³</span></div>
                <div className="text-[10px] text-slate-400 mt-0.5">Vehicular emission</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                  <Thermometer className="w-3 h-3 text-emerald-400" /> Temp & Humidity
                </div>
                <div className="text-base font-bold text-slate-100 mt-1">{airQuality.temperature}°C <span className="text-xs text-slate-400">({airQuality.humidity}%)</span></div>
                <div className="text-[10px] text-slate-400 mt-0.5">Winter fog factor</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                  <Wind className="w-3 h-3 text-indigo-400" /> Wind Velocity
                </div>
                <div className="text-base font-bold text-slate-100 mt-1">{airQuality.windSpeed} <span className="text-[10px] text-slate-400">km/h</span></div>
                <div className="text-[10px] text-amber-400 mt-0.5">{airQuality.windSpeed < 5 ? 'Stagnant Calm' : 'Mild Breeze'}</div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 24-Hour Winter Smog & Thermal Inversion Curve */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div>
            <h4 className="font-bold text-slate-200 text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" /> Hourly Smog & Ventilation Timeline
            </h4>
            <p className="text-xs text-slate-400">
              Notice how the smog drops between 12:30 PM and 3:00 PM when solar heating temporarily breaks the ground inversion layer.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> 15-min Vent Burst Safe
            </span>
            <span className="flex items-center gap-1 text-rose-400">
              <XCircle className="w-3.5 h-3.5" /> Keep Windows Sealed
            </span>
          </div>
        </div>

        {/* Scrollable forecast horizontal cards */}
        <div className="flex items-stretch gap-3 overflow-x-auto pb-3 pt-1">
          {airQuality.hourlyForecast.map((hour, idx) => (
            <div
              key={idx}
              className={`min-w-[170px] sm:min-w-[190px] rounded-2xl p-3.5 border flex flex-col justify-between transition-all ${
                hour.safeForVentilation
                  ? 'bg-emerald-950/30 border-emerald-500/40 shadow-emerald-950/50 shadow-md'
                  : hour.inversionTrapping
                  ? 'bg-slate-900/80 border-rose-900/50 hover:border-rose-700/60'
                  : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-slate-200 text-sm">{hour.time}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    hour.aqi > 300 ? 'bg-rose-900 text-rose-200' : hour.aqi > 200 ? 'bg-purple-900 text-purple-200' : 'bg-amber-900 text-amber-200'
                  }`}>
                    AQI {hour.aqi}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>PM2.5: <strong className="text-slate-200">{hour.pm25} µg</strong></span>
                  <span className="text-[10px]">Lid: {hour.boundaryLayerHeight}m</span>
                </div>

                {/* Safe Ventilation Badge */}
                <div className="mb-2">
                  {hour.safeForVentilation ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" /> Micro-Vent Window
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                      <XCircle className="w-3 h-3 text-rose-400" /> Windows Sealed
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-slate-300 leading-tight">
                  {hour.recommendation}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 flex items-center justify-between">
                <span>Exercise: {hour.safeForOutdoorExercise ? '✅ Permitted' : '❌ Indoors only'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
