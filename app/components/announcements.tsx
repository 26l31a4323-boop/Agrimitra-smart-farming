import { useActionQuery } from "@agent-native/core/client/hooks";
import { IconSpeakerphone } from "@tabler/icons-react";

import type { Tri } from "../../shared/content";
import { useLang } from "@/lib/lang";

export function Announcements() {
  const { t, tr } = useLang();
  const query = useActionQuery("list-community", {});
  return (
    <div className="rounded-2xl bg-accent p-5 text-accent-foreground">
      <h2 className="flex items-center gap-2 font-semibold">
        <IconSpeakerphone size={20} />
        {tr(["Important alerts", "ముఖ్యమైన ప్రకటనలు", "Important alerts"])}
      </h2>
      {query.isLoading && <p className="mt-2">{t("loading")}</p>}
      {query.isError && <p className="mt-2">{t("failed")}</p>}
      {(query.data as any)?.announcements.map((a: any) => (
        <div key={a.id} className="mt-3">
          <p className="font-medium">{tr([a.titleEn, a.titleTe, a.titleTg])}</p>
          <p className="text-sm">{tr([a.bodyEn, a.bodyTe, a.bodyTg])}</p>
        </div>
      ))}
    </div>
  );
}
