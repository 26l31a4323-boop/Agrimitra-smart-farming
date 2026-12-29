import {
  IconBuildingBank,
  IconCloudRain,
  IconFlask,
  IconLeaf,
  IconMicrophone,
  IconPlant,
  IconShieldCheck,
  IconUsersGroup,
} from "@tabler/icons-react";
import { Link } from "react-router";

import type { Tri } from "../../shared/content";
import { PHOTO, img } from "@/components/agri";
import { useLang } from "@/lib/lang";

export function meta() {
  return [
    { title: "AgriMitra – Growing Smarter, Farming Better" },
    { name: "description", content: "AI-powered farming assistant for Indian farmers" },
  ];
}

const CARDS: [string, typeof IconLeaf, number, Tri, Tri][] = [
  ["/assistant", IconMicrophone, PHOTO.phone, ["AI Voice Assistant", "AI వాయిస్ సహాయకుడు", "AI Voice Assistant"], ["Speak in Telugu, English or Tenglish.", "తెలుగు, ఇంగ్లీష్ లేదా టెంగ్లిష్‌లో మాట్లాడండి.", "Telugu, English leda Tenglish lo maatladandi."]],
  ["/crops", IconPlant, PHOTO.farmer, ["Smart Crop Guidance", "పంట మార్గదర్శకత్వం", "Smart Crop Guidance"], ["Soil, water, growth stages and harvest.", "నేల, నీరు, దశలు, కోత.", "Soil, water, stages, harvest."]],
  ["/disease", IconLeaf, PHOTO.crops, ["Crop Disease Support", "పంట తెగుళ్ల సహాయం", "Crop Disease Support"], ["Upload a photo to see possible causes.", "ఫోటో పెట్టి సాధ్యమైన కారణాలు తెలుసుకోండి.", "Photo upload chesi possible causes chudandi."]],
  ["/weather", IconCloudRain, PHOTO.field, ["Weather Updates", "వాతావరణ సమాచారం", "Weather Updates"], ["Live forecast for your village or district.", "మీ ఊరు లేదా జిల్లా తాజా అంచనా.", "Mee ooru leda district live forecast."]],
  ["/fertilizer", IconFlask, PHOTO.machinery, ["Fertilizer Guidance", "ఎరువుల మార్గదర్శకత్వం", "Fertilizer Guidance"], ["Soil-test first, safe crop care.", "ముందు భూసార పరీక్ష, సురక్షిత సస్యరక్షణ.", "Mundu soil test, safe crop care."]],
  ["/schemes", IconBuildingBank, PHOTO.drone, ["Government Schemes", "ప్రభుత్వ పథకాలు", "Government Schemes"], ["PM-KISAN, crop insurance, KCC and more.", "పీఎం కిసాన్, పంట బీమా, KCC మొదలైనవి.", "PM-KISAN, crop insurance, KCC inka."]],
  ["/community", IconUsersGroup, PHOTO.farmer, ["Farmer Cooperation", "రైతు సహకారం", "Rythu Sahakaram"], ["Discuss, share and find support.", "చర్చించండి, పంచుకోండి, సహాయం పొందండి.", "Charchinchandi, share cheyandi, help pondandi."]],
];

const NODES: [number, number][] = [[40, 40], [160, 20], [280, 60], [90, 130], [220, 140], [320, 180], [50, 210], [180, 230]];
const LINKS: [number, number][] = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [4, 5], [3, 6], [6, 7], [4, 7], [2, 5]];

export default function HomeRoute() {
  const { t, tr } = useLang();
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={img(PHOTO.field, 2000)} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/95 via-green-950/70 to-green-900/20" />
        <div className="mx-auto max-w-6xl px-4 py-20 text-white animate-in fade-in slide-in-from-bottom-4 duration-700 sm:py-28">
          <p className="inline-block rounded-full bg-amber-200 px-4 py-1.5 text-sm font-semibold text-green-950">{t("welcome")}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-6xl">{t("heroTitle")}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/90">{t("heroSub")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/assistant" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-4 font-semibold text-green-950 transition-transform hover:-translate-y-0.5">
              <IconMicrophone /> {t("talk")}
            </Link>
            <a href="#solutions" className="rounded-full border border-white/60 px-6 py-4 font-semibold backdrop-blur hover:bg-white/10">{t("explore")}</a>
          </div>
        </div>
      </section>

      <section id="solutions" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-3xl font-semibold">{t("solutions")}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(([to, Icon, photo, title, body]) => (
            <Link key={to} to={to} className={`group overflow-hidden rounded-3xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${to === "/assistant" ? "sm:col-span-2" : ""}`}>
              <img src={img(photo, 700)} alt="" loading="lazy" className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="relative bg-card p-5">
                <Icon className="text-primary" />
                <h3 className="mt-2 text-lg font-semibold">{tr(title)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tr(body)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-green-950 to-green-800 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <IconShieldCheck size={40} className="text-amber-300" />
            <h2 className="mt-3 font-display text-3xl font-semibold">{t("trustTitle")}</h2>
            <p className="mt-3 text-white/85">{t("trustBody")}</p>
          </div>
          <svg viewBox="0 0 360 260" className="w-full" aria-hidden="true">
            {LINKS.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={NODES[a]![0]} y1={NODES[a]![1]} x2={NODES[b]![0]} y2={NODES[b]![1]} className="stroke-lime-300/50" strokeWidth="1.5" />
            ))}
            {NODES.map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={i === 4 ? 26 : 16} className={i === 4 ? "fill-amber-300" : "fill-green-700 stroke-lime-300"} />
                <text x={x} y={y + 5} textAnchor="middle" fontSize={i === 4 ? 16 : 13} className={i === 4 ? "fill-green-950 font-bold" : ""}>
                  {["🌾", "🌦️", "🛰️", "🌱", "AI", "💧", "🚜", "🧪"][i]}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </section>
    </>
  );
}
