import { IconMicrophone } from "@tabler/icons-react";
import { Link, useSearchParams } from "react-router";

import { COMPILED_ON, CROPS, CROP_FIELDS, type Tri } from "../../shared/content";
import { PHOTO, Page } from "@/components/agri";
import { useLang } from "@/lib/lang";

export function meta() {
  return [{ title: "Crop guidance – AgriMitra" }];
}

const LABELS: Record<(typeof CROP_FIELDS)[number], Tri> = {
  basic: ["Basic information", "ప్రాథమిక సమాచారం", "Basic information"],
  conditions: ["Growing conditions", "సాగు పరిస్థితులు", "Saagu conditions"],
  soil: ["Soil requirements", "నేల అవసరాలు", "Nela requirements"],
  water: ["Water management", "నీటి యాజమాన్యం", "Neeti management"],
  stages: ["Growth stages", "పెరుగుదల దశలు", "Growth stages"],
  problems: ["Common problems", "సాధారణ సమస్యలు", "Common problems"],
  nutrients: ["Nutrient guidance", "పోషక సూచనలు", "Nutrient guidance"],
  harvest: ["Harvesting", "కోత", "Kotha (Harvest)"],
};

export default function Crops() {
  const { t, tr } = useLang();
  const [params, setParams] = useSearchParams();
  const crop = CROPS.find((c) => c.id === params.get("crop")) ?? CROPS[0]!;
  return (
    <Page title={t("crops")} intro={t("cropQ")} photo={PHOTO.farmer}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {CROPS.map((c) => (
          <button
            key={c.id}
            onClick={() => setParams({ crop: c.id }, { replace: true })}
            aria-pressed={c.id === crop.id}
            className={`rounded-2xl border p-3 text-center transition ${c.id === crop.id ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"}`}
          >
            <span className="block text-3xl">{c.emoji}</span>
            <span className="text-sm font-medium">{tr(c.name)}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {CROP_FIELDS.map((field) => (
          <section key={field} className="rounded-2xl border bg-card p-5">
            <h2 className="font-semibold text-primary">{tr(LABELS[field])}</h2>
            <p className="mt-2 leading-relaxed">{tr(crop.info[field])}</p>
          </section>
        ))}
      </div>
      <div className="rounded-2xl bg-secondary p-5">
        <p className="text-sm">
          {t("source")}:{" "}
          <a href={crop.source.url} target="_blank" rel="noreferrer" className="font-medium text-primary underline">{crop.source.name}</a>
          {" · "}{t("updated")}: {COMPILED_ON}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{t("unreviewed")}</p>
        <Link to={`/assistant?q=${encodeURIComponent(`${tr(crop.name)}: `)}`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">
          <IconMicrophone size={18} /> {t("askAi")}
        </Link>
      </div>
    </Page>
  );
}
