import React, { useState, useEffect } from 'react';
import { 
  Gauge, 
  Calendar, 
  Hammer, 
  Leaf, 
  Award, 
  Bot, 
  Users 
} from 'lucide-react';
import { AirQualityData, FamilyProfile } from './types';
import { PRESET_LOCATIONS, PresetLocation } from './data/presetScenarios';
import { fetchLiveAirQuality } from './services/airQualityService';
import { Header } from './components/Header';
import { SmogRadar } from './components/SmogRadar';
import { RoutinePlanner } from './components/RoutinePlanner';
import { IAQHackLab } from './components/IAQHackLab';
import { SustainableAlternatives } from './components/SustainableAlternatives';
import { ImpactLedger } from './components/ImpactLedger';
import { AeroSageAssistant } from './components/AeroSageAssistant';
import { CommunityHub } from './components/CommunityHub';
import { FamilyProfileModal } from './components/FamilyProfileModal';
import { SettingsModal } from './components/SettingsModal';

export const App: React.FC = () => {
  // Initial default: Delhi-NCR (one of the world's most severe winter smog zones)
  const defaultPreset = PRESET_LOCATIONS[0];

  const [airQuality, setAirQuality] = useState<AirQualityData>(defaultPreset.data);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<
    'radar' | 'routine' | 'iaq' | 'alternatives' | 'ledger' | 'assistant' | 'community'
  >('radar');

  // Family profile state
  const [profile, setProfile] = useState<FamilyProfile>({
    name: 'Sharma Family',
    familyMembers: {
      toddlersOrInfants: 0,
      schoolKids: 1,
      adults: 2,
      seniors: 1,
      hasAsthmaOrRespiratory: true,
      hasCardiovascularIssue: false,
      isPregnant: false,
      hasPets: false,
    },
    home: {
      type: 'apartment_high',
      areaSqFt: 950,
      sealingQuality: 'average',
      hasMechanicalVentilation: false,
      purifiersCount: 1,
    },
    lifestyle: {
      commuteMode: 'two_wheeler',
      commuteMinutesOneWay: 35,
      heatingSource: 'gas_heater',
      cookingFuel: 'lpg',
      budgetTier: 'budget_diy',
    },
  });

  // Active family safeguards & sustainable hacks
  const [activeHacks, setActiveHacks] = useState({
    usesCorsiRosenthal: true,
    usesN95Commute: true,
    sealedWindowDrafts: true,
    middayMicroVentilation: true,
    switchedToCleanHeating: false,
    switchedToSharedTransit: false,
  });

  // Modals state
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // Load saved profile if present
  useEffect(() => {
    try {
      const saved = localStorage.getItem('aeroguard_family_profile');
      if (saved) {
        setProfile(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Could not parse profile from storage:', e);
    }
  }, []);

  const handleSaveProfile = (updated: FamilyProfile) => {
    setProfile(updated);
    try {
      localStorage.setItem('aeroguard_family_profile', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save profile to storage:', e);
    }
  };

  const handleToggleHack = (key: keyof typeof activeHacks) => {
    setActiveHacks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Switch to preset location
  const handleSelectPreset = async (preset: PresetLocation) => {
    setAirQuality(preset.data);
    // Also trigger live query in background to get current real-world observations
    handleRefreshLive(preset.lat, preset.lng, preset.name, preset.country);
  };

  // Switch to custom searched coords
  const handleSelectLocationCoords = async (lat: number, lng: number, name: string, country: string) => {
    setIsRefreshing(true);
    const liveData = await fetchLiveAirQuality(lat, lng, name, country);
    setAirQuality(liveData);
    setIsRefreshing(false);
  };

  // Refresh current location
  const handleRefreshLive = async (lat = airQuality.coordinates.lat, lng = airQuality.coordinates.lng, name = airQuality.city, country = airQuality.country) => {
    setIsRefreshing(true);
    const liveData = await fetchLiveAirQuality(lat, lng, name, country);
    setAirQuality(liveData);
    setIsRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-cyan-500 selection:text-white">
      
      {/* Top Header */}
      <Header
        airQuality={airQuality}
        profile={profile}
        onSelectPreset={handleSelectPreset}
        onSelectLocationCoords={handleSelectLocationCoords}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onRefreshData={() => handleRefreshLive()}
        isRefreshing={isRefreshing}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800/80 scrollbar-none">
          {[
            { id: 'radar', label: 'Smog Radar', icon: Gauge, badge: `AQI ${airQuality.aqi}` },
            { id: 'routine', label: 'Daily Routine', icon: Calendar },
            { id: 'iaq', label: 'IAQ Hack Lab', icon: Hammer, badge: 'DIY C-R Box' },
            { id: 'alternatives', label: 'Sustainable Switch', icon: Leaf },
            { id: 'ledger', label: 'Impact Ledger', icon: Award, badge: 'Cigarettes Blocked' },
            { id: 'assistant', label: 'AeroSage Copilot', icon: Bot, isGenAI: true },
            { id: 'community', label: 'Community Hub', icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold shrink-0 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-600/30 to-teal-500/20 text-cyan-300 border border-cyan-500/50 shadow-lg shadow-cyan-950/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    tab.id === 'radar' && airQuality.aqi > 300 
                      ? 'bg-rose-950 text-rose-300 border border-rose-800' 
                      : 'bg-slate-800 text-slate-300'
                  }`}>
                    {tab.badge}
                  </span>
                )}
                {tab.isGenAI && (
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Views */}
        {activeTab === 'radar' && (
          <SmogRadar
            airQuality={airQuality}
            profile={profile}
            onNavigateToTab={(tabId) => setActiveTab(tabId as typeof activeTab)}
          />
        )}

        {activeTab === 'routine' && (
          <RoutinePlanner
            airQuality={airQuality}
            profile={profile}
            activeHacks={activeHacks}
            onToggleHack={handleToggleHack}
            onNavigateToTab={(tabId) => setActiveTab(tabId as typeof activeTab)}
          />
        )}

        {activeTab === 'iaq' && (
          <IAQHackLab />
        )}

        {activeTab === 'alternatives' && (
          <SustainableAlternatives
            profile={profile}
            activeHacks={activeHacks}
            onToggleHack={handleToggleHack}
            onNavigateToTab={(tabId) => setActiveTab(tabId as typeof activeTab)}
          />
        )}

        {activeTab === 'ledger' && (
          <ImpactLedger
            airQuality={airQuality}
            profile={profile}
            activeHacks={activeHacks}
            onToggleHack={handleToggleHack}
          />
        )}

        {activeTab === 'assistant' && (
          <AeroSageAssistant
            airQuality={airQuality}
            profile={profile}
            onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
            onNavigateToTab={(tabId) => setActiveTab(tabId as typeof activeTab)}
          />
        )}

        {activeTab === 'community' && (
          <CommunityHub />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-300">AeroGuard AI</span>
            <span>— Winter Smog & Community Air Defense</span>
          </div>
          <div className="text-[11px] text-slate-500">
            Aerosol science based on WHO, EPA, Dr. Richard Corsi & Jim Rosenthal filtration research. Open-Meteo Air Quality integration.
          </div>
        </div>
      </footer>

      {/* Modals */}
      <FamilyProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        onApiKeyUpdated={() => {
          // Re-render trigger
        }}
      />

    </div>
  );
};
