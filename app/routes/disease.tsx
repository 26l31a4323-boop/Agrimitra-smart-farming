import { useActionMutation } from "@agent-native/core/client/hooks";
import { IconAlertTriangle, IconUpload } from "@tabler/icons-react";
import { useState } from "react";

import { CROPS, type Tri } from "../../shared/content";
import { AiNotice, PHOTO, Page, SourceList, fieldClass } from "@/components/agri";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";

export function meta() {
  return [{ title: "Crop disease support – AgriMitra" }];
}

async function toJpeg(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width * scale;
  canvas.height = bitmap.height * scale;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.85);
}

const T = {
  upload: ["Upload or take a crop photo", "పంట ఫోటో అప్‌లోడ్ చేయండి లేదా తీయండి", "Crop photo upload cheyandi leda teeyandi"],
  analyse: ["Analyse photo", "ఫోటోను విశ్లేషించండి", "Photo analyse cheyandi"],
  symptoms: ["Visible symptoms", "కనిపించే లక్షణాలు", "Kanipinche lakshanalu"],
  causes: ["Possible causes (not confirmed)", "సాధ్యమైన కారణాలు (నిర్ధారణ కాదు)", "Possible causes (confirm kaadu)"],
  next: ["Next steps", "తదుపరి చర్యలు", "Next steps"],
  limit: ["A photo alone cannot confirm a disease. Show the plant to a KVK scientist or agriculture officer before treating.", "ఫోటోతో మాత్రమే తెగులు నిర్ధారించలేము. మందు వాడే ముందు KVK శాస్త్రవేత్త లేదా వ్యవసాయ అధికారికి మొక్క చూపించండి.", "Photo tho matrame tegulu confirm cheyalemu. Mandu vaade mundu KVK scientist leda officer ki mokka chupinchandi."],
  notPlant: ["This does not look like a crop photo. Try a clear close-up of the leaf.", "ఇది పంట ఫోటోలా లేదు. ఆకును దగ్గరగా స్పష్టంగా తీయండి.", "Idi crop photo la ledu. Aaku ni close ga clear ga teeyandi."],
  bad: ["Could not read this image. Try a JPG or PNG.", "ఈ చిత్రం చదవలేకపోయాము. JPG లేదా PNG ప్రయత్నించండి.", "Ee image read cheyalekapoyam. JPG leda PNG try cheyandi."],
} satisfies Record<string, Tri>;

export default function Disease() {
  const { lang, t, tr } = useLang();
  const [preview, setPreview] = useState("");
  const [crop, setCrop] = useState(CROPS[0]!.id);
  const [bad, setBad] = useState(false);
  const analyse = useActionMutation("analyze-crop-photo");
  const result = analyse.data as
    | {
        status: string;
        isPlant?: boolean;
        symptoms?: string[];
        possibleCauses?: string[];
        nextSteps?: string[];
        limitations?: string;
        sources: any[];
      }
    | undefined;

  return (
    <Page title={t("disease")} intro={tr(T.upload)} photo={PHOTO.crops}>
      <AiNotice />
      <div className="flex gap-3 rounded-2xl bg-accent p-4 text-accent-foreground">
        <IconAlertTriangle className="shrink-0" />
        <p>{tr(T.limit)}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <label className="grid min-h-64 cursor-pointer place-items-center overflow-hidden rounded-3xl border-2 border-dashed border-primary/40 bg-card text-center focus-within:ring-2 focus-within:ring-ring">
            {preview ? (
              <img src={preview} alt="" className="max-h-96 w-full object-contain" />
            ) : (
              <span className="p-6"><IconUpload className="mx-auto mb-2 text-primary" size={40} />{tr(T.upload)}</span>
            )}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                analyse.reset();
                try {
                  setPreview(await toJpeg(file));
                  setBad(false);
                } catch {
                  setBad(true);
                }
              }}
            />
          </label>
          {bad && <p role="alert" className="text-destructive">{tr(T.bad)}</p>}
          <select value={crop} onChange={(e) => setCrop(e.target.value)} className={fieldClass} aria-label={t("crops")}>
            {CROPS.map((c) => <option key={c.id} value={c.id}>{tr(c.name)}</option>)}
          </select>
          <Button
            className="h-12 w-full"
            disabled={!preview || analyse.isPending}
            onClick={() => analyse.mutate({ image: preview.split(",")[1]!, crop, language: lang })}
          >
            {analyse.isPending ? t("processing") : tr(T.analyse)}
          </Button>
        </div>
        <div className="space-y-4" aria-live="polite">
          {analyse.isError && <p role="alert" className="text-destructive">{t("failed")}</p>}
          {result?.status === "unavailable" && <p className="rounded-2xl border p-4 font-medium text-destructive">{t("offline")}</p>}
          {result?.status === "ok" && !result.isPlant && <p className="rounded-2xl border p-4">{tr(T.notPlant)}</p>}
          {result?.status === "ok" && result.isPlant && (
            <div className="space-y-4 rounded-2xl border bg-card p-5">
              {([[T.symptoms, result.symptoms], [T.causes, result.possibleCauses], [T.next, result.nextSteps]] as const).map(([title, list]) => (
                <div key={title[0]}>
                  <h2 className="font-semibold text-primary">{tr(title)}</h2>
                  <ul className="mt-1 list-disc pl-5">{list?.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
              <p className="text-sm text-muted-foreground">{result.limitations}</p>
            </div>
          )}
          {result && result.sources.length > 0 && (
            <div className="rounded-2xl bg-secondary p-4"><p className="mb-1 font-semibold">{t("source")}</p><SourceList sources={result.sources} /></div>
          )}
        </div>
      </div>
    </Page>
  );
}
