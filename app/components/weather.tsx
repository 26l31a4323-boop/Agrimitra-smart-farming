import { useActionQuery } from "@agent-native/core/client/hooks";

import type { Tri } from "../../shared/content";
import { useLang } from "@/lib/lang";

function sky(code: number): [string, Tri] {
  if (code === 0) return ["☀️", ["Clear", "నిర్మలం", "Clear sky"]];
  if (code <= 3) return ["⛅", ["Cloudy", "మేఘావృతం", "Mabbulu"]];
  if (code <= 48) return ["🌫️", ["Fog", "పొగమంచు", "Fog"]];
  if (code >= 95) return ["⛈️", ["Thunderstorm", "ఉరుములతో వర్షం", "Urumula varsham"]];
  return ["🌧️", ["Rain", "వర్షం", "Varsham"]];
}

export function WeatherReport({ place, compact }: { place: string; compact?: boolean }) {
  const { t, tr } = useLang();
  const query = useActionQuery("get-weather", { place });
  const data = query.data as any;
  if (query.isLoading) return <p>{t("loading")}</p>;
  if (query.isError)
    return <p role="alert" className="text-destructive">{tr(["Weather service is unavailable right now.", "వాతావరణ సేవ ప్రస్తుతం అందుబాటులో లేదు.", "Weather service ippudu available ledu."])}</p>;
  if (!data?.found)
    return <p>{tr(["Place not found. Try the nearest town or district name.", "ప్రదేశం దొరకలేదు. దగ్గరి పట్టణం లేదా జిల్లా పేరు ప్రయత్నించండి.", "Place dorakaledu. Daggari town leda district peru try cheyandi."])}</p>;

  const c = data.current;
  const [icon, condition] = sky(c.code);
  const advisories: Tri[] = [];
  const next = data.days.slice(0, 3);
  if (next.some((d: any) => d.rain >= 64.5)) advisories.push(["Heavy rain forecast in 3 days: clear drainage and delay spraying.", "3 రోజుల్లో భారీ వర్ష సూచన: నీరు పోయే దారి చూడండి, పిచికారీ వాయిదా వేయండి.", "3 rojullo heavy rain undochu: drainage clear cheyandi, spray postpone cheyandi."]);
  if (next.some((d: any) => d.max >= 40)) advisories.push(["Very hot days: irrigate in the morning or evening.", "తీవ్ర వేడి: ఉదయం లేదా సాయంత్రం నీరు పెట్టండి.", "Chaala vedi: morning leda evening neeru pettandi."]);
  if (next.some((d: any) => d.wind >= 40)) advisories.push(["Strong winds: avoid spraying and support tall crops.", "బలమైన గాలులు: పిచికారీ చేయకండి, ఎత్తైన పంటలకు ఆసరా ఇవ్వండి.", "Strong gaalulu: spray cheyakandi, etthaina pantalaki support ivvandi."]);

  const stats: [Tri, string][] = [
    [["Temperature", "ఉష్ణోగ్రత", "Temperature"], `${c.temperature}°C`],
    [["Rain now", "ప్రస్తుత వర్షం", "Ippudu varsham"], `${c.rain} mm`],
    [["Humidity", "తేమ", "Thema"], `${c.humidity}%`],
    [["Wind", "గాలి", "Gaali"], `${c.wind} km/h · ${["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(c.windDirection / 45) % 8]}`],
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-gradient-to-br from-green-900 to-green-700 p-6 text-white">
        <p className="text-lg font-semibold">{data.name}</p>
        <p className="mt-1 text-sm text-white/80">{c.time.replace("T", " ")} IST · {icon} {tr(condition)}</p>
        <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label[0]}>
              <dt className="text-sm text-white/70">{tr(label)}</dt>
              <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {!compact && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {data.days.map((d: any) => (
              <div key={d.date} className="rounded-2xl border bg-card p-3 text-center">
                <p className="text-sm font-medium">{d.date.slice(8)}/{d.date.slice(5, 7)}</p>
                <p className="text-3xl" aria-label={tr(sky(d.code)[1])}>{sky(d.code)[0]}</p>
                <p className="tabular-nums">{Math.round(d.max)}° / {Math.round(d.min)}°</p>
                <p className="text-sm text-muted-foreground">💧 {d.rain} mm · {d.rainChance}%</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-accent p-5 text-accent-foreground">
            <h2 className="font-semibold">{tr(["Weather alerts", "వాతావరణ హెచ్చరికలు", "Weather alerts"])}</h2>
            <p className="mt-1">{tr(["Official IMD warnings are not connected. Check them here:", "అధికారిక IMD హెచ్చరికలు కనెక్ట్ కాలేదు. ఇక్కడ చూడండి:", "Official IMD warnings connect avvaledu. Ikkada chudandi:"])}{" "}
              <a href="https://mausam.imd.gov.in" target="_blank" rel="noreferrer" className="underline">mausam.imd.gov.in</a>
            </p>
            {advisories.map((a) => <p key={a[0]} className="mt-2">⚠️ {tr(a)}</p>)}
          </div>
        </>
      )}
      <p className="text-xs text-muted-foreground">
        {t("source")}: <a href="https://open-meteo.com" target="_blank" rel="noreferrer" className="underline">Open-Meteo</a> forecast model
      </p>
    </div>
  );
}
