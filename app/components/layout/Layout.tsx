import { HeaderActionsProvider } from "@agent-native/toolkit/app-shell";
import { AgentSidebar } from "@agent-native/toolkit/app/chat";
import { IconMenu2, IconPlant2, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";

import type { Lang } from "../../../shared/content";
import { LangProvider, useLang } from "@/lib/lang";
import { TAB_ID } from "@/lib/tab-id";

const NAV = [
  ["/", "home"],
  ["/dashboard", "dashboard"],
  ["/assistant", "assistant"],
  ["/crops", "crops"],
  ["/disease", "disease"],
  ["/weather", "weather"],
  ["/fertilizer", "fertilizer"],
  ["/schemes", "schemes"],
  ["/community", "community"],
] as const;

const LANGS: [Lang, string][] = [
  ["en", "English"],
  ["te", "తెలుగు"],
  ["tg", "Tenglish"],
];

function Shell({ children }: { children: React.ReactNode }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const links = NAV.map(([to, key]) => (
    <NavLink
      key={to}
      to={to}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        `whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${isActive ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`
      }
    >
      {t(key)}
    </NavLink>
  ));
  return (
    <div
      lang={lang === "te" ? "te" : "en"}
      className="flex h-full w-full flex-col overflow-hidden bg-background text-foreground"
    >
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 px-4 py-2">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-green-800 to-lime-600 text-white">
              <IconPlant2 />
            </span>
            <span className="font-display text-xl font-semibold">AgriMitra</span>
          </Link>
          <div className="ml-auto flex rounded-full bg-secondary p-1">
            {LANGS.map(([code, name]) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`min-h-9 rounded-full px-3 text-sm font-medium ${lang === code ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}
              >
                {name}
              </button>
            ))}
          </div>
          <button
            className="grid size-11 place-items-center rounded-xl border xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <IconX /> : <IconMenu2 />}
          </button>
          <nav className="hidden w-full flex-wrap gap-1 pt-2 xl:flex">
            {links}
          </nav>
          {open && (
            <nav className="grid w-full grid-cols-2 gap-1 pt-2 xl:hidden">
              {links}
            </nav>
          )}
        </div>
      </header>
      <main className="agent-native-app-main min-w-0 flex-1 overflow-y-auto overscroll-contain">
        {children}
        <footer className="bg-green-950 px-4 py-10 text-center text-green-50">
          <p className="font-display text-lg">{t("footer1")}</p>
          <p className="mt-1 text-sm text-amber-200">{t("footer2")}</p>
          <p className="mt-4 text-sm">Kisan Call Centre: 1800-180-1551</p>
        </footer>
      </main>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <HeaderActionsProvider>
      <LangProvider>
        <div className="h-screen w-full overflow-hidden">
          <AgentSidebar
            position="right"
            defaultOpen={false}
            storageKey="agrimitra"
            browserTabId={TAB_ID}
          >
            <Shell>{children}</Shell>
          </AgentSidebar>
        </div>
      </LangProvider>
    </HeaderActionsProvider>
  );
}
