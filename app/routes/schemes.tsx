import { IconExternalLink } from "@tabler/icons-react";

import { COMPILED_ON, SCHEMES, type Tri } from "../../shared/content";
import { PHOTO, Page } from "@/components/agri";
import { useLang } from "@/lib/lang";

export function meta() {
  return [{ title: "Government schemes – AgriMitra" }];
}

const FIELDS: ["purpose" | "eligibility" | "benefits" | "documents", Tri][] = [
  ["purpose", ["Purpose", "ఉద్దేశ్యం", "Purpose"]],
  ["eligibility", ["Eligibility", "అర్హత", "Eligibility"]],
  ["benefits", ["Benefits", "ప్రయోజనాలు", "Benefits"]],
  ["documents", ["Required documents", "అవసరమైన పత్రాలు", "Kavalsina documents"]],
];

export default function Schemes() {
  const { t, tr } = useLang();
  return (
    <Page
      title={t("schemes")}
      intro={tr(["Rules change. Eligibility and benefits are not guaranteed; confirm on the official portal.", "నిబంధనలు మారవచ్చు. అర్హత, ప్రయోజనాలకు హామీ లేదు; అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి.", "Rules maarochu. Eligibility, benefits guarantee kaadu; official portal lo confirm cheskondi."])}
      photo={PHOTO.drone}
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {SCHEMES.map((s) => (
          <article key={s.id} className="flex flex-col rounded-3xl border bg-card p-6">
            <h2 className="font-display text-2xl font-semibold">{s.name}</h2>
            <dl className="mt-3 flex-1 space-y-3">
              {FIELDS.map(([key, label]) => (
                <div key={key}>
                  <dt className="text-sm font-semibold text-primary">{tr(label)}</dt>
                  <dd>{tr(s[key])}</dd>
                </div>
              ))}
            </dl>
            <a href={s.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">
              {tr(["Official application site", "అధికారిక దరఖాస్తు సైట్", "Official application site"])} <IconExternalLink size={16} />
            </a>
            <p className="mt-3 text-xs text-muted-foreground">
              {t("source")}: {s.source} · {t("updated")}: {COMPILED_ON} · {tr(["Not yet verified against the live portal", "ప్రత్యక్ష పోర్టల్‌తో ఇంకా సరిచూడలేదు", "Live portal tho inka verify cheyaledu"])}
            </p>
          </article>
        ))}
      </div>
    </Page>
  );
}
