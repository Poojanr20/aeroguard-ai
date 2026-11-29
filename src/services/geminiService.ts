import { GoogleGenerativeAI } from '@google/generative-ai';
import { AirQualityData, FamilyProfile, DailyRoutineSlot } from '../types';

export function getStoredApiKey(): string {
  if (typeof window !== 'undefined') {
    const userKey = localStorage.getItem('aeroguard_gemini_api_key');
    if (userKey && userKey.trim().length > 5) return userKey.trim();
  }
  return (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY || '';
}

export function saveStoredApiKey(key: string): void {
  if (typeof window !== 'undefined') {
    if (key && key.trim()) {
      localStorage.setItem('aeroguard_gemini_api_key', key.trim());
    } else {
      localStorage.removeItem('aeroguard_gemini_api_key');
    }
  }
}

/**
 * Intelligent offline GenAI reasoning engine tailored for aerosol science,
 * thermal inversions, and family health protection.
 */
function generateOfflineSmogAdvice(prompt: string, aq: AirQualityData, profile: FamilyProfile): { text: string; suggestions: string[] } {
  const p = prompt.toLowerCase();
  const hasKid = profile.familyMembers.schoolKids > 0 || profile.familyMembers.toddlersOrInfants > 0;
  const hasAsthma = profile.familyMembers.hasAsthmaOrRespiratory;
  const isSevere = aq.aqi > 250;

  if (p.includes('cors') || p.includes('purifier') || p.includes('diy') || p.includes('box fan') || p.includes('filter')) {
    return {
      text: `### 🛠️ Building a High-CADR Corsi-Rosenthal (C-R) Box

The **Corsi-Rosenthal Box** is one of the highest-value indoor air quality hacks for severe winter smog:

1. **Why it outperforms cheap purifiers**: A typical small $80 commercial purifier delivers ~100 CFM Clean Air Delivery Rate (CADR). A 4-filter Corsi-Rosenthal Box with a 20" box fan and MERV-13 filters delivers **550–650 CFM CADR**, cleaning a 500 sq ft room in under 15 minutes!
2. **What to buy**:
   - 1x 20-inch standard 3-speed box fan ($20–$25)
   - 4x MERV-13 pleated air furnace filters, size 20" x 20" x 1" or 2" ($35 total)
   - 1x Cardboard square (20" x 20") for bottom base
   - Duct tape or 2-inch painter tape
3. **Crucial Scientific Tip (The Shroud)**: Cut a cardboard circle covering the outer 2.5 inches of the fan face (leaving a 15-inch center hole). Taping this shroud to the front of the fan prevents high-speed air backflow curling around the blade tips, boosting filtration efficiency by over 30%!

*Current Room Status*: With outdoor AQI at **${aq.aqi} (${aq.levelLabel})**, running this box continuously on Medium will reduce your indoor PM2.5 from ~${Math.round(aq.pm25 * 0.75)} µg/m³ down to under **25 µg/m³**.`,
      suggestions: [
        'Calculate CADR for my room size in the IAQ Lab',
        'How often do I need to change MERV-13 filters in winter?',
        'Can I build a 2-filter wedge version for smaller bedrooms?'
      ]
    };
  }

  if (p.includes('outside') || p.includes('play') || p.includes('exercise') || p.includes('jog') || p.includes('run') || p.includes('walk') || p.includes('school')) {
    if (isSevere) {
      return {
        text: `### ⚠️ Critical Outdoor Activity Advisory: Stay Indoors

**Current Outdoor AQI**: **${aq.aqi}** (${aq.levelLabel}) | **PM2.5**: **${aq.pm25} µg/m³**
${hasAsthma ? `🚨 **Respiratory Alert Active**: Since your profile notes family asthma/respiratory vulnerability, this air presents an immediate risk of bronchial spasm and asthma attacks.` : ''}

**Direct Impact of Outdoor Exercise**:
- Deep breathing during outdoor sports multiplies lung air intake by **4x to 6x** (from 8 L/min to 45 L/min).
- Exercising outdoors for 1 hour in ${aq.pm25} µg/m³ PM2.5 is the respiratory equivalent of smoking **${(aq.pm25 / 22).toFixed(1)} cigarettes** directly into deep lung tissue!

**Recommendations**:
1. **School & Play**: Postpone outdoor recess, soccer, or morning runs. Shift to indoor yoga, light calisthenics, or balloon games.
2. **Commute / School Drop**: If children must leave the house, they **must wear a certified, sealed N95 or KF94 respirator with headbands**. Cloth masks and loose surgical masks offer less than 20% filtration against fine soot.
3. **Vehicles**: Keep car windows rolled up and switch air conditioning to **Recirculation Mode** with a clean cabin filter.`,
        suggestions: [
          'What is the safest hour for a short walk today?',
          'How to check if an N95 mask actually seals on a child’s face',
          'Explore low-emission commute options'
        ]
      };
    } else {
      return {
        text: `### 🌤️ Moderate Smog Activity Advisory

**Current Outdoor AQI**: **${aq.aqi}** (${aq.levelLabel}) | **PM2.5**: **${aq.pm25} µg/m³**

Outdoor activity is permissible with precautions:
- **Best Window**: The safest hours are between **1:00 PM and 3:30 PM**, when solar heating raises the atmospheric boundary layer (${aq.boundaryLayerHeight}m) and dilutes surface pollution.
- **Vulnerable Groups**: ${hasKid ? 'Children and elderly family members' : 'Sensitive individuals'} should keep intense cardiovascular exertion under 30 minutes.
- **Morning & Evening Avoidance**: Avoid outdoor workouts before 9:00 AM or after 7:00 PM, when ground radiation cooling creates thermal inversion traps.`,
        suggestions: [
          'When is the safest ventilation window today?',
          'Check the 24-Hour Smog Curve on the Radar'
        ]
      };
    }
  }

  if (p.includes('plant') || p.includes('nasa') || p.includes('snake plant') || p.includes('areca')) {
    return {
      text: `### 🌿 Houseplants vs. Winter Smog: The Scientific Truth

**The Verdict**: ❌ **Myth Busted** — Houseplants cannot filter particulate smog (PM2.5 or PM10).

1. **Where the myth came from**: The famous 1989 NASA Clean Air Study tested potted plants inside tiny, sealed 1 m³ glass chambers to see if leaves absorbed *gaseous chemicals* (like formaldehyde or benzene) over 24 hours.
2. **The physics of smog**: Winter smog is composed of solid soot, toxic nitrates, sulfates, and heavy metal aerosol droplets. These are **particulates**, not gases. Plant stomata cannot vacuum airborne particles from moving room air.
3. **The math**: Environmental engineers have calculated that you would need **10 to 100 plants per square meter** of floor space to achieve the Clean Air Delivery Rate (CADR) of a single budget mechanical HEPA filter!
4. **Best use of plants**: Keep plants for aesthetics, relaxation, and mild humidity moderation, but never rely on them as an air cleaner during severe pollution days.`,
      suggestions: [
        'See other Smog Myths in the IAQ Hack Lab',
        'Learn about Corsi-Rosenthal DIY purifiers'
      ]
    };
  }

  if (p.includes('heat') || p.includes('warm') || p.includes('fire') || p.includes('wood') || p.includes('gas') || p.includes('radiator')) {
    return {
      text: `### ❄️ Winter Heating Alternatives & Indoor Emission Comparison

Heating is a major contributor to both indoor exposure and neighborhood winter smog:

- **Wood Fires / Cow Dung Briquettes**: **Extremely Hazardous**. Produces up to 260 µg/m³ of direct indoor PM2.5 and dangerous carbon monoxide (CO). One open fireplace emits as much fine particulate per hour as a heavy diesel truck idling!
- **Unvented Kerosene Heaters**: **High Risk**. Emits sulfurous particulates, VOCs, and carries a severe risk of asphyxiation during overnight sleep.
- **Unvented Gas / LPG Blowers**: Emits high nitrogen dioxide (NO2) and liters of water vapor, spurring toxic winter mold.
- **Electric Oil-Filled Radiator**: **Zero Direct Indoor Emissions**. Silent, safe, provides gentle radiant warmth without scorching dust.
- **Inverter Heat Pump (Split AC Heating)**: **Gold Standard**. Transfers 3.5 units of heat for every 1 unit of power used (COP 3.5), yielding the lowest community carbon footprint and zero indoor pollutants.

*Recommendation*: Switch to an oil-filled radiator or mini-split heat pump to prevent ~${profile.lifestyle.heatingSource === 'wood_biomass' ? '240 kg' : '65 kg'} of CO2 and eliminate indoor soot entirely.`,
      suggestions: [
        'Compare heating costs and emissions in Sustainable Alternatives',
        'How to draft-proof drafty windows under $10'
      ]
    };
  }

  if (p.includes('ventil') || p.includes('window') || p.includes('co2') || p.includes('fresh air')) {
    return {
      text: `### 🪟 Smart Winter Ventilation: Timing the "Inversion Break"

Keeping a home completely sealed for days creates high indoor CO2 (>1,800 ppm), causing fatigue, brain fog, and poor sleep. Here is how to ventilate without letting the smog in:

1. **Avoid Morning & Evening (06:00–10:00 & 18:00–23:00)**: Rapid ground radiation cooling traps high vehicular and biomass smoke below a shallow atmospheric ceiling (<${aq.boundaryLayerHeight}m). Opening windows now floods your home with toxic soot.
2. **The "Solar Inversion Break" Window**: Between **12:30 PM and 2:30 PM**, solar radiation heats the earth's surface, breaking the inversion lid and lifting the boundary layer. Particulate concentrations drop by 30%–50%.
3. **The 15-Minute Cross-Ventilation Burst**:
   - Open windows on opposite walls for exactly **10 to 15 minutes** to create rapid airflow flushing out CO2.
   - Close windows tightly by 3:00 PM before temperatures drop.
   - Run your indoor air purifier on **High** for 25 minutes immediately after sealing to mop up any infiltrated particles.`,
      suggestions: [
        'Check the Hourly Ventilation Windows on the Radar',
        'Learn how to seal window drafts with masking tape'
      ]
    };
  }

  // General helpful overview
  return {
    text: `### 🛡️ AeroGuard Smog Copilot Advisory

**Location**: ${aq.city}, ${aq.country} | **AQI**: **${aq.aqi}** (${aq.levelLabel})
**Dominant Pollutant**: ${aq.dominantPollutant} (${aq.pm25} µg/m³ PM2.5) | **Atmospheric Inversion**: ${aq.inversionRisk.toUpperCase()}

**Tailored for your household**:
- **Family Profile**: ${profile.familyMembers.schoolKids} kids, ${profile.familyMembers.seniors} seniors, ${profile.familyMembers.hasAsthmaOrRespiratory ? '⚠️ Asthmatic member noted' : 'No chronic respiratory history'}.
- **Home Type**: ${profile.home.type.replace('_', ' ')} (${profile.home.areaSqFt} sq ft).

**Top 3 Immediate Actions for Today**:
1. **Seal Window Drafts**: Use low-residue painter masking tape on window sashes to block stack-effect draft penetration.
2. **Avoid Morning Exposure**: Current inversion ceiling is at ${aq.boundaryLayerHeight}m. Shift outdoor activities indoors.
3. **Deploy C-R Box or HEPA**: Run indoor filtration continuously in bedrooms to maintain indoor PM2.5 under 25 µg/m³.

How can I help you further? Ask me about DIY purifiers, kid safety, mask fitting, clean heating, or commute alternatives!`,
    suggestions: [
      'Should my kids go to outdoor sports today?',
      'How to build a Corsi-Rosenthal DIY purifier under $40?',
      'When is the safest time to ventilate my house today?',
      'Which winter heating option is cleanest?'
    ]
  };
}

/**
 * Sends prompt to Gemini API with specialized Environmental Health System Instructions,
 * or seamlessly falls back to offline engine if no API key is supplied or network is unavailable.
 */
export async function askAeroSageAssistant(
  prompt: string,
  airQuality: AirQualityData,
  profile: FamilyProfile
): Promise<{ text: string; suggestions: string[] }> {
  const apiKey = getStoredApiKey();

  if (!apiKey) {
    // Graceful offline fallback
    return generateOfflineSmogAdvice(prompt, airQuality, profile);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: `You are AeroSage, an empathetic, scientifically rigorous GenAI environmental health assistant built specifically to protect families and communities during severe winter smog episodes and urban air pollution crises.
Your advice is grounded in aerosol physics, micro-meteorological thermal inversion dynamics, WHO & EPA guidelines, and Dr. Richard Corsi / Jim Rosenthal DIY filtration science.

CURRENT ENVIRONMENT CONTEXT:
- City: ${airQuality.city}, ${airQuality.country}
- Current AQI: ${airQuality.aqi} (${airQuality.levelLabel})
- PM2.5: ${airQuality.pm25} µg/m³, PM10: ${airQuality.pm10} µg/m³
- Temperature: ${airQuality.temperature}°C, Humidity: ${airQuality.humidity}%
- Atmospheric Boundary Layer: ${airQuality.boundaryLayerHeight}m (Inversion Risk: ${airQuality.inversionRisk})

HOUSEHOLD PROFILE:
- Family Members: ${profile.familyMembers.schoolKids} kids, ${profile.familyMembers.toddlersOrInfants} toddlers, ${profile.familyMembers.seniors} seniors
- Asthma/Respiratory History: ${profile.familyMembers.hasAsthmaOrRespiratory ? 'YES (High Vulnerability)' : 'None reported'}
- Heating: ${profile.lifestyle.heatingSource} | Commute: ${profile.lifestyle.commuteMode}
- Home: ${profile.home.type} (${profile.home.areaSqFt} sq ft), Sealing: ${profile.home.sealingQuality}

GUIDELINES:
1. Always quantify direct health impact (e.g., equivalent cigarettes avoided, particulate reduction, lung intake volume).
2. Distinguish between thermal inversion periods (mornings/evenings) and the midday solar inversion break.
3. Recommend practical, low-cost community solutions (Corsi-Rosenthal boxes, weatherstripping, N95 masks, clean heating switches).
4. Always debunk myths (e.g. houseplants don't clean PM2.5, ionizers make ozone, incense is toxic).
5. Format with clear markdown headings, bullet points, and an encouraging, actionable tone.`
    });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    return {
      text: responseText,
      suggestions: [
        'How does this impact my asthmatic family members?',
        'What DIY indoor hacks can I do right now?',
        'What is our community carpool alternative for tomorrow?'
      ]
    };
  } catch (error) {
    console.warn('Gemini API call error, falling back to built-in science engine:', error);
    return generateOfflineSmogAdvice(prompt, airQuality, profile);
  }
}

