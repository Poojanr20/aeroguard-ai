export type AQILevel = 'good' | 'moderate' | 'sensitive' | 'unhealthy' | 'veryunhealthy' | 'hazardous';

export interface AirQualityData {
  city: string;
  country: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  aqi: number; // US AQI standard (0-500)
  level: AQILevel;
  levelLabel: string;
  dominantPollutant: string;
  pm25: number; // in µg/m³
  pm10: number; // in µg/m³
  no2: number;  // in µg/m³
  o3: number;   // in µg/m³
  co: number;   // in mg/m³
  temperature: number; // in °C
  humidity: number;    // in %
  windSpeed: number;   // in km/h
  boundaryLayerHeight: number; // in meters (inversion indicator: < 200m = severe inversion trap)
  inversionRisk: 'low' | 'moderate' | 'high' | 'severe';
  lastUpdated: string;
  hourlyForecast: HourlyAQI[];
}

export interface HourlyAQI {
  time: string; // e.g. "06:00", "07:00"
  fullIso: string;
  aqi: number;
  pm25: number;
  boundaryLayerHeight: number;
  inversionTrapping: boolean;
  safeForVentilation: boolean;
  safeForOutdoorExercise: boolean;
  recommendation: string;
}

export interface FamilyProfile {
  name: string;
  familyMembers: {
    toddlersOrInfants: number;
    schoolKids: number;
    adults: number;
    seniors: number;
    hasAsthmaOrRespiratory: boolean;
    hasCardiovascularIssue: boolean;
    isPregnant: boolean;
    hasPets: boolean;
  };
  home: {
    type: 'apartment_high' | 'apartment_low' | 'independent_house' | 'rural_periphery';
    areaSqFt: number;
    sealingQuality: 'poor' | 'average' | 'well_sealed';
    hasMechanicalVentilation: boolean;
    purifiersCount: number;
  };
  lifestyle: {
    commuteMode: 'two_wheeler' | 'public_transit' | 'car_solo' | 'carpool' | 'walk_cycle';
    commuteMinutesOneWay: number;
    heatingSource: 'wood_biomass' | 'kerosene' | 'gas_heater' | 'electric_radiator' | 'heat_pump' | 'none';
    cookingFuel: 'lpg' | 'induction' | 'wood_chulha' | 'piped_gas';
    budgetTier: 'budget_diy' | 'moderate' | 'advanced';
  };
}

export interface DailyRoutineSlot {
  id: string;
  timeWindow: string; // "06:00 - 08:00"
  activity: string; // "Morning Commute / School Drop"
  typicalSmogState: string; // "Severe Inversion Peak"
  smogRiskLevel: 'low' | 'moderate' | 'high' | 'critical';
  recommendedAction: string;
  lowEmissionAlternative: string;
  gearRequired: string[];
  indoorVsOutdoor: 'stay_inside' | 'safe_outside' | 'rapid_transit_only';
  ventilationSafe: boolean;
}

export interface CorsiRosenthalConfig {
  fanDiameterInches: 16 | 20;
  fanSpeed: 'low' | 'medium' | 'high';
  filterCount: 1 | 2 | 4 | 5; // 1-filter box, 2-filter wedge, 4-filter cube, 5-filter comp-cube
  mervRating: 11 | 13 | 14;
  roomAreaSqFt: number;
  ceilingHeightFt: number;
}

export interface CorsiRosenthalResult {
  cadrCfm: number; // Clean Air Delivery Rate in Cubic Feet per Minute
  airChangesPerHour: number; // ACH
  recommendedRoomMaxSqFt: number;
  estimatedNoiseDb: number;
  estimatedCostUsd: number;
  filterLifespanMonths: number;
  commercialEquivCostUsd: number;
  savingsUsd: number;
  pm25ReductionPercent: number;
}

export interface HeatingOption {
  id: string;
  name: string;
  fuelType: string;
  emissionsLevel: 'zero_direct' | 'low' | 'medium' | 'extreme';
  pm25IndoorContribution: number; // µg/m³ added indoors
  coRisk: 'none' | 'low' | 'moderate' | 'high_fatal';
  relativeCostPerMonth: number; // USD / local equivalent scale
  recommendedCleanAlternative: string;
  sustainableSwitchNotes: string;
  isGreen: boolean;
}

export interface TransitOption {
  id: string;
  name: string;
  inhalationExposureFactor: number; // multiplier of outdoor AQI (e.g. 1.2x for two wheeler in traffic, 0.2x for metro)
  emissionsPerKmGramsCO2: number;
  suitabilityForWinterSmog: 'hazardous' | 'caution' | 'recommended' | 'best';
  smogTips: string;
}

export interface ImpactLedgerMetrics {
  cigarettesAvoidedDaily: number;
  pm25InhaledBlockedMicrograms: number;
  indoorPMAverageBaseline: number;
  indoorPMAverageMitigated: number;
  co2PreventedKgMonth: number;
  familyHealthRiskDropPercent: number;
  activeHacksCount: number;
  daysStreakCleanAir: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  suggestions?: string[];
  metricsHighlighted?: {
    label: string;
    value: string;
    color?: string;
  }[];
}
