import { HeatingOption, TransitOption } from '../types';

export interface IAQHackItem {
  id: string;
  category: 'diy_purifier' | 'ventilation' | 'sealing' | 'cooking_habits' | 'humidity_temp';
  title: string;
  costEstimate: string;
  difficulty: 'Easy (10 min)' | 'Moderate (30 min)' | 'Intermediate (1 hr)';
  effectivenessScore: number; // 1-10
  summary: string;
  steps: string[];
  scientificMechanism: string;
  commonPitfall: string;
  materialsNeeded: string[];
}

export const IAQ_HACKS: IAQHackItem[] = [
  {
    id: 'corsi_rosenthal_box',
    category: 'diy_purifier',
    title: 'Corsi-Rosenthal (C-R) Box Purifier',
    costEstimate: '$25 - $65',
    difficulty: 'Moderate (30 min)',
    effectivenessScore: 10,
    summary: 'Open-source, highly effective particulate filter engineered by Dr. Richard Corsi and Jim Rosenthal. Rivals $600 commercial HEPA purifiers in Clean Air Delivery Rate (CADR).',
    materialsNeeded: [
      '1x 20-inch Box Fan (standard 3-speed)',
      '4x (or 2x) MERV-13 Furnace Air Filters (20" x 20" x 1" or 2")',
      '1x Cardboard bottom piece (20" x 20")',
      'Duct tape or 2-inch painter tape',
      'Cardboard fan shroud (cut with a 15-inch circular hole)'
    ],
    steps: [
      'Tape 4 MERV-13 filters together into a cube, ensuring the airflow arrows on all filter frames point INWARD toward the center.',
      'Tape the cardboard square to seal the bottom of the filter cube completely.',
      'Place the 20" box fan on top, blowing UPWARD (exhausting clean air into the room). Tape edges securely to eliminate air leaks.',
      'CRITICAL STEP: Cut a cardboard cardboard circle "shroud" covering the outer 2.5 inches of the fan face (15" opening). Tape it onto the fan grill. This prevents air backflow and blade vortex pressure loss!',
      'Plug in and run on Medium for whisper-quiet continuous filtration or High for rapid 20-minute room cleanouts.'
    ],
    scientificMechanism: 'By using 4 filters simultaneously, the surface area is quadrupled (~16 sq ft of pleated media). This drastically lowers static air resistance (pressure drop), allowing the box fan to pull massive volumes of air (500+ CFM CADR) without overheating the motor.',
    commonPitfall: 'Forgetting the cardboard fan shroud. Without the shroud, high-speed air curls back into the fan blade tips, reducing effective filtration efficiency by up to 35%!'
  },
  {
    id: 'midday_micro_ventilation',
    category: 'ventilation',
    title: 'Inversion-Break "Micro-Ventilation" Burst',
    costEstimate: 'Free ($0)',
    difficulty: 'Easy (10 min)',
    effectivenessScore: 8,
    summary: 'Time indoor air exchange during the natural daytime thermal boundary layer expansion to vent toxic CO2 without drowning your home in winter smog.',
    materialsNeeded: ['Timer or smartphone reminder', 'Wet damp cloth for sills'],
    steps: [
      'Keep windows strictly sealed during morning (06:00 - 10:00) and evening (18:00 - 23:00) when ground radiation inversion is at its deepest.',
      'Wait for midday solar heating (typically 12:30 PM - 2:30 PM). Solar irradiance expands the atmospheric mixing height from 100m to 400m+, diluting surface particulate density.',
      'Open windows on opposite sides of the room for exactly 10 to 15 minutes to create a rapid cross-breeze.',
      'Close windows tightly before 3:30 PM as ground temperatures start falling and the inversion lid snaps shut.',
      'Immediately run your indoor purifier on High for 20 minutes to capture any residual particulate ingress.'
    ],
    scientificMechanism: 'CO2 levels in tightly sealed winter rooms often exceed 1,800 ppm, causing headaches, cognitive fog, and poor sleep. Targeted ventilation during the daily minimum PM2.5 dip flushes CO2 while minimizing total particulate mass penetration.',
    commonPitfall: 'Leaving windows cracked open all morning "for fresh air". Morning air during a winter inversion is the most toxic breathing air of the entire 24-hour cycle.'
  },
  {
    id: 'window_door_draft_sealing',
    category: 'sealing',
    title: 'Precision Draft & Gap Sealing Protocol',
    costEstimate: '$4 - $12',
    difficulty: 'Easy (10 min)',
    effectivenessScore: 9,
    summary: 'Stop invisible winter smog penetration through window frames, AC vent cutouts, and door thresholds using low-cost removable sealants.',
    materialsNeeded: [
      'Self-adhesive foam weatherstripping tape (1/4" thickness)',
      'Removable blue painter masking tape or paper tape',
      'Rolled damp towel or fabric draft stopper for bottom door threshold',
      'Bubble wrap or cling film for single-pane drafty glass'
    ],
    steps: [
      'Locate drafts: Light an incense stick or use the back of a damp hand around window frame perimeters on a windy afternoon to find leaking drafts.',
      'Apply foam weatherstripping along the sash and contact edges of opening windows.',
      'For windows not used during winter, apply a strip of low-residue painter masking tape directly over the joint line where the sash meets the frame.',
      'Place a dense rolled damp towel or fabric draft snake along the bottom threshold of front doors facing stairwells or outdoors.',
      'Cover unused through-wall air conditioner units or exhaust vents with plastic wrap and tape during smog wave days.'
    ],
    scientificMechanism: 'Unsealed homes experience natural "chimney effect" / stack effect in winter: warm indoor air rises and exits top crevices, pulling cold, toxic outdoor smog in through lower window and door gaps at high velocity.',
    commonPitfall: 'Using aggressive duct tape on painted walls which tears off drywall paint when removed in spring. Always use painter masking tape or foam tape.'
  },
  {
    id: 'clean_cooking_exhaust',
    category: 'cooking_habits',
    title: 'Clean Cooking & Oil Smoke Suppression',
    costEstimate: 'Free ($0)',
    difficulty: 'Easy (10 min)',
    effectivenessScore: 9,
    summary: 'Indoor cooking with oils without proper technique can spike indoor PM2.5 past 600 µg/m³—higher than outdoor smog.',
    materialsNeeded: ['Lids for pans', 'Range hood or window exhaust fan', 'High smoke point oil (mustard, avocado, peanut, ghee)'],
    steps: [
      'Always start your kitchen exhaust fan 2 minutes BEFORE heating cooking oil to establish a directional airflow column.',
      'Cook with tight-fitting lids whenever sauteing, boiling, or braising to trap aerosolized oil droplets and steam.',
      'Avoid high-heat open wok stir-frying, deep frying, or dry roasting chilies during severe smog warning days.',
      'Keep kitchen doors closed to the rest of the house during and 15 minutes after cooking.',
      'Wet-mop the kitchen and dining floor once daily with warm water to prevent settled aerosolized grease-dust from resuspending into breathing air.'
    ],
    scientificMechanism: 'Heating oils past their smoke point produces acrolein, polycyclic aromatic hydrocarbons (PAHs), and huge concentrations of ultrafine PM0.1 particles that penetrate directly into the alveolar sacs of children and adults.',
    commonPitfall: 'Turning off the exhaust fan the moment the burner is shut down. Airborne cooking aerosols stay suspended in room air for 30-45 minutes unless actively evacuated.'
  },
  {
    id: 'humidity_temperature_balance',
    category: 'humidity_temp',
    title: 'Winter Hygrometric Balance (40-50% RH)',
    costEstimate: '$10 - $25',
    difficulty: 'Easy (10 min)',
    effectivenessScore: 7,
    summary: 'Keep indoor relative humidity between 40% and 50% to prevent aerosol particle hygroscopic swelling while protecting your respiratory mucous lining.',
    materialsNeeded: ['Digital hygrometer thermometer ($5-$10)', 'Bowl of clean water near radiator or cool-mist humidifier'],
    steps: [
      'Place an inexpensive digital hygrometer in the main bedroom away from direct heat sources.',
      'If indoor winter air drops below 30% RH (caused by dry electric heating), your respiratory epithelial cilia become paralyzed and cannot sweep out trapped smog particles. Place a shallow tray of water near heat sources.',
      'Do NOT over-humidify past 55% RH during severe smog: aerosol smog particles absorb moisture (hygroscopic growth), turning into toxic chemical fog droplets, and mold spores proliferate.',
      'Avoid ultrasonic humidifiers using tap water with high mineral content (hard water), as ultrasonic vibration pulverizes dissolved salts into breathable white mineral dust (PM2.5).'
    ],
    scientificMechanism: 'Human respiratory mucosal immunity requires ~45% relative humidity to maintain mucus flow and macrophage phagocytosis of inhaled fine particulate.',
    commonPitfall: 'Using tap water in ultrasonic humidifiers. Always use distilled, RO, or boiled water, or use an evaporative wick humidifier instead.'
  }
];