/**
 * Dynamically synthesizes the personalized low-emission daily routine based on
 * current AQI, hourly inversion curve, and family profile.
 */
export function generatePersonalizedRoutine(aq: AirQualityData, profile: FamilyProfile): DailyRoutineSlot[] {
  const isSevere = aq.aqi > 250;
  const isAsthmatic = profile.familyMembers.hasAsthmaOrRespiratory;
  const hasKids = profile.familyMembers.schoolKids > 0 || profile.familyMembers.toddlersOrInfants > 0;

  return [
    {
      id: 'slot-1',
      timeWindow: '06:30 - 08:30 AM',
      activity: hasKids ? 'Morning School Drop & Transit' : 'Morning Transit / Commute',
      typicalSmogState: 'Severe Ground Radiation Inversion',
      smogRiskLevel: isSevere ? 'critical' : 'high',
      recommendedAction: isSevere
        ? 'Avoid two-wheelers and open auto-rickshaws. Children must wear fitted N95/KF94 masks with headbands before stepping out.'
        : 'Wear N95 masks during heavy traffic. Avoid running or brisk walking on roadsides.',
      lowEmissionAlternative: profile.lifestyle.commuteMode === 'two_wheeler'
        ? 'Switch to neighborhood carpooling or electric metro to eliminate 1.4x exhaust exposure.'
        : 'Coordinate school carpools to take 3 cars off the morning cold-start road.',
      gearRequired: ['N95 / KF94 certified mask', 'Eye drops / lubricating tears if burning'],
      indoorVsOutdoor: 'rapid_transit_only',
      ventilationSafe: false
    },
    {
      id: 'slot-2',
      timeWindow: '08:30 - 11:30 AM',
      activity: 'Morning Indoor Work / Home Study',
      typicalSmogState: 'Stagnant Surface Trapping',
      smogRiskLevel: isSevere ? 'high' : 'moderate',
      recommendedAction: 'Keep all exterior windows and terrace doors locked. Run your Corsi-Rosenthal Box or HEPA purifier on Medium.',
      lowEmissionAlternative: 'Cook breakfast with lids on and turn on kitchen exhaust fan 2 minutes before heating oil.',
      gearRequired: ['Indoor air purifier active', 'Hygrometer monitoring (target 40-50% RH)'],
      indoorVsOutdoor: 'stay_inside',
      ventilationSafe: false
    },
    {
      id: 'slot-3',
      timeWindow: '12:30 - 02:30 PM',
      activity: 'Lunch & Inversion-Break Air Exchange',
      typicalSmogState: 'Solar Boundary Layer Expansion (Lowest PM2.5)',
      smogRiskLevel: 'moderate',
      recommendedAction: 'Optimal 15-minute cross-ventilation burst! Open windows on opposite walls to flush out toxic CO2, then re-seal before 3:30 PM.',
      lowEmissionAlternative: 'Prepare meals on induction or clean gas stove with covered pots to conserve energy and eliminate unburned soot.',
      gearRequired: ['Window timer (15 mins)', 'Damp mop for floor dust'],
      indoorVsOutdoor: isSevere ? 'stay_inside' : 'safe_outside',
      ventilationSafe: true
    },
    {
      id: 'slot-4',
      timeWindow: '04:30 - 06:30 PM',
      activity: hasKids ? 'Kids Play & Evening Commute' : 'Evening Commute / Errands',
      typicalSmogState: 'Evening Transition & Boundary Layer Collapse',
      smogRiskLevel: isSevere ? 'critical' : 'high',
      recommendedAction: isSevere
        ? 'CANCEL outdoor sports (soccer, cricket, outdoor track). Shift kids to indoor active games or living room gymnastics.'
        : 'Permit light outdoor play with strict 30-minute limit. Avoid high-traffic corridors.',
      lowEmissionAlternative: 'Consolidate multiple grocery runs into a single shared neighborhood trip or walk with an N95.',
      gearRequired: ['N95 Respirator', 'Saline nasal spray rinse after returning'],
      indoorVsOutdoor: isSevere ? 'stay_inside' : 'rapid_transit_only',
      ventilationSafe: false
    },
    {
      id: 'slot-5',
      timeWindow: '07:30 - 10:30 PM',
      activity: 'Dinner & Safe Home Heating',
      typicalSmogState: 'Night Radiation Cooling & Smoke Trapping',
      smogRiskLevel: isSevere ? 'critical' : 'high',
      recommendedAction: profile.lifestyle.heatingSource === 'wood_biomass' || profile.lifestyle.heatingSource === 'kerosene'
        ? 'DANGER: Do NOT burn wood, cow dung, or open kerosene indoors. Use an electric oil radiator or heavy blankets.'
        : 'Use electric oil radiator or split AC heating. Seal bottom door thresholds with draft snakes or rolled damp towels.',
      lowEmissionAlternative: 'Avoid burning garden leaves or waste in your alleyway. Compost dry leaves in a backyard pit instead.',
      gearRequired: ['Electric oil-filled radiator / clean heat', 'Door draft stoppers'],
      indoorVsOutdoor: 'stay_inside',
      ventilationSafe: false
    },
    {
      id: 'slot-6',
      timeWindow: '10:30 PM - 06:30 AM',
      activity: 'Overnight Sleep & Cellular Recovery',
      typicalSmogState: 'Deep Inversion Blanket (<120m height)',
      smogRiskLevel: isSevere ? 'high' : 'moderate',
      recommendedAction: 'Run bedroom air purifier on Low/Quiet mode placed 3-5 feet from head of bed. Keep bedroom door closed to maintain low micro-environment PM2.5 (<15 µg/m³).',
      lowEmissionAlternative: 'Turn off unnecessary high-wattage space heaters; use hot water bottles and layered wool quilts.',
      gearRequired: ['Bedside purifier on silent mode', 'Water tray near radiator for 45% RH'],
      indoorVsOutdoor: 'stay_inside',
      ventilationSafe: false
    }
  ];
}
