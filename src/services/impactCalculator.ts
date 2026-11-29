import { CorsiRosenthalConfig, CorsiRosenthalResult, FamilyProfile, AirQualityData, ImpactLedgerMetrics } from '../types';

/**
 * Berkeley Earth conversion factor:
 * An exposure of 22 µg/m³ of PM2.5 for 24 hours has the equivalent health hazard of smoking 1 cigarette.
 */
export const BERKELEY_EARTH_PM25_PER_CIGARETTE = 22.0;

/**
 * Inhalation rate approximations in cubic meters per hour:
 * - Resting adult: ~0.5 m³/h (8.3 L/min)
 * - Moderate activity (commute/walking): ~1.2 m³/h (20 L/min)
 * - Heavy activity/exercise: ~2.5 m³/h (41.6 L/min)
 * - Child active: ~1.0 m³/h
 */
export function calculateInhaledPM25Micrograms(
  pm25ConcentrationUgM3: number,
  durationHours: number,
  activityType: 'resting' | 'walking' | 'exercising' | 'school_kid' = 'walking',
  maskFiltrationEfficiency: number = 0 // 0 = no mask, 0.95 = tight N95, 0.50 = surgical mask
): number {
  const breathingRates = {
    resting: 0.55,
    walking: 1.2,
    exercising: 2.6,
    school_kid: 1.05
  };

  const volumeInhaledM3 = breathingRates[activityType] * durationHours;
  const effectiveConcentration = pm25ConcentrationUgM3 * (1 - maskFiltrationEfficiency);
  return Math.round(effectiveConcentration * volumeInhaledM3);
}

/**
 * Calculates Corsi-Rosenthal Box CADR, ACH, and financial savings
 */
export function calculateCorsiRosenthal(config: CorsiRosenthalConfig): CorsiRosenthalResult {
  const roomVolumeCuFt = config.roomAreaSqFt * config.ceilingHeightFt;

  // Calibrated to empirical laboratory testing (UC Davis / EPA test chamber data on 20" box fans with filters)
  const baseAirflow = {
    16: { low: 360, medium: 550, high: 720 },
    20: { low: 500, medium: 740, high: 980 }
  }[config.fanDiameterInches][config.fanSpeed];

  // More filters = less static pressure drop = higher airflow throughput through fan
  const airflowRetentionFactor = {
    1: 0.38, // 1 filter taped to back creates high resistance
    2: 0.55, // 2-filter wedge
    4: 0.78, // 4-filter cube
    5: 0.88  // 5-filter comp-cube (shroud + 5 filters)
  }[config.filterCount];

  // MERV 11 (~70% PM2.5 capture single-pass), MERV 13 (~85%), MERV 14 (~90%)
  const filterEfficiency = {
    11: 0.72,
    13: 0.86,
    14: 0.92
  }[config.mervRating];

  const effectiveCfm = baseAirflow * airflowRetentionFactor;
  const cadrCfm = Math.round(effectiveCfm * filterEfficiency);

  // ACH = (CADR * 60) / Room Volume
  const airChangesPerHour = Number(((cadrCfm * 60) / Math.max(roomVolumeCuFt, 100)).toFixed(1));

  // Max recommended room size for 5 ACH (ideal in smog)
  const recommendedRoomMaxSqFt = Math.round((cadrCfm * 60) / (5 * config.ceilingHeightFt));

  // Noise estimate
  const estimatedNoiseDb = {
    low: 44,
    medium: 52,
    high: 61
  }[config.fanSpeed];

  // Cost estimates: Box fan ~$22, MERV-13 filter ~$9-$12 each, shroud/tape ~$6
  const fanCost = config.fanDiameterInches === 20 ? 25 : 20;
  const filterUnitCost = config.mervRating === 14 ? 14 : config.mervRating === 13 ? 10 : 8;
  const estimatedCostUsd = fanCost + (config.filterCount * filterUnitCost) + 6;

  // Commercial HEPA offering equivalent CADR (e.g. 500+ CFM CADR requires 2-3 large commercial units)
  const commercialEquivCostUsd = Math.round(cadrCfm * 0.95);
  const savingsUsd = Math.max(0, commercialEquivCostUsd - estimatedCostUsd);

  // Estimated PM2.5 indoor reduction in room after 45 minutes
  const pm25ReductionPercent = Math.min(94, Math.round(70 + (airChangesPerHour * 3.5)));

  return {
    cadrCfm,
    airChangesPerHour,
    recommendedRoomMaxSqFt,
    estimatedNoiseDb,
    estimatedCostUsd,
    filterLifespanMonths: config.filterCount >= 4 ? 6 : 3,
    commercialEquivCostUsd,
    savingsUsd,
    pm25ReductionPercent
  };
}

/**
 * Calculates user's cumulative Clean Air Ledger metrics based on current air quality,
 * household profile, and active sustainable hacks.
 */
