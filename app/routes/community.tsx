import {
  useActionMutation,
  useActionQuery,
} from "@agent-native/core/client/hooks";
import { IconPhone } from "@tabler/icons-react";
import { useState } from "react";

import type { Tri } from "../../shared/content";
import { PHOTO, Page, fieldClass } from "@/components/agri";
import { Announcements } from "@/components/announcements";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";

export function meta() {
  return [{ title: "Farmer cooperation – AgriMitra" }];
}

const NAME: Tri = ["Your name", "మీ పేరు", "Mee peru"];
const CONTACTS: [Tri, string][] = [
  [["Kisan Call Centre", "కిసాన్ కాల్ సెంటర్", "Kisan Call Centre"], "1800-180-1551"],
  [["PM-KISAN helpline", "పీఎం కిసాన్ హెల్ప్‌లైన్", "PM-KISAN helpline"], "155261"],
  [["Crop insurance helpline", "పంట బీమా హెల్ప్‌లైన్", "Crop insurance helpline"], "14447"],
];

function Post({ post }: { post: any }) {
  const { t, tr } = useLang();
  const reply = useActionMutation("create-reply");
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  return (
    <article className="rounded-2xl border bg-card p-5">
      <p className="font-semibold">{post.author} <span className="text-sm font-normal text-muted-foreground">{post.village}</span></p>
      <p className="mt-1 whitespace-pre-wrap">{post.body}</p>
      {post.replies.map((r: any) => (
        <p key={r.id} className="mt-3 border-l-4 border-primary/30 pl-3"><b>{r.author}:</b> {r.body}</p>
      ))}
      <form
        className="mt-3 flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          reply.mutate({ postId: post.id, author, body }, { onSuccess: () => setBody("") });
        }}
      >
        <input required value={author} onChange={(e) => setAuthor(e.target.value)} placeholder={tr(NAME)} aria-label={tr(NAME)} className={`${fieldClass} sm:w-40`} />
        <input required value={body} onChange={(e) => setBody(e.target.value)} placeholder={tr(["Write a reply", "జవాబు రాయండి", "Reply raayandi"])} aria-label={tr(["Reply", "జవాబు", "Reply"])} className={`${fieldClass} min-w-40 flex-1`} />
        <Button type="submit" variant="outline" className="h-auto" disabled={reply.isPending}>{t("send")}</Button>
      </form>
      {reply.isError && <p role="alert" className="mt-2 text-destructive">{t("failed")}</p>}
    </article>
  );
}

export default function Community() {
  const { t, tr } = useLang();
  const data = useActionQuery("list-community", {});
  const create = useActionMutation("create-post");
  const [form, setForm] = useState({ author: "", village: "", body: "" });
  const share: Tri = ["Ask a question or share farming knowledge", "ప్రశ్న అడగండి లేదా సాగు అనుభవం పంచుకోండి", "Question adagandi leda farming experience share cheyandi"];
  return (
    <Page title={t("community")} intro={tr(share)} photo={PHOTO.farmer}>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <form
            className="space-y-3 rounded-2xl bg-secondary p-5"
            onSubmit={(e) => {
              e.preventDefault();
              create.mutate(form, { onSuccess: () => setForm({ ...form, body: "" }) });
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input required value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} placeholder={tr(NAME)} aria-label={tr(NAME)} className={fieldClass} />
              <input value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })} placeholder={tr(["Village", "ఊరు", "Ooru"])} aria-label={tr(["Village", "ఊరు", "Ooru"])} className={fieldClass} />
            </div>
            <textarea required minLength={3} rows={3} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder={tr(share)} aria-label={tr(share)} className={fieldClass} />
            <Button type="submit" disabled={create.isPending}>{tr(["Post", "పోస్ట్ చేయండి", "Post cheyandi"])}</Button>
            {create.isError && <p role="alert" className="text-destructive">{t("failed")}</p>}
          </form>
          {data.isLoading && <p>{t("loading")}</p>}
          {data.isError && <p role="alert" className="text-destructive">{t("failed")}</p>}
          {(data.data as any)?.posts.map((p: any) => <Post key={p.id} post={p} />)}
        </div>
        <aside className="space-y-4">
          <Announcements />
          <div className="rounded-2xl border bg-card p-5">
            <h2 className="font-semibold">{tr(["Cooperative societies", "సహకార సంఘాలు", "Cooperative societies"])}</h2>
            <p className="mt-2 text-sm">{tr(["Primary Agricultural Credit Societies (PACS) offer crop loans and inputs to members. Ask your village or mandal office how to join.", "ప్రాథమిక వ్యవసాయ సహకార పరపతి సంఘాలు (PACS) సభ్యులకు పంట రుణాలు, ఉపకరణాలు అందిస్తాయి. చేరడానికి గ్రామ/మండల కార్యాలయంలో అడగండి.", "PACS members ki crop loans, inputs istayi. Join avvadaniki village/mandal office lo adagandi."])}</p>
            <a href="https://cooperation.gov.in" target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-primary underline">Ministry of Cooperation</a>
          </div>
          <div className="rounded-2xl border bg-card p-5">
            <h2 className="font-semibold">{tr(["Support contacts", "సహాయ సంప్రదింపులు", "Support contacts"])}</h2>
            {CONTACTS.map(([label, phone]) => (
              <a key={phone} href={`tel:${phone}`} className="mt-3 flex items-center gap-3 rounded-xl bg-secondary p-3">
                <IconPhone className="text-primary" />
                <span><span className="block text-sm">{tr(label)}</span><b>{phone}</b></span>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </Page>
  );
}
