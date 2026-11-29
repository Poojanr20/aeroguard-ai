# 🛡️ AeroGuard AI — Winter Smog & Community Air Defense

> A GenAI-powered environmental health assistant built to help families and communities navigate severe winter smog episodes, atmospheric thermal inversions, and toxic urban air pollution.

[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-1.5_Flash-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)
[![Open-Meteo](https://img.shields.io/badge/Open--Meteo-Air_Quality_API-00B4D8)](https://open-meteo.com/)

---

## 🌟 Key Features

- **📡 Smog & Atmospheric Inversion Radar**:
  - Live real-time AQI, PM2.5, PM10, NO2, O3, CO, Temperature, Relative Humidity, and Wind Velocity via the **Open-Meteo Air Quality API**.
  - **Atmospheric Boundary Layer Height Tracking**: Tracks the ground-level thermal inversion lid (e.g. <120m) explaining why nocturnal radiation cooling traps pollutants directly at breathing height.
  - **24-Hour Smog & Ventilation Curve**: Pinpoints the "Solar Inversion Break" (midday 12:30 PM - 2:30 PM) when ground heating temporarily dilutes surface smog, providing safe 15-minute cross-ventilation windows.
  - Hotspot presets for **Delhi-NCR, Lahore, Salt Lake City, Beijing, Krakow, and Bakersfield (San Joaquin Valley)**, plus global geocoding search for any city.

- **🗓️ Low-Emission Daily Routine Optimizer**:
  - Dynamically synthesizes an inversion-synchronized daily schedule tailored to family members (infants, asthmatics, seniors).
  - Exposure mitigation protocols for morning school drops, work study, afternoon sports alternatives, and evening clean heating.

- **🛠️ IAQ Hack Lab & DIY Studio**:
  - **Interactive Corsi-Rosenthal (C-R) Box Calculator**: Computes Clean Air Delivery Rate (**CADR in CFM**), Air Changes per Hour (**ACH**), filter lifespan, and cost savings ($40 DIY vs $500+ commercial HEPA).
  - Explains the **cardboard fan shroud physics** that eliminates tip backflow vortex for a +35% airflow boost.
  - Protocols for window draft tape sealing, damp towel draft snakes, and maintaining 40–50% RH winter balance.
  - **Scientific Myth-Busters**: Debunks houseplants filtering PM2.5 (the 1989 NASA study tested VOCs in 1 m³ chambers; plants cannot capture aerosol PM2.5), incense burning dangers, filterless ionizer ozone hazards, and cloth masks.

- **🌿 Sustainable Alternatives & Fuel Switcher**:
  - Compares winter heating sources (open wood/cow dung, kerosene, flueless gas, electric oil-filled radiators, inverter heat pumps) on PM2.5 contribution, carbon monoxide risk, and carbon emissions.
  - Transit mode exposure calculator (two-wheelers sit directly at tailpipe height with 1.45x exposure vs filtered metro at 0.20x).

- **📊 My Clean Air Ledger (Direct Impact Simulator)**:
  - **Cigarettes Equivalent Avoided Daily**: Uses the peer-reviewed **Berkeley Earth conversion** ($22\,\mu\text{g/m}^3\text{ PM2.5 for 24h} \approx 1\text{ cigarette/day}$).
  - Micrograms ($\mu\text{g}$) of PM2.5 intercepted before entering lung alveoli.
  - Indoor particulate cleanout (up to 92% reduction).
  - Kilograms of $\text{CO}_2$ and toxic soot prevented.
  - Family cardiorespiratory health risk reduction percentage.

- **🤖 AeroSage GenAI Assistant**:
  - Conversational copilot powered by **Google Gemini 1.5 Flash** with custom environmental health system instructions.
  - **Intelligent Offline Science Engine**: Works 100% out of the box even without an API key, answering questions on kids' outdoor safety, DIY purifier builds, mask fitting, and heating switches.

- **🤝 Community Smog Defense Hub**:
  - Pre-written respectful community notices (English & Hindi) urging neighbors to compost dry leaves rather than burn them during thermal inversions.
  - Neighborhood school-run carpool coordinator.
  - Public clean air haven directory (public libraries, underground transit interchanges, health centers).

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v22.11.0)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>

# Install dependencies
npm install

# (Optional) Add your Gemini API key in a .env file or enter it in the in-app Settings modal
echo "VITE_GEMINI_API_KEY=your_key_here" > .env

# Start development server
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### Building for Production

```bash
npm run build
npm run preview
```

---

## 📐 Scientific References & Methodology

1. **Berkeley Earth**: *Air Pollution and Cigarette Equivalence* (Muller & Rohde). 22 $\mu\text{g/m}^3$ of PM2.5 sustained over 24 hours equals 1 smoked cigarette in terms of health hazard.
2. **Corsi-Rosenthal Box Research**: Dr. Richard Corsi (UC Davis) and Jim Rosenthal (Tex-Air Filters). Pleated MERV-13 media under low static pressure yields 450–650 CFM CADR.
3. **Atmospheric Thermal Inversions**: Boundary layer meteorology and surface radiation cooling dynamics during anticyclonic winter conditions.
4. **WHO Global Air Quality Guidelines**: Target guidelines for PM2.5 ($15\,\mu\text{g/m}^3$ 24-hour mean).

---

## 📄 License
MIT License
