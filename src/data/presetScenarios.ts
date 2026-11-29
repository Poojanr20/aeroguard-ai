import { AirQualityData } from '../types';

export interface PresetLocation {
  id: string;
  name: string;
  country: string;
  flag: string;
  lat: number;
  lng: number;
  climateContext: string;
  typicalWinterTrapReason: string;
  data: AirQualityData;
}

export const PRESET_LOCATIONS: PresetLocation[] = [
  {
    id: 'delhi',
    name: 'Delhi-NCR (Anand Vihar)',
    country: 'India',
    flag: '🇮🇳',
    lat: 28.6469,
    lng: 77.3160,
    climateContext: 'Gangetic Plains severe winter thermal inversion, post-harvest biomass stubble & traffic',
    typicalWinterTrapReason: 'Shallow nocturnal boundary layer (<120m) traps vehicular emissions, construction dust, and biomass heating directly at breathing height.',
    data: {
      city: 'Delhi-NCR',
      country: 'India',
      coordinates: { lat: 28.6469, lng: 77.3160 },
      aqi: 412,
      level: 'hazardous',
      levelLabel: 'Hazardous / Severe Plus',
      dominantPollutant: 'PM2.5',
      pm25: 368.5,
      pm10: 512.0,
      no2: 88.4,
      o3: 24.1,
      co: 3.2,
      temperature: 14.5,
      humidity: 86,
      windSpeed: 3.8,
      boundaryLayerHeight: 110,
      inversionRisk: 'severe',
      lastUpdated: 'Live Winter Radar (Peak Inversion)',
      hourlyForecast: [
        { time: '05:00', fullIso: '05:00', aqi: 440, pm25: 410, boundaryLayerHeight: 90, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Intense cold air inversion. Keep all windows sealed.' },
        { time: '07:00', fullIso: '07:00', aqi: 450, pm25: 425, boundaryLayerHeight: 95, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Peak morning school drop danger. Wear certified N95 masks.' },
        { time: '09:00', fullIso: '09:00', aqi: 430, pm25: 395, boundaryLayerHeight: 130, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Traffic rush hour combined with low dispersion.' },
        { time: '11:00', fullIso: '11:00', aqi: 360, pm25: 310, boundaryLayerHeight: 280, inversionTrapping: false, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Solar heating begins breaking ground inversion.' },
        { time: '13:00', fullIso: '13:00', aqi: 280, pm25: 220, boundaryLayerHeight: 480, inversionTrapping: false, safeForVentilation: true, safeForOutdoorExercise: false, recommendation: 'Optimal 20-min filtered micro-ventilation window for kitchen/CO2 relief.' },
        { time: '15:00', fullIso: '15:00', aqi: 295, pm25: 235, boundaryLayerHeight: 420, inversionTrapping: false, safeForVentilation: true, safeForOutdoorExercise: false, recommendation: 'Boundary layer still expanded. Close windows before 4:30 PM.' },
        { time: '17:00', fullIso: '17:00', aqi: 375, pm25: 320, boundaryLayerHeight: 210, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Sunset inversion resets; smoke from evening stoves begins trapping.' },
        { time: '19:00', fullIso: '19:00', aqi: 420, pm25: 380, boundaryLayerHeight: 140, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Rapid ground cooling. Turn on DIY/HEPA purifiers.' },
        { time: '21:00', fullIso: '21:00', aqi: 435, pm25: 398, boundaryLayerHeight: 105, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Severe night trapping. Seal bedroom gaps and turn on purifier.' },
        { time: '23:00', fullIso: '23:00', aqi: 442, pm25: 412, boundaryLayerHeight: 90, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Maximum stagnation. Avoid open flames or indoor incense.' }
      ]
    }
  },
  {
    id: 'lahore',
    name: 'Lahore (Gulberg / Mall Rd)',
    country: 'Pakistan',
    flag: '🇵🇰',
    lat: 31.5204,
    lng: 74.3587,
    climateContext: 'Indus Basin winter low wind stagnant anticyclone with dense toxic particulate fog',
    typicalWinterTrapReason: 'Persistent fog condensation around sulfate and carbon aerosols creates chemical smog trapped below 150m.',
    data: {
      city: 'Lahore',
      country: 'Pakistan',
      coordinates: { lat: 31.5204, lng: 74.3587 },
      aqi: 438,
      level: 'hazardous',
      levelLabel: 'Hazardous',
      dominantPollutant: 'PM2.5',
      pm25: 395.0,
      pm10: 540.2,
      no2: 92.0,
      o3: 18.0,
      co: 3.8,
      temperature: 13.0,
      humidity: 91,
      windSpeed: 2.9,
      boundaryLayerHeight: 95,
      inversionRisk: 'severe',
      lastUpdated: 'Live Winter Radar (Dense Smog Fog)',
      hourlyForecast: [
        { time: '06:00', fullIso: '06:00', aqi: 460, pm25: 430, boundaryLayerHeight: 80, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Toxic particulate fog. Zero outdoor activity.' },
        { time: '09:00', fullIso: '09:00', aqi: 445, pm25: 410, boundaryLayerHeight: 110, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'School commute hazard. Ensure children wear tight N95/FFP2 masks.' },
        { time: '13:00', fullIso: '13:00', aqi: 310, pm25: 250, boundaryLayerHeight: 410, inversionTrapping: false, safeForVentilation: true, safeForOutdoorExercise: false, recommendation: 'Sun burns off fog layer briefly. Filtered air exchange only.' },
        { time: '17:00', fullIso: '17:00', aqi: 390, pm25: 340, boundaryLayerHeight: 180, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Immediate return of ground inversion. Seal door drafts.' },
        { time: '21:00', fullIso: '21:00', aqi: 450, pm25: 420, boundaryLayerHeight: 85, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Corsi-Rosenthal or HEPA air purifiers run continuously on high.' }
      ]
    }
  },
  {
    id: 'saltlake',
    name: 'Salt Lake City (Wasatch Basin)',
    country: 'United States',
    flag: '🇺🇸',
    lat: 40.7608,
    lng: -111.8910,
    climateContext: 'Mountain basin Cold Air Pool (CAP) winter meteorological inversion',
    typicalWinterTrapReason: 'High atmospheric pressure traps cold stagnant air in the Wasatch Valley floor under a warm lid, accumulating vehicle exhaust and home heating PM2.5 for days.',
    data: {
      city: 'Salt Lake City',
      country: 'USA',
      coordinates: { lat: 40.7608, lng: -111.8910 },
      aqi: 178,
      level: 'unhealthy',
      levelLabel: 'Unhealthy for All',
      dominantPollutant: 'PM2.5',
      pm25: 108.4,
      pm10: 135.0,
      no2: 45.2,
      o3: 15.0,
      co: 1.1,
      temperature: -2.0,
      humidity: 78,
      windSpeed: 4.2,
      boundaryLayerHeight: 180,
      inversionRisk: 'high',
      lastUpdated: 'Live Winter Radar (Persistent Valley Inversion)',
      hourlyForecast: [
        { time: '06:00', fullIso: '06:00', aqi: 185, pm25: 118, boundaryLayerHeight: 140, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Cold air pooled on valley floor. Shift morning jog to indoor trainer.' },
        { time: '10:00', fullIso: '10:00', aqi: 180, pm25: 110, boundaryLayerHeight: 170, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Take Trax public light rail instead of cold engine car start.' },
        { time: '14:00', fullIso: '14:00', aqi: 155, pm25: 75, boundaryLayerHeight: 310, inversionTrapping: false, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Partial valley mixing, but still above healthy baseline.' },
        { time: '18:00', fullIso: '18:00', aqi: 182, pm25: 112, boundaryLayerHeight: 160, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Mandatory wood-burning ban in effect across Salt Lake & Utah counties.' },
        { time: '22:00', fullIso: '22:00', aqi: 190, pm25: 125, boundaryLayerHeight: 130, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Run furnace fan with MERV-13 filter continuously.' }
      ]
    }
  },
  {
    id: 'krakow',
    name: 'Krakow (Lesser Poland Vistula Valley)',
    country: 'Poland',
    flag: '🇵🇱',
    lat: 50.0647,
    lng: 19.9450,
    climateContext: 'Vistula river valley basin with residential solid-fuel (coal/wood) winter heating smoke',
    typicalWinterTrapReason: 'Basin topography shields the city from wind, trapping coal furnace soot and vehicle exhaust during calm sub-zero winter spells.',
    data: {
      city: 'Krakow',
      country: 'Poland',
      coordinates: { lat: 50.0647, lng: 19.9450 },
      aqi: 194,
      level: 'unhealthy',
      levelLabel: 'Unhealthy',
      dominantPollutant: 'PM2.5',
      pm25: 138.0,
      pm10: 172.0,
      no2: 54.0,
      o3: 12.0,
      co: 1.5,
      temperature: 0.5,
      humidity: 89,
      windSpeed: 3.1,
      boundaryLayerHeight: 160,
      inversionRisk: 'high',
      lastUpdated: 'Live Winter Radar (Basin Smoke Trap)',
      hourlyForecast: [
        { time: '07:00', fullIso: '07:00', aqi: 205, pm25: 155, boundaryLayerHeight: 120, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Heavy coal furnace startup emissions from surrounding municipalities.' },
        { time: '12:00', fullIso: '12:00', aqi: 170, pm25: 95, boundaryLayerHeight: 290, inversionTrapping: false, safeForVentilation: true, safeForOutdoorExercise: false, recommendation: 'Brief midday breeze allows short 10-min window aeration.' },
        { time: '18:00', fullIso: '18:00', aqi: 215, pm25: 168, boundaryLayerHeight: 130, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Evening heating spike. Close all ventilation trickle vents.' },
        { time: '22:00', fullIso: '22:00', aqi: 220, pm25: 175, boundaryLayerHeight: 110, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Maintain indoor air purifier on medium/high in children’s bedrooms.' }
      ]
    }
  },
  {
    id: 'beijing',
    name: 'Beijing (North China Plain)',
    country: 'China',
    flag: '🇨🇳',
    lat: 39.9042,
    lng: 116.4074,
    climateContext: 'Yanshan mountain horseshoe trap with regional industrial and winter heating plumes',
    typicalWinterTrapReason: 'Southerly winds push regional pollution against the northern mountain wall during low-wind anticyclonic stagnation.',
    data: {
      city: 'Beijing',
      country: 'China',
      coordinates: { lat: 39.9042, lng: 116.4074 },
      aqi: 225,
      level: 'veryunhealthy',
      levelLabel: 'Very Unhealthy',
      dominantPollutant: 'PM2.5',
      pm25: 175.2,
      pm10: 240.0,
      no2: 68.0,
      o3: 20.0,
      co: 2.1,
      temperature: 2.0,
      humidity: 65,
      windSpeed: 4.0,
      boundaryLayerHeight: 150,
      inversionRisk: 'high',
      lastUpdated: 'Live Winter Radar (Orange Alert Simulation)',
      hourlyForecast: [
        { time: '08:00', fullIso: '08:00', aqi: 240, pm25: 190, boundaryLayerHeight: 130, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Orange warning level. Kindergarten and primary outdoor activities suspended.' },
        { time: '13:00', fullIso: '13:00', aqi: 195, pm25: 140, boundaryLayerHeight: 350, inversionTrapping: false, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Moderate dispersion, but still harmful for vulnerable groups.' },
        { time: '19:00', fullIso: '19:00', aqi: 235, pm25: 185, boundaryLayerHeight: 140, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'High particulate load. Switch central air to recirculate + HEPA.' }
      ]
    }
  },
  {
    id: 'bakersfield',
    name: 'Bakersfield (San Joaquin Valley)',
    country: 'United States',
    flag: '🇺🇸',
    lat: 35.3733,
    lng: -119.0187,
    climateContext: 'Surrounded by mountains on three sides with notorious winter Tule fog traps',
    typicalWinterTrapReason: 'Sub-inversion stagnation under heavy agricultural and highway freight transport corridor.',
    data: {
      city: 'Bakersfield (Central Valley)',
      country: 'USA',
      coordinates: { lat: 35.3733, lng: -119.0187 },
      aqi: 165,
      level: 'unhealthy',
      levelLabel: 'Unhealthy',
      dominantPollutant: 'PM2.5',
      pm25: 82.5,
      pm10: 120.0,
      no2: 38.0,
      o3: 28.0,
      co: 0.9,
      temperature: 9.0,
      humidity: 88,
      windSpeed: 3.5,
      boundaryLayerHeight: 175,
      inversionRisk: 'high',
      lastUpdated: 'Live Winter Radar (Tule Fog Smog)',
      hourlyForecast: [
        { time: '07:00', fullIso: '07:00', aqi: 172, pm25: 92, boundaryLayerHeight: 140, inversionTrapping: true, safeForVentilation: false, safeForOutdoorExercise: false, recommendation: 'Dense fog traps ammonium nitrate aerosols along Freeway 99.' },
        { time: '14:00', fullIso: '14:00', aqi: 140, pm25: 55, boundaryLayerHeight: 330, inversionTrapping: false, safeForVentilation: false, safeForOutdoorExercise: true, recommendation: 'Fog clears. Safer window for brisk family walk.' }
      ]
    }
  }
];