export interface MythBusterItem {
  id: string;
  claim: string;
  verdict: 'Busted (Myth)' | 'Confirmed Truth' | 'Dangerous Practice';
  shortExplanation: string;
  scientificReality: string;
  betterAlternative: string;
}

export const MYTH_BUSTERS: MythBusterItem[] = [
  {
    id: 'houseplants_purify_smog',
    claim: 'Indoor plants like Snake Plants, Areca Palms, and Spider Plants eliminate winter smog and PM2.5.',
    verdict: 'Busted (Myth)',
    shortExplanation: 'Houseplants cannot filter aerosol particulate matter (PM2.5). The famous 1989 NASA study tested VOCs in tiny airtight chambers, not particulate smog in homes.',
    scientificReality: 'Plants absorb microscopic gaseous chemicals (like formaldehyde) via leaf stomata over days. However, PM2.5 and PM10 are solid and liquid aerosol particles, not gases. To match the clean air delivery rate (CADR) of one modest $40 HEPA purifier, you would need between 80 to 200 potted plants per room!',
    betterAlternative: 'Keep houseplants for aesthetics and humidity, but rely on mechanical HEPA or MERV-13 Corsi-Rosenthal purifiers for particulate smog.'
  },
  {
    id: 'incense_cleans_stale_air',
    claim: 'Burning religious incense, sage, or dhoop cleanses stale winter indoor air and kills airborne germs.',
    verdict: 'Dangerous Practice',
    shortExplanation: 'Burning incense releases massive plumes of carcinogenic benzene, carbon monoxide, and toxic ultrafine PM0.1 particles.',
    scientificReality: 'Studies in environmental health show a single burning incense stick generates up to 45 mg of particulate matter, spiking indoor PM2.5 to hazardous levels (>500 µg/m³) in minutes—far worse than the outdoor smog it is meant to counteract.',
    betterAlternative: 'Use LED or flameless candles, essential oil diffusers without combustion, or filtered air exchange.'
  },
  {
    id: 'ionizer_purifiers_cleaner',
    claim: 'Negative ion generator purifiers without filters are better and quieter than HEPA purifiers.',
    verdict: 'Dangerous Practice',
    shortExplanation: 'Most filterless ionizers produce ozone (O3), an aggressive lung irritant that worsens asthma and reacts with indoor chemicals.',
    scientificReality: 'Ionizers charge airborne particles so they stick to nearby walls and furniture (from where they easily get kicked back into the air). Worse, corona discharge generates ozone, which inflames airway linings and impairs lung function.',
    betterAlternative: 'Always use physical mechanical media filtration (True HEPA or MERV-13) certified with zero ozone emissions.'
  },
  {
    id: 'cloth_masks_smog',
    claim: 'A regular cotton cloth mask, scarf, or handkerchief wrapped around the face protects against winter smog.',
    verdict: 'Busted (Myth)',
    shortExplanation: 'Cloth weave gaps are 100 to 500 microns wide. Toxic PM2.5 particles are under 2.5 microns and pass straight through.',
    scientificReality: 'Cloth scarves and single-layer cotton masks filter less than 15% to 20% of PM2.5. They provide a false sense of security while fine toxic aerosols enter deep into the lung bronchioles and bloodstream.',
    betterAlternative: 'Wear certified, well-fitted N95, KN95, or FFP2 respirators with an adjustable nose clip and airtight perimeter seal.'
  }
];

