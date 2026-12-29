import { useActionMutation } from "@agent-native/core/client/hooks";
import { useState } from "react";

import { CROPS, type Tri } from "../../shared/content";
import { AiNotice, AnswerCard, PHOTO, Page, fieldClass, type Turn } from "@/components/agri";
import { Button } from "@/components/ui/button";
import { useLang, useSessionId } from "@/lib/lang";

export function meta() {
  return [{ title: "Fertilizer guidance – AgriMitra" }];
}

const STAGES: Tri[] = [
  ["Before sowing", "విత్తడానికి ముందు", "Sowing mundu"],
  ["Nursery / seedling", "నారు దశ", "Naaru stage"],
  ["Vegetative", "శాఖీయ దశ", "Vegetative"],
  ["Flowering", "పూత దశ", "Pootha stage"],
  ["Grain / fruit filling", "గింజ / కాయ దశ", "Ginja / kaya stage"],
];
const SOILS: Tri[] = [
  ["Not sure", "తెలియదు", "Teliyadu"],
  ["Black soil", "నల్లరేగడి", "Nalla regadi"],
  ["Red soil", "ఎర్ర నేల", "Erra nela"],
  ["Sandy loam", "ఇసుక గరప", "Sandy loam"],
  ["Clay", "బంకమట్టి", "Banka matti"],
  ["Alluvial", "ఒండ్రు", "Ondru nela"],
];

export default function Fertilizer() {
  const { lang, t, tr } = useLang();
  const sessionId = useSessionId();
  const ask = useActionMutation("ask-agrimitra");
  const [form, setForm] = useState({ crop: "rice", stage: "0", soil: "0", test: "", location: "" });
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <Page title={t("fertilizer")} intro={t("cropQ")} photo={PHOTO.machinery}>
      <AiNotice />
      <div className="rounded-2xl bg-accent p-5 text-accent-foreground">
        <h2 className="font-semibold">{tr(["Why test your soil?", "భూసార పరీక్ష ఎందుకు?", "Soil test enduku?"])}</h2>
        <p className="mt-1">{tr(["It shows what your field actually lacks, so you avoid wasting money and damaging soil with extra fertilizer. AgriMitra does not give chemical doses without verified evidence.", "మీ పొలంలో నిజంగా ఏ పోషకం తక్కువో తెలుస్తుంది. అనవసర ఎరువుల ఖర్చు, నేల నష్టం తగ్గుతాయి. నిర్ధారిత ఆధారం లేకుండా అగ్రిమిత్ర రసాయన మోతాదులు చెప్పదు.", "Mee polam lo nijanga emi takkuvo telustundi. Waste kharchu, nela damage taggutayi. Verified evidence lekunda AgriMitra chemical dose cheppadu."])}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <form
          className="h-fit space-y-4 rounded-3xl border bg-card p-6"
          onSubmit={(e) => {
            e.preventDefault();
            const crop = CROPS.find((c) => c.id === form.crop)!;
            ask.mutate({
              language: lang,
              sessionId,
              question: `Fertilizer guidance. Crop: ${crop.name[0]}. Stage: ${STAGES[+form.stage]![0]}. Soil: ${SOILS[+form.soil]![0]}. Soil test: ${form.test || "not available"}. Location: ${form.location}.`,
            });
          }}
        >
          <label className="block font-medium">{tr(["Crop", "పంట", "Panta"])}
            <select value={form.crop} onChange={set("crop")} className={`${fieldClass} mt-1`}>
              {CROPS.map((c) => <option key={c.id} value={c.id}>{tr(c.name)}</option>)}
            </select>
          </label>
          <label className="block font-medium">{tr(["Growth stage", "పెరుగుదల దశ", "Growth stage"])}
            <select value={form.stage} onChange={set("stage")} className={`${fieldClass} mt-1`}>
              {STAGES.map((s, i) => <option key={s[0]} value={i}>{tr(s)}</option>)}
            </select>
          </label>
          <label className="block font-medium">{tr(["Soil type", "నేల రకం", "Soil type"])}
            <select value={form.soil} onChange={set("soil")} className={`${fieldClass} mt-1`}>
              {SOILS.map((s, i) => <option key={s[0]} value={i}>{tr(s)}</option>)}
            </select>
          </label>
          <label className="block font-medium">{tr(["Soil test results (optional)", "భూసార పరీక్ష ఫలితాలు (ఐచ్ఛికం)", "Soil test results (optional)"])}
            <input value={form.test} onChange={set("test")} maxLength={300} placeholder="N, P, K, pH" className={`${fieldClass} mt-1`} />
          </label>
          <label className="block font-medium">{tr(["Village / district", "ఊరు / జిల్లా", "Ooru / district"])}
            <input required value={form.location} onChange={set("location")} maxLength={80} className={`${fieldClass} mt-1`} />
          </label>
          <Button type="submit" className="h-12 w-full" disabled={ask.isPending || !sessionId}>
            {ask.isPending ? t("processing") : tr(["Get guidance", "సూచనలు పొందండి", "Guidance pondandi"])}
          </Button>
        </form>
        <div aria-live="polite">
          {ask.isError && <p role="alert" className="text-destructive">{t("failed")}</p>}
          {ask.data && <AnswerCard turn={ask.data as Turn} />}
        </div>
      </div>
    </Page>
  );
}
