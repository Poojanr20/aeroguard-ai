import React, { useState } from 'react';
import { Wind, ShieldAlert, Users, Settings, Search, MapPin, RefreshCw, Sparkles, ChevronDown } from 'lucide-react';
import { AirQualityData, FamilyProfile } from '../types';
import { PRESET_LOCATIONS, PresetLocation } from '../data/presetScenarios';
import { searchCitiesGeocoding } from '../services/airQualityService';

interface HeaderProps {
  airQuality: AirQualityData;
  profile: FamilyProfile;
  onSelectPreset: (preset: PresetLocation) => void;
  onSelectLocationCoords: (lat: number, lng: number, name: string, country: string) => void;
  onOpenProfileModal: () => void;
  onOpenSettingsModal: () => void;
  onRefreshData: () => void;
  isRefreshing: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  airQuality,
  profile,
  onSelectPreset,
  onSelectLocationCoords,
  onOpenProfileModal,
  onOpenSettingsModal,
  onRefreshData,
  isRefreshing,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{ name: string; country: string; lat: number; lng: number }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    const results = await searchCitiesGeocoding(searchQuery.trim());
    setSearchResults(results);
    setIsSearching(false);
  };

  const selectSearchResult = (item: { name: string; country: string; lat: number; lng: number }) => {
    onSelectLocationCoords(item.lat, item.lng, item.name, item.country);
    setSearchQuery('');
    setSearchResults([]);
    setShowLocationDropdown(false);
  };

  // Color coding for AQI badge
  const getBadgeStyle = (aqi: number) => {
    if (aqi <= 50) return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    if (aqi <= 100) return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    if (aqi <= 150) return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    if (aqi <= 200) return 'bg-red-500/20 text-red-400 border-red-500/30';
    if (aqi <= 300) return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
    return 'bg-rose-950/80 text-rose-300 border-rose-500/50 shadow-rose-950/50 shadow-lg';
  };

  const totalMembers = 
    profile.familyMembers.toddlersOrInfants +
    profile.familyMembers.schoolKids +
    profile.familyMembers.adults +
    profile.familyMembers.seniors;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-slate-950 font-bold">
              <Wind className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-cyan-300 via-teal-200 to-white bg-clip-text text-transparent">
                  AeroGuard AI
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                  <Sparkles className="w-3 h-3" /> Winter Smog Shield
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Family & Community Air Defense Assistant</p>
            </div>
          </div>

          {/* Location Selector & Presets */}
          <div className="relative">
            <button
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 text-xs sm:text-sm hover:border-slate-500 transition-all font-medium"
            >
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="max-w-[130px] sm:max-w-[180px] truncate">{airQuality.city}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            {/* Location Dropdown Modal */}
            {showLocationDropdown && (
              <div className="absolute left-0 mt-2 w-80 sm:w-96 rounded-2xl glass-panel shadow-2xl p-4 z-50 border border-slate-700 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Choose Smog Hotspot or Search</span>
                  <button onClick={() => setShowLocationDropdown(false)} className="text-xs text-slate-400 hover:text-white">✕</button>
                </div>

                {/* City Geocoding Search */}
                <form onSubmit={handleSearchSubmit} className="relative mb-3">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search any global city..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-8 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute left-2.5 top-2" />
                  <button type="submit" className="absolute right-2 top-1.5 text-[10px] bg-cyan-600 hover:bg-cyan-500 text-white px-2 py-0.5 rounded font-medium">
                    {isSearching ? '...' : 'Go'}
                  </button>
                </form>

                {/* Geocoding Results */}
                {searchResults.length > 0 && (
                  <div className="mb-3 max-h-36 overflow-y-auto space-y-1 bg-slate-900/90 rounded-lg p-1.5 border border-slate-800">
                    <div className="text-[10px] text-slate-400 px-2 py-0.5 font-medium">Search Results:</div>
                    {searchResults.map((res, idx) => (
                      <button
                        key={idx}
                        onClick={() => selectSearchResult(res)}
                        className="w-full text-left px-2.5 py-1.5 text-xs text-slate-200 hover:bg-cyan-950/60 hover:text-cyan-300 rounded-md flex items-center justify-between transition-colors"
                      >
                        <span className="truncate">{res.name}, {res.country}</span>
                        <span className="text-[10px] text-slate-500">{res.lat.toFixed(1)}°, {res.lng.toFixed(1)}°</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Presets List */}
                <div className="text-[11px] font-medium text-slate-400 mb-2">Winter Smog Presets:</div>
                <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                  {PRESET_LOCATIONS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => {
                        onSelectPreset(preset);
                        setShowLocationDropdown(false);
                      }}
                      className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between border transition-all ${
                        airQuality.city === preset.data.city
                          ? 'bg-cyan-950/70 border-cyan-500/50 text-cyan-200 font-semibold'
                          : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="text-base">{preset.flag}</span>
                        <div className="truncate">
                          <div className="truncate font-medium">{preset.name}</div>
                          <div className="text-[10px] text-slate-400 truncate">{preset.typicalWinterTrapReason.substring(0, 48)}...</div>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        preset.data.aqi > 300 ? 'bg-rose-900 text-rose-200' : 'bg-amber-900 text-amber-200'
                      }`}>
                        AQI {preset.data.aqi}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Metrics Bar: AQI & Inversion Status */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Live AQI Badge */}
            <div className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${getBadgeStyle(airQuality.aqi)}`}>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <span>AQI {airQuality.aqi}</span>
              <span className="opacity-80">({airQuality.levelLabel})</span>
            </div>

            {/* Inversion Pill */}
            <div className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 ${
              airQuality.inversionRisk === 'severe'
                ? 'bg-rose-950/60 border-rose-600/40 text-rose-300'
                : airQuality.inversionRisk === 'high'
                ? 'bg-amber-950/60 border-amber-600/40 text-amber-300'
                : 'bg-slate-900 border-slate-700 text-slate-300'
            }`}>
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Inversion Lid: {airQuality.boundaryLayerHeight}m ({airQuality.inversionRisk.toUpperCase()})</span>
            </div>
          </div>

          {/* Actions: Family Profile & Settings */}
          <div className="flex items-center gap-2">
            <button
              onClick={onRefreshData}
              disabled={isRefreshing}
              title="Refresh Live Air Quality"
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-slate-700 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
            </button>

            {/* Family Profile Button */}
            <button
              onClick={onOpenProfileModal}
              className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-200 text-xs sm:text-sm font-medium transition-all shadow-sm"
            >
              <Users className="w-4 h-4 text-cyan-400" />
              <span className="hidden md:inline">{profile.name}</span>
              <span className="text-[10px] bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded-full text-slate-300">
                {totalMembers} {totalMembers === 1 ? 'person' : 'fam'}
              </span>
              {profile.familyMembers.hasAsthmaOrRespiratory && (
                <span className="w-2 h-2 rounded-full bg-rose-500" title="Asthma Risk Profile Active" />
              )}
            </button>

            {/* Settings Modal Button */}
            <button
              onClick={onOpenSettingsModal}
              title="AI & App Settings"
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-slate-700 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