export const HEATING_OPTIONS: HeatingOption[] = [
  {
    id: 'wood_dung_biomass',
    name: 'Open Wood Fire / Cow Dung Briquettes',
    fuelType: 'Solid Biomass Combustion',
    emissionsLevel: 'extreme',
    pm25IndoorContribution: 260,
    coRisk: 'high_fatal',
    relativeCostPerMonth: 15,
    recommendedCleanAlternative: 'Electric Oil-Filled Radiator or Inverter Heat Pump',
    sustainableSwitchNotes: 'Biomass fires produce lethal carbon monoxide (CO), black carbon soot, and polycyclic aromatic hydrocarbons directly at ground level.',
    isGreen: false
  },
  {
    id: 'kerosene_heater',
    name: 'Unvented Kerosene / Paraffin Stove',
    fuelType: 'Liquid Hydrocarbon Fuel',
    emissionsLevel: 'extreme',
    pm25IndoorContribution: 65,
    coRisk: 'high_fatal',
    relativeCostPerMonth: 35,
    recommendedCleanAlternative: 'Sealed Electric Convection Panel',
    sustainableSwitchNotes: 'High risk of acute CO asphyxiation during overnight sleep; releases sulfur dioxide and sulfurous particulates.',
    isGreen: false
  },
  {
    id: 'flueless_gas_heater',
    name: 'Unvented LPG / Natural Gas Blower',
    fuelType: 'Liquefied Petroleum Gas',
    emissionsLevel: 'medium',
    pm25IndoorContribution: 30,
    coRisk: 'moderate',
    relativeCostPerMonth: 40,
    recommendedCleanAlternative: 'Inverter Split AC / Heat Pump in Heating Mode',
    sustainableSwitchNotes: 'Produces copious nitrogen dioxide (NO2) and moisture, driving winter mold growth and childhood asthma exacerbations.',
    isGreen: false
  },
  {
    id: 'oil_radiator',
    name: 'Sealed Electric Oil-Filled Radiator',
    fuelType: 'Clean Electricity (Diathermic Oil Heat Exchanger)',
    emissionsLevel: 'zero_direct',
    pm25IndoorContribution: 0,
    coRisk: 'none',
    relativeCostPerMonth: 45,
    recommendedCleanAlternative: 'Already an excellent safe indoor choice!',
    sustainableSwitchNotes: 'Zero direct indoor smoke, zero CO, silent, gentle warmth without burning airborne dust or drying out respiratory passages.',
    isGreen: true
  },
  {
    id: 'inverter_heat_pump',
    name: 'Modern Inverter Heat Pump (Mini-Split Heating)',
    fuelType: 'High-Efficiency Heat Pump (COP 3.5+)',
    emissionsLevel: 'zero_direct',
    pm25IndoorContribution: 0,
    coRisk: 'none',
    relativeCostPerMonth: 25,
    recommendedCleanAlternative: 'The gold standard in energy-efficient heating!',
    sustainableSwitchNotes: 'Pumps 3.5 units of heat into the home for every 1 unit of electricity consumed. Zero indoor pollution, lowest grid carbon footprint.',
    isGreen: true
  }
];

