import { useCallback, useEffect, useState } from "react";
import { SPOTS } from "@/data/spots";

export interface Weather {
  temperature: number;
  windSpeed: number;
  code: number;
  apparentTemperature: number;
  relativeHumidity: number | null;
  forecast: ForecastDay[];
}

export interface ForecastDay {
  date: string;
  day: string;
  emoji: string;
  minTemperature: number;
  maxTemperature: number;
}

export function useWeather(latitude: number, longitude: number) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const url =
        "https://api.open-meteo.com/v1/forecast" +
        `?latitude=${latitude}&longitude=${longitude}` +
        "&current=temperature_2m,weather_code,wind_speed_10m,apparent_temperature,relative_humidity_2m" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
        "&timezone=auto&forecast_days=3";
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();

      const forecast: ForecastDay[] = data.daily.time.map(
        (date: string, index: number) => ({
          date,
          day: new Date(date).toLocaleDateString("en-GB", {weekday: "short",}),
          emoji: getWeatherEmoji(data.daily.weather_code[index]),
          minTemperature: data.daily.temperature_2m_min[index],
          maxTemperature: data.daily.temperature_2m_max[index],
        })
      );

      setWeather({
        temperature: data.current.temperature_2m,
        windSpeed: data.current.wind_speed_10m,
        code: data.current.weather_code,
        apparentTemperature: data.current.apparent_temperature,
        relativeHumidity: data.current.relative_humidity_2m ?? null,
        forecast,
      });
    } catch {
      setError("Could not load the weather. Check your internet connection.");
    } finally {
      setLoading(false);
    }
  }, [latitude, longitude]);

  useEffect(() => {
    load();
  }, [load]);

  return { weather, loading, error, reload: load };
}

export function useSpotsWeather() {
  const [temperatures, setTemperatures] = useState<Record<string, number | null>>({});

  useEffect(() => {
    async function loadWeather() {
      try {
        const latitudes = SPOTS.map((spot) => spot.latitude).join(",");
        const longitudes = SPOTS.map((spot) => spot.longitude).join(",");

        const url =
          "https://api.open-meteo.com/v1/forecast" +
          `?latitude=${latitudes}&longitude=${longitudes}` +
          "&current=temperature_2m";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const results = Array.isArray(data) ? data : [data];

        const newTemperatures: Record<string, number | null> = {};

        results.forEach((item: any, index: number) => {
          const spot = SPOTS[index];

          if (spot) {
            newTemperatures[spot.id] = item.current?.temperature_2m ?? null;
          }
        });

        setTemperatures(newTemperatures);
      } catch (error) {
        console.log("Could not load list weather:", error);
      }
    }

    loadWeather();
  }, []);

  return temperatures;
}

// WMO weather codes used by Open-Meteo: https://open-meteo.com/en/docs
export function describeWeather(code: number): string {
  if (code === 0) return "☀️ Clear sky";
  if (code <= 3) return "⛅ Partly cloudy";
  if (code === 45 || code === 48) return "🌫️ Fog";
  if (code >= 51 && code <= 57) return "🌦️ Drizzle";
  if (code >= 61 && code <= 67) return "🌧️ Rain";
  if (code >= 71 && code <= 77) return "🌨️ Snow";
  if (code >= 80 && code <= 82) return "🌦️ Rain showers";
  if (code === 85 || code === 86) return "🌨️ Snow showers";
  if (code >= 95) return "⛈️ Thunderstorm";
  return "Unknown weather";
}

export function getWeatherEmoji(code: number): string {
  if (code === 0) return "☀️";
  if (code === 1 || code === 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌧️";
  if (code === 85 || code === 86) return "🌨️";
  if (code >= 95) return "⛈️";

  return "🌡️";
}