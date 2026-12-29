import { useActionQuery } from "@agent-native/core/client/hooks";
import { IconMicrophone } from "@tabler/icons-react";
import { Link } from "react-router";

import { CROPS, SCHEMES } from "../../shared/content";
import { PHOTO, Page, type Turn } from "@/components/agri";
import { Announcements } from "@/components/announcements";
import { WeatherReport } from "@/components/weather";
import { useLang, useSessionId } from "@/lib/lang";

export function meta() {
  return [{ title: "Dashboard – AgriMitra" }];
}

const card = "rounded-2xl border bg-card p-5";

export default function Dashboard() {
  const { lang, t, tr } = useLang();
  const sessionId = useSessionId();
  const history = useActionQuery("list-conversations", { sessionId }, { enabled: !!sessionId });
  const recent = ((history.data ?? []) as Turn[]).slice(-3).reverse();
  const language = { en: "English", te: "తెలుగు", tg: "Tenglish" }[lang];
  return (
    <Page title={t("welcome")} intro={`${tr(["Selected language", "ఎంచుకున్న భాష", "Selected language"])}: ${language}`} photo={PHOTO.field}>
      <Link to="/assistant" className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-green-900 to-green-700 p-6 text-white transition hover:-translate-y-0.5">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-amber-300 text-green-950"><IconMicrophone size={30} /></span>
        <span className="text-xl font-semibold">{t("talk")}</span>
      </Link>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="space-y-3">
          <Link to="/weather" className="font-semibold text-primary underline">{t("weather")} · Guntur</Link>
          <WeatherReport place="Guntur" compact />
        </section>
        <Announcements />
        <section className={card}>
          <h2 className="font-semibold">{t("crops")}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {CROPS.map((c) => (
              <Link key={c.id} to={`/crops?crop=${c.id}`} className="rounded-full bg-secondary px-4 py-2 hover:bg-accent">{c.emoji} {tr(c.name)}</Link>
            ))}
          </div>
        </section>
        <section className={card}>
          <h2 className="font-semibold">{t("schemes")}</h2>
          <ul className="mt-2 divide-y">
            {SCHEMES.map((s) => (
              <li key={s.id}><Link to="/schemes" className="block py-2 hover:text-primary">{s.name}</Link></li>
            ))}
          </ul>
        </section>
        <section className={`${card} lg:col-span-2`}>
          <h2 className="font-semibold">{t("history")}</h2>
          {recent.length ? (
            recent.map((r) => (
              <Link key={r.id} to="/assistant" className="mt-2 block rounded-xl bg-secondary p-3">{r.question}</Link>
            ))
          ) : (
            <p className="mt-2 text-muted-foreground">
              {history.isError ? t("failed") : <Link to="/assistant" className="underline">{t("askAi")}</Link>}
            </p>
          )}
        </section>
      </div>
    </Page>
  );
}
