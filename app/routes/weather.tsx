import { useState } from "react";
import { useSearchParams } from "react-router";

import { PHOTO, Page, fieldClass } from "@/components/agri";
import { WeatherReport } from "@/components/weather";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";

export function meta() {
  return [{ title: "Weather – AgriMitra" }];
}

export default function Weather() {
  const { t, tr } = useLang();
  const [params, setParams] = useSearchParams();
  const place = params.get("place") ?? "Guntur";
  const [input, setInput] = useState(place);
  const label = tr(["Village or district (in English)", "ఊరు లేదా జిల్లా (ఇంగ్లీష్‌లో)", "Ooru leda district (English lo)"]);
  return (
    <Page title={t("weather")} intro={label} photo={PHOTO.field}>
      <form
        className="flex max-w-xl gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim().length > 1) setParams({ place: input.trim() });
        }}
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} aria-label={label} placeholder={label} className={fieldClass} />
        <Button type="submit" className="h-auto px-6">{tr(["Search", "వెతకండి", "Search"])}</Button>
      </form>
      <WeatherReport place={place} />
    </Page>
  );
}