export const TRANSIT_OPTIONS: TransitOption[] = [
  {
    id: 'two_wheeler_bike',
    name: 'Motorcycle / Scooter / Two-Wheeler',
    inhalationExposureFactor: 1.45,
    emissionsPerKmGramsCO2: 75,
    suitabilityForWinterSmog: 'hazardous',
    smogTips: 'Riders sit directly at exhaust tailpipe height in stagnant smog traffic. If unavoidable, MUST wear a tight-fitting N95 mask with headbands.'
  },
  {
    id: 'solo_car',
    name: 'Solo Gasoline / Diesel Car',
    inhalationExposureFactor: 0.65,
    emissionsPerKmGramsCO2: 180,
    suitabilityForWinterSmog: 'caution',
    smogTips: 'Set vehicle HVAC strictly to RECIRCULATE mode and install a HEPA-grade PM2.5 cabin air filter. Heavy per-commuter contribution to regional smog.'
  },
  {
    id: 'carpool_ev',
    name: 'Neighborhood Carpool / Electric Vehicle',
    inhalationExposureFactor: 0.40,
    emissionsPerKmGramsCO2: 35,
    suitabilityForWinterSmog: 'recommended',
    smogTips: 'Reduces 3 cars from the road. Keep windows closed, recirculate on, and coordinate school runs with neighbors.'
  },
  {
    id: 'metro_electric_bus',
    name: 'Electric Metro / AC Bus Transit',
    inhalationExposureFactor: 0.20,
    emissionsPerKmGramsCO2: 18,
    suitabilityForWinterSmog: 'best',
    smogTips: 'Air-conditioned underground/elevated metro cars filter indoor air continuously. Lowest personal inhalation and lowest community emissions.'
  }
];

export const COMMUNITY_ANTI_BURN_TEMPLATES = [
  {
    title: 'Kind Neighborhood Leaf & Waste Composting Notice',
    language: 'English',
    text: `Dear Neighbors,\n\nAs cold winter nights approach and our local Air Quality Index has entered the "Severe / Hazardous" zone, we kindly request everyone to avoid burning dry leaves, garden clippings, or plastic waste.\n\nGround-level thermal inversion traps smoke right at our children's and seniors' bedroom window level. Inhaling leaf smoke exposes our families to toxic carbon monoxide and fine particulate soot.\n\nInstead:\n1. Collect dry leaves into a corner compost pit (they turn into rich organic soil for spring!)\n2. Contact our community green-waste collector at [Insert Contact]\n\nThank you for protecting our community's lungs and collective health!`
  },
  {
    title: 'पड़ोस में पत्तियां व कचरा न जलाने का विनम्र संदेश',
    language: 'Hindi',
    text: `प्रिय पड़ोसियों,\n\nसर्दियों में तापमान कम होने और हवा में 'थर्मल इन्वर्जन' (धुंध का दबाव) के कारण हमारा AQI अत्यंत खतरनाक स्तर पर पहुंच चुका है।\n\nआप सभी से विनम्र अनुरोध है कि सूखी पत्तियां, बगीचे का कचरा या प्लास्टिक बिल्कुल न जलाएं। इसका धुआं सीधे हमारे बच्चों और बुजुर्गों के फेफड़ों में जहर की तरह जाता है।\n\nविकल्प:\n1. सूखी पत्तियों को एक गड्ढे में डालकर खाद बनाएं।\n2. नगर निगम या कॉलोनी के हरित-कचरा वाहन को सौंपें।\n\nआइए मिलकर अपने परिवार और पड़ोसियों की सांसों की रक्षा करें!`
  }
];
