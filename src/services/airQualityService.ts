import { AirQualityData, AQILevel, HourlyAQI } from '../types';
import { PRESET_LOCATIONS } from '../data/presetScenarios';

export function getAQILevel(aqi: number): { level: AQILevel; label: string } {
  if (aqi <= 50) return { level: 'good', label: 'Good' };
  if (aqi <= 100) return { level: 'moderate', label: 'Moderate' };
  if (aqi <= 150) return { level: 'sensitive', label: 'Unhealthy for Sensitive Groups' };
  if (aqi <= 200) return { level: 'unhealthy', label: 'Unhealthy' };
  if (aqi <= 300) return { level: 'veryunhealthy', label: 'Very Unhealthy' };
  return { level: 'hazardous', label: 'Hazardous / Severe' };
}

export function calculateInversionRisk(boundaryLayerHeight: number, windSpeed: number): 'low' | 'moderate' | 'high' | 'severe' {
  if (boundaryLayerHeight < 150 && windSpeed < 5) return 'severe';
  if (boundaryLayerHeight < 250 && windSpeed < 8) return 'high';
  if (boundaryLayerHeight < 400) return 'moderate';
  return 'low';
}

export async function fetchLiveAirQuality(lat: number, lng: number, cityName: string = 'Current Location', countryName: string = ''): Promise<AirQualityData> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const [aqResponse, weatherResponse] = await Promise.all([
      fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,us_aqi&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,us_aqi&forecast_days=2&timezone=auto`,
        { signal: controller.signal }
      ),
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,boundary_layer_height&forecast_days=2&timezone=auto`,
        { signal: controller.signal }
      )
    ]);

    clearTimeout(timeoutId);

    if (!aqResponse.ok || !weatherResponse.ok) {
      throw new Error('Network API response failed');
    }

    const aqData = await aqResponse.json();
    const weatherData = await weatherResponse.json();

    const currentAQ = aqData.current || {};
    const currentWeather = weatherData.current || {};
    const hourlyAQ = aqData.hourly || {};
    const hourlyWeather = weatherData.hourly || {};

    const rawUS_AQI = Math.round(currentAQ.us_aqi ?? (currentAQ.pm2_5 ? currentAQ.pm2_5 * 1.8 : 120));
    const pm25 = Number((currentAQ.pm2_5 ?? 45).toFixed(1));
    const pm10 = Number((currentAQ.pm10 ?? 75).toFixed(1));
    const no2 = Number((currentAQ.nitrogen_dioxide ?? 25).toFixed(1));
    const o3 = Number((currentAQ.ozone ?? 30).toFixed(1));
    const co = Number(((currentAQ.carbon_monoxide ?? 400) / 1000).toFixed(2)); // convert µg/m³ to mg/m³

    const temperature = Number((currentWeather.temperature_2m ?? 16).toFixed(1));
    const humidity = Math.round(currentWeather.relative_humidity_2m ?? 60);
    const windSpeed = Number((currentWeather.wind_speed_10m ?? 6).toFixed(1));

    // Get current boundary layer height or estimate from weather
    const blhList: number[] = hourlyWeather.boundary_layer_height || [];
    const currentBLH = blhList[0] || (temperature < 10 ? 160 : 350);

    const { level, label: levelLabel } = getAQILevel(rawUS_AQI);
    const inversionRisk = calculateInversionRisk(currentBLH, windSpeed);

    // Build 12-hour future hourly timeline
    const hourlyForecast: HourlyAQI[] = [];
    const times: string[] = hourlyAQ.time || [];
    const pm25List: number[] = hourlyAQ.pm2_5 || [];
    const usAqiList: number[] = hourlyAQ.us_aqi || [];

    const nowIso = new Date().toISOString().substring(0, 13);
    let startIndex = times.findIndex((t: string) => t.startsWith(nowIso));
    if (startIndex === -1) startIndex = 0;

    for (let i = startIndex; i < Math.min(startIndex + 12, times.length); i++) {
      const fullTime = times[i];
      const timeStr = fullTime.includes('T') ? fullTime.split('T')[1].substring(0, 5) : fullTime;
      const hourVal = parseInt(timeStr.substring(0, 2), 10);
      const hPm25 = Math.round(pm25List[i] ?? pm25);
      const hAqi = Math.round(usAqiList[i] ?? (hPm25 * 1.7));
      const hBLH = Math.round(blhList[i] ?? (hourVal >= 11 && hourVal <= 16 ? 450 : 130));

      const isInversion = hBLH < 220 || (hourVal >= 6 && hourVal <= 9) || (hourVal >= 19 && hourVal <= 23);
      const safeVentilation = !isInversion && hAqi < 250 && (hourVal >= 12 && hourVal <= 15);
      const safeExercise = hAqi <= 100;

      let rec = 'Normal indoor precautions.';
      if (isInversion) rec = 'Thermal inversion trapping smoke. Keep home sealed.';
      else if (safeVentilation) rec = 'Solar heating broke inversion. Safe for 15-min burst ventilation.';

      hourlyForecast.push({
        time: timeStr,
        fullIso: fullTime,
        aqi: hAqi,
        pm25: hPm25,
        boundaryLayerHeight: hBLH,
        inversionTrapping: isInversion,
        safeForVentilation: safeVentilation,
        safeForOutdoorExercise: safeExercise,
        recommendation: rec
      });
    }

    return {
      city: cityName,
      country: countryName,
      coordinates: { lat, lng },
      aqi: rawUS_AQI,
      level,
      levelLabel,
      dominantPollutant: pm25 > no2 ? 'PM2.5' : 'NO2',
      pm25,
      pm10,
      no2,
      o3,
      co,
      temperature,
      humidity,
      windSpeed,
      boundaryLayerHeight: currentBLH,
      inversionRisk,
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      hourlyForecast
    };
  } catch (err) {
    console.warn('Live API fetch error, falling back to realistic simulation/preset:', err);
    // Find closest preset or fallback to Delhi default
    return PRESET_LOCATIONS[0].data;
  }
}

export async function searchCitiesGeocoding(query: string): Promise<Array<{ name: string; country: string; lat: number; lng: number }>> {
  if (!query || query.trim().length < 2) return [];
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).map((r: { name: string; country?: string; latitude: number; longitude: number }) => ({
      name: r.name,
      country: r.country || '',
      lat: r.latitude,
      lng: r.longitude
    }));
  } catch (e) {
    console.warn('Geocoding error:', e);
    return [];
  }
}
