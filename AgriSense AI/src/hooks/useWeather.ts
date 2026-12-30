import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

export interface GeoLocation {
  lat: number;
  lon: number;
  name: string;
  state?: string;
  country?: string;
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  weatherCode: number;
  isDay: boolean;
  precipitation: number;
}

export interface DailyForecast {
  date: string;
  tempMax: number;
  tempMin: number;
  precipitation: number;
  precipitationProbability: number;
  weatherCode: number;
  windSpeedMax: number;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: { time: string; temp: number; precip: number }[];
  timezone: string;
}

const WMO_CODE_MAP: Record<number, { label: string; icon: string }> = {
  0: { label: 'Clear sky', icon: 'sun' },
  1: { label: 'Mainly clear', icon: 'sun' },
  2: { label: 'Partly cloudy', icon: 'cloud-sun' },
  3: { label: 'Overcast', icon: 'cloud' },
  45: { label: 'Fog', icon: 'fog' },
  48: { label: 'Rime fog', icon: 'fog' },
  51: { label: 'Light drizzle', icon: 'cloud-drizzle' },
  53: { label: 'Drizzle', icon: 'cloud-drizzle' },
  55: { label: 'Heavy drizzle', icon: 'cloud-drizzle' },
  61: { label: 'Light rain', icon: 'cloud-rain' },
  63: { label: 'Rain', icon: 'cloud-rain' },
  65: { label: 'Heavy rain', icon: 'cloud-rain' },
  71: { label: 'Light snow', icon: 'cloud-snow' },
  73: { label: 'Snow', icon: 'cloud-snow' },
  75: { label: 'Heavy snow', icon: 'cloud-snow' },
  80: { label: 'Rain showers', icon: 'cloud-rain' },
  81: { label: 'Showers', icon: 'cloud-rain' },
  82: { label: 'Violent showers', icon: 'cloud-rain' },
  95: { label: 'Thunderstorm', icon: 'cloud-lightning' },
  96: { label: 'Thunderstorm + hail', icon: 'cloud-lightning' },
  99: { label: 'Severe thunderstorm', icon: 'cloud-lightning' },
};

export function weatherInfo(code: number): { label: string; icon: string } {
  return WMO_CODE_MAP[code] ?? { label: 'Unknown', icon: 'cloud' };
}

export async function geocode(query: string): Promise<GeoLocation[]> {
  if (!query.trim()) return [];
  const res = await axios.get('https://nominatim.openstreetmap.org/search', {
    params: {
      q: query,
      format: 'json',
      addressdetails: 1,
      countrycodes: 'in',
      limit: 5,
    },
    headers: { 'Accept-Language': 'en' },
  });
  return res.data.map((d: any) => ({
    lat: parseFloat(d.lat),
    lon: parseFloat(d.lon),
    name: d.display_name?.split(',')[0] ?? d.name,
    state: d.address?.state,
    country: d.address?.country,
  }));
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const url = 'https://api.open-meteo.com/v1/forecast';
  const params = {
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,surface_pressure,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset',
    hourly: 'temperature_2m,precipitation',
    timezone: 'auto',
    forecast_days: 7,
  };
  const res = await axios.get(url, { params });
  const d = res.data;
  return {
    current: {
      temperature: d.current.temperature_2m,
      apparentTemperature: d.current.apparent_temperature,
      humidity: d.current.relative_humidity_2m,
      windSpeed: d.current.wind_speed_10m,
      pressure: d.current.surface_pressure,
      weatherCode: d.current.weather_code,
      isDay: d.current.is_day === 1,
      precipitation: d.current.precipitation,
    },
    daily: d.daily.time.map((t: string, i: number) => ({
      date: t,
      tempMax: d.daily.temperature_2m_max[i],
      tempMin: d.daily.temperature_2m_min[i],
      precipitation: d.daily.precipitation_sum[i],
      precipitationProbability: d.daily.precipitation_probability_max[i] ?? 0,
      weatherCode: d.daily.weather_code[i],
      windSpeedMax: d.daily.wind_speed_10m_max[i],
    })),
    hourly: d.hourly.time.slice(0, 168).map((t: string, i: number) => ({
      time: t,
      temp: d.hourly.temperature_2m[i],
      precip: d.hourly.precipitation[i],
    })),
    timezone: d.timezone,
  };
}

export function useWeather(location: GeoLocation | null) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    if (!location) return;
    setLoading(true);
    setError(null);
    try {
      const w = await fetchWeather(location.lat, location.lon);
      setData(w);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  }, [location]);

  useEffect(() => {
    if (location) refetch();
  }, [location, refetch]);

  return { data, loading, error, refetch };
}