export function calculateImpactLedger(
  airQuality: AirQualityData,
  profile: FamilyProfile,
  activeHacks: {
    usesCorsiRosenthal: boolean;
    usesN95Commute: boolean;
    sealedWindowDrafts: boolean;
    middayMicroVentilation: boolean;
    switchedToCleanHeating: boolean;
    switchedToSharedTransit: boolean;
  }
): ImpactLedgerMetrics {
  const outdoorPM = airQuality.pm25;

  // 1. Estimate Baseline Indoor PM2.5 (unmitigated)
  // Unsealed homes typically have 65% - 85% indoor penetration of outdoor winter smog
  let baselinePenetration = 0.75;
  if (profile.home.sealingQuality === 'poor') baselinePenetration = 0.88;
  if (profile.home.sealingQuality === 'well_sealed') baselinePenetration = 0.55;

  // Add indoor emissions from wood or gas heating if active
  let indoorHeatingPenalty = 0;
  if (profile.lifestyle.heatingSource === 'wood_biomass') indoorHeatingPenalty = 180;
  else if (profile.lifestyle.heatingSource === 'kerosene') indoorHeatingPenalty = 45;
  else if (profile.lifestyle.heatingSource === 'gas_heater') indoorHeatingPenalty = 25;

  const indoorPMAverageBaseline = Math.round((outdoorPM * baselinePenetration) + indoorHeatingPenalty);

  // 2. Estimate Mitigated Indoor PM2.5 with Active Hacks
  let mitigatedPenetration = baselinePenetration;
  if (activeHacks.sealedWindowDrafts) mitigatedPenetration *= 0.65; // sealing reduces draft infiltration by ~35%

  let mitigatedIndoor = (outdoorPM * mitigatedPenetration);

  if (activeHacks.switchedToCleanHeating) {
    // eliminated indoor heating soot completely
  } else {
    mitigatedIndoor += indoorHeatingPenalty;
  }

  if (activeHacks.usesCorsiRosenthal || profile.home.purifiersCount > 0) {
    // Air purifiers active: reduces indoor PM by 75-92%
    mitigatedIndoor = mitigatedIndoor * 0.18;
  }

  const indoorPMAverageMitigated = Math.max(8, Math.round(mitigatedIndoor));

  // 3. Cigarettes equivalent avoided daily for the household
  // Delta in PM2.5 exposure * hours spent inside (assume 18 hrs inside, 6 hrs outside/commute)
  const indoorHours = 18;
  const transitHours = profile.lifestyle.commuteMinutesOneWay * 2 / 60;
  const outdoorHours = Math.max(0, 24 - indoorHours - transitHours);

  // Inhaled PM2.5 baseline (without hacks)
  const commuteExposureFactor = profile.lifestyle.commuteMode === 'two_wheeler' ? 1.3 : 1.0;
  const baselineDayExposure = 
    (indoorPMAverageBaseline * (indoorHours / 24)) +
    (outdoorPM * commuteExposureFactor * (transitHours / 24)) +
    (outdoorPM * (outdoorHours / 24));

  // Inhaled PM2.5 with hacks
  const transitMaskFactor = activeHacks.usesN95Commute ? 0.08 : 0.85;
  const transitModeFactor = activeHacks.switchedToSharedTransit ? 0.4 : commuteExposureFactor;
  const mitigatedDayExposure =
    (indoorPMAverageMitigated * (indoorHours / 24)) +
    (outdoorPM * transitModeFactor * transitMaskFactor * (transitHours / 24)) +
    (outdoorPM * (activeHacks.usesN95Commute ? 0.15 : 1.0) * (outdoorHours / 24));

  const pm25Delta = Math.max(0, baselineDayExposure - mitigatedDayExposure);
  const cigarettesAvoidedDaily = Number((pm25Delta / BERKELEY_EARTH_PM25_PER_CIGARETTE).toFixed(1));

  // 4. Micrograms of fine particulate blocked from lungs daily (total family members)
  const totalFamilyCount = 
    profile.familyMembers.toddlersOrInfants +
    profile.familyMembers.schoolKids +
    profile.familyMembers.adults +
    profile.familyMembers.seniors;

  const avgFamilyBreathingM3PerDay = totalFamilyCount * 14.0; // ~14 m³ of air inhaled per person per day
  const pm25InhaledBlockedMicrograms = Math.round(pm25Delta * avgFamilyBreathingM3PerDay);

  // 5. CO2 & Toxic Emissions Prevented (kg/month)
  let co2PreventedKgMonth = 0;
  if (activeHacks.switchedToCleanHeating) {
    if (profile.lifestyle.heatingSource === 'wood_biomass') co2PreventedKgMonth += 240; // burning logs/dung
    if (profile.lifestyle.heatingSource === 'kerosene') co2PreventedKgMonth += 110;
    if (profile.lifestyle.heatingSource === 'gas_heater') co2PreventedKgMonth += 65;
  }
  if (activeHacks.switchedToSharedTransit) {
    co2PreventedKgMonth += 45; // shared carpool or electric transit vs solo fuel combustion
  }

  // 6. Family Health Risk Drop %
  // Higher benefit if vulnerable members (asthmatics, infants, seniors) exist
  let vulnerabilityWeight = 1.0;
  if (profile.familyMembers.hasAsthmaOrRespiratory) vulnerabilityWeight += 0.35;
  if (profile.familyMembers.seniors > 0) vulnerabilityWeight += 0.25;
  if (profile.familyMembers.toddlersOrInfants > 0) vulnerabilityWeight += 0.25;

  const baselineFractionReduced = (baselineDayExposure - mitigatedDayExposure) / Math.max(1, baselineDayExposure);
  const familyHealthRiskDropPercent = Math.min(88, Math.round(baselineFractionReduced * 100 * (vulnerabilityWeight / 1.4)));

  const countHacks = Object.values(activeHacks).filter(Boolean).length;

  return {
    cigarettesAvoidedDaily,
    pm25InhaledBlockedMicrograms,
    indoorPMAverageBaseline,
    indoorPMAverageMitigated,
    co2PreventedKgMonth,
    familyHealthRiskDropPercent,
    activeHacksCount: countHacks,
    daysStreakCleanAir: Math.max(1, countHacks * 2)
  };
}
