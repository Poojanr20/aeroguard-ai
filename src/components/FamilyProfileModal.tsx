import React, { useState } from 'react';
import { X, Users, Home, Flame, Car, HeartPulse, Check, ShieldAlert } from 'lucide-react';
import { FamilyProfile } from '../types';

interface FamilyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: FamilyProfile;
  onSaveProfile: (updated: FamilyProfile) => void;
}

export const FamilyProfileModal: React.FC<FamilyProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<FamilyProfile>({ ...profile });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl rounded-3xl glass-panel border border-slate-700 shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-cyan-950 border border-cyan-800 text-cyan-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-lg">Family & Lifestyle Profile</h3>
              <p className="text-xs text-slate-400">Tailors daily routines, purifier CADR calculations, and vulnerability alerts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 pt-5">
          
          {/* Family Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Household / Profile Nickname
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Members Counter */}
          <div>
            <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Family Members Count
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs text-slate-400">Infants / Toddlers</div>
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={formData.familyMembers.toddlersOrInfants}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, toddlersOrInfants: Math.max(0, parseInt(e.target.value) || 0) }
                  })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-sm text-white mt-1"
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs text-slate-400">School Kids</div>
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={formData.familyMembers.schoolKids}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, schoolKids: Math.max(0, parseInt(e.target.value) || 0) }
                  })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-sm text-white mt-1"
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs text-slate-400">Adults</div>
                <input
                  type="number"
                  min="1"
                  max="15"
                  value={formData.familyMembers.adults}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, adults: Math.max(1, parseInt(e.target.value) || 1) }
                  })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-sm text-white mt-1"
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs text-slate-400">Seniors (60+)</div>
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={formData.familyMembers.seniors}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, seniors: Math.max(0, parseInt(e.target.value) || 0) }
                  })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-sm text-white mt-1"
                />
              </div>
            </div>
          </div>

          {/* Health Vulnerabilities */}
          <div>
            <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <HeartPulse className="w-4 h-4 text-rose-400" /> Health Conditions & Vulnerabilities
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                <input
                  type="checkbox"
                  checked={formData.familyMembers.hasAsthmaOrRespiratory}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, hasAsthmaOrRespiratory: e.target.checked }
                  })}
                  className="w-4 h-4 text-cyan-500 rounded bg-slate-950 border-slate-700"
                />
                <span className="text-xs text-slate-200">Asthma / Chronic Bronchitis</span>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                <input
                  type="checkbox"
                  checked={formData.familyMembers.hasCardiovascularIssue}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, hasCardiovascularIssue: e.target.checked }
                  })}
                  className="w-4 h-4 text-cyan-500 rounded bg-slate-950 border-slate-700"
                />
                <span className="text-xs text-slate-200">Cardiovascular Condition</span>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                <input
                  type="checkbox"
                  checked={formData.familyMembers.isPregnant}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, isPregnant: e.target.checked }
                  })}
                  className="w-4 h-4 text-cyan-500 rounded bg-slate-950 border-slate-700"
                />
                <span className="text-xs text-slate-200">Pregnant Member in Household</span>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                <input
                  type="checkbox"
                  checked={formData.familyMembers.hasPets}
                  onChange={(e) => setFormData({
                    ...formData,
                    familyMembers: { ...formData.familyMembers, hasPets: e.target.checked }
                  })}
                  className="w-4 h-4 text-cyan-500 rounded bg-slate-950 border-slate-700"
                />
                <span className="text-xs text-slate-200">Household Pets (Dogs/Cats)</span>
              </label>
            </div>
          </div>

          {/* Home & Sealing Details */}
          <div>
            <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Home className="w-4 h-4 text-cyan-400" /> Home Structure & Airflow
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Dwelling Type</label>
                <select
                  value={formData.home.type}
                  onChange={(e) => setFormData({
                    ...formData,
                    home: { ...formData.home, type: e.target.value as FamilyProfile['home']['type'] }
                  })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="apartment_high">High-Rise Apartment (Floor 5+)</option>
                  <option value="apartment_low">Low-Rise Apartment (Floor 1-4)</option>
                  <option value="independent_house">Ground-Floor / Independent House</option>
                  <option value="rural_periphery">Periphery / Open Suburb</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Window Sealing Quality</label>
                <select
                  value={formData.home.sealingQuality}
                  onChange={(e) => setFormData({
                    ...formData,
                    home: { ...formData.home, sealingQuality: e.target.value as FamilyProfile['home']['sealingQuality'] }
                  })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="poor">Drafty / Gaps in Windows</option>
                  <option value="average">Average Fit</option>
                  <option value="well_sealed">Double Glazed / Well Sealed</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Floor Area (approx sq ft)</label>
                <input
                  type="number"
                  step="50"
                  value={formData.home.areaSqFt}
                  onChange={(e) => setFormData({
                    ...formData,
                    home: { ...formData.home, areaSqFt: Number(e.target.value) || 500 }
                  })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Heating & Commute */}
          <div>
            <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Car className="w-4 h-4 text-amber-400" /> Heating & Daily Commute Mode
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Winter Heating Method</label>
                <select
                  value={formData.lifestyle.heatingSource}
                  onChange={(e) => setFormData({
                    ...formData,
                    lifestyle: { ...formData.lifestyle, heatingSource: e.target.value as FamilyProfile['lifestyle']['heatingSource'] }
                  })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="electric_radiator">Electric Oil-Filled Radiator (Clean)</option>
                  <option value="heat_pump">Inverter Split AC / Heat Pump (Clean)</option>
                  <option value="gas_heater">Unvented LPG / Gas Blower</option>
                  <option value="kerosene">Kerosene / Paraffin Stove</option>
                  <option value="wood_biomass">Open Wood Fire / Cow Dung</option>
                  <option value="none">No Heating Used</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Primary Commute Mode</label>
                <select
                  value={formData.lifestyle.commuteMode}
                  onChange={(e) => setFormData({
                    ...formData,
                    lifestyle: { ...formData.lifestyle, commuteMode: e.target.value as FamilyProfile['lifestyle']['commuteMode'] }
                  })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="two_wheeler">Motorcycle / Scooter (High Exposure)</option>
                  <option value="public_transit">Metro / Electric AC Bus</option>
                  <option value="car_solo">Solo Car</option>
                  <option value="carpool">Neighborhood Carpool / Shared Ride</option>
                  <option value="walk_cycle">Walking / Bicycle</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-cyan-950/40"
            >
              <Check className="w-4 h-4" />
              <span>Save & Update All Plans</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
