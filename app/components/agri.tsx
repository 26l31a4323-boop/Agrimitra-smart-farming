import { requestAgentSidebarOpen } from "@agent-native/core/client/agent-chat";
import { useAgentEngineConfigured } from "@agent-native/core/client/use-agent-engine-configured";
import { IconExternalLink, IconPlugConnected } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";

export const img = (id: number, width = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const PHOTO = {
  field: 38001109,
  farmer: 29039800,
  phone: 34967359,
  drone: 34182315,
  machinery: 38753512,
  crops: 11733070,
};

export const fieldClass =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function Page({
  title,
  intro,
  photo,
  children,
}: {
  title: string;
  intro?: string;
  photo: number;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="relative isolate overflow-hidden">
        <img
          src={img(photo)}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/95 via-green-900/80 to-green-900/40" />
        <div className="mx-auto max-w-6xl px-4 py-10 text-white sm:py-14">
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">
            {title}
          </h1>
          {intro && <p className="mt-2 max-w-2xl text-white/90">{intro}</p>}
        </div>
      </div>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">{children}</div>
    </>
  );
}

export function AiNotice() {
  const { t } = useLang();
  const { missing } = useAgentEngineConfigured();
  if (!missing) return null;
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300 bg-accent p-4 text-accent-foreground">
      <IconPlugConnected className="shrink-0" />
      <p className="min-w-52 flex-1">{t("needConnect")}</p>
      <Button onClick={() => requestAgentSidebarOpen()}>{t("connectAi")}</Button>
    </div>
  );
}

export interface Source {
  id: string;
  title: string;
  content: string;
  sourceName: string;
  sourceUrl: string;
  lastUpdated: string;
  reviewStatus: string;
}

export function SourceList({ sources }: { sources: Source[] }) {
  const { t } = useLang();
  const unique = [...new Map(sources.map((s) => [s.sourceUrl, s])).values()];
  return (
    <ul className="space-y-1">
      {unique.map((s) => (
        <li key={s.sourceUrl}>
          <a
            href={s.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4"
          >
            {s.sourceName} <IconExternalLink size={14} />
          </a>
          <span className="ml-2 text-xs text-muted-foreground">
            {t("updated")}: {s.lastUpdated}
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface Turn {
  id: string;
  question: string;
  answer: string;
  action: string;
  confidence: string;
  status: string;
  sources: Source[];
}

const label = "text-xs font-bold uppercase tracking-wider text-muted-foreground";

export function AnswerCard({ turn }: { turn: Turn }) {
  const { t } = useLang();
  const tone =
    turn.confidence === "high"
      ? "bg-primary text-primary-foreground"
      : turn.confidence === "moderate"
        ? "bg-accent text-accent-foreground"
        : "bg-muted text-muted-foreground";
  return (
    <div className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
      {turn.status === "ok" ? (
        <>
          <div>
            <p className={label}>{t("answer")}</p>
            <p className="mt-1 whitespace-pre-wrap leading-relaxed">
              {turn.answer}
            </p>
          </div>
          {turn.action && (
            <div>
              <p className={label}>{t("action")}</p>
              <p className="mt-1 whitespace-pre-wrap leading-relaxed">
                {turn.action}
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          <p className="font-medium text-destructive">{t("offline")}</p>
          {turn.sources.length > 0 && (
            <div>
              <p className={label}>{t("libraryMatches")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                {turn.sources.map((s) => (
                  <li key={s.id}>
                    <b>{s.title}.</b> {s.content}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
      <div>
        <p className={label}>{t("source")}</p>
        {turn.sources.length ? (
          <SourceList sources={turn.sources} />
        ) : (
          <p className="text-sm">—</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className={label}>{t("confidence")}</span>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${tone}`}>
          {t(
            turn.confidence === "high"
              ? "high"
              : turn.confidence === "moderate"
                ? "moderate"
                : "insufficient",
          )}
        </span>
      </div>
      {turn.sources.some((s) => s.reviewStatus !== "expert_reviewed") && (
        <p className="text-xs text-muted-foreground">{t("unreviewed")}</p>
      )}
    </div>
  );
}
