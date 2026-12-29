import { defineAction, fail } from "@agent-native/core/action";
import { z } from "zod";

async function getJson(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(12_000) }).catch(
    () => null,
  );
  if (!res?.ok)
    fail("Weather service is unavailable right now.", { statusCode: 502 });
  return res.json();
}

export default defineAction({
  description:
    "Current weather and 7-day forecast for an Indian village, town or district (Open-Meteo).",
  schema: z.object({ place: z.string().min(2).max(80) }),
  http: { method: "GET" },
  run: async ({ place }) => {
    const geo = await getJson(
      `https://geocoding-api.open-meteo.com/v1/search?count=1&countryCode=IN&name=${encodeURIComponent(place.trim())}`,
    );
    const hit = geo.results?.[0];
    if (!hit) return { found: false as const };
    const data = await getJson(
      `https://api.open-meteo.com/v1/forecast?latitude=${hit.latitude}&longitude=${hit.longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,wind_direction_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FKolkata&forecast_days=7`,
    );
    const d = data.daily;
    return {
      found: true as const,
      name: [hit.name, hit.admin2, hit.admin1].filter(Boolean).join(", "),
      current: {
        time: data.current.time as string,
        temperature: data.current.temperature_2m as number,
        humidity: data.current.relative_humidity_2m as number,
        rain: data.current.precipitation as number,
        wind: data.current.wind_speed_10m as number,
        windDirection: data.current.wind_direction_10m as number,
        code: data.current.weather_code as number,
      },
      days: (d.time as string[]).map((date, i) => ({
        date,
        code: d.weather_code[i] as number,
        max: d.temperature_2m_max[i] as number,
        min: d.temperature_2m_min[i] as number,
        rain: d.precipitation_sum[i] as number,
        rainChance: d.precipitation_probability_max[i] as number,
        wind: d.wind_speed_10m_max[i] as number,
      })),
    };
  },
});
