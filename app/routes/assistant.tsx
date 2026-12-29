import {
  useActionMutation,
  useActionQuery,
} from "@agent-native/core/client/hooks";
import {
  IconMicrophone,
  IconPlayerStop,
  IconRepeat,
  IconSend,
  IconTrash,
  IconVolume,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";

import type { Tri } from "../../shared/content";
import { AiNotice, AnswerCard, PHOTO, Page, fieldClass, type Turn } from "@/components/agri";
import { Button } from "@/components/ui/button";
import { useLang, useSessionId } from "@/lib/lang";

export function meta() {
  return [{ title: "AgriMitra AI Assistant" }];
}

const EXAMPLES: Tri[] = [
  ["My rice leaves are turning yellow. What should I do?", "నా వరి పంటలో ఆకులు పసుపు రంగుకు మారుతున్నాయి. ఏం చేయాలి?", "Na vari pantalo aakulu yellow ga marutunnayi. Em cheyyali?"],
  ["There are insects in my crop. What should I do?", "నా పంటలో పురుగులు ఉన్నాయి. ఏం చేయాలి?", "Na panta lo purugulu unnayi. Em cheyyali?"],
  ["What documents do I need for PM-KISAN?", "పీఎం కిసాన్‌కు ఏ పత్రాలు కావాలి?", "PM-KISAN ki ye documents kavali?"],
];

export default function Assistant() {
  const { lang, t, tr } = useLang();
  const sessionId = useSessionId();
  const [params] = useSearchParams();
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState("");
  const recognition = useRef<any>(null);
  const bottom = useRef<HTMLDivElement>(null);

  const history = useActionQuery(
    "list-conversations",
    { sessionId },
    { enabled: !!sessionId },
  );
  const askAi = useActionMutation("ask-agrimitra");
  const clear = useActionMutation("delete-conversations", { method: "DELETE" });
  const turns = (history.data ?? []) as Turn[];

  useEffect(() => {
    const q = params.get("q");
    if (q) setText(q);
  }, [params]);

  useEffect(
    () => () => {
      window.speechSynthesis?.cancel();
      recognition.current?.abort();
    },
    [],
  );

  const stop = () => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  };

  const speak = (turn: Turn) => {
    const synth = window.speechSynthesis;
    if (!synth) return setNotice(t("noVoice"));
    stop();
    const utterance = new SpeechSynthesisUtterance(
      turn.status === "ok" ? `${turn.answer} ${turn.action}` : t("offline"),
    );
    utterance.lang = lang === "te" ? "te-IN" : "en-IN";
    const voices = synth.getVoices();
    const prefix = lang === "te" ? "te" : "en";
    const voice =
      voices.find((v) => v.lang === utterance.lang) ??
      voices.find((v) => v.lang.startsWith(prefix));
    if (voice) utterance.voice = voice;
    else if (voices.length && lang === "te") setNotice(t("noVoice"));
    utterance.rate = 0.95;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = utterance.onerror = () => setSpeaking(false);
    synth.speak(utterance);
  };

  const submit = (question: string) => {
    if (question.trim().length < 2 || !sessionId || askAi.isPending) return;
    stop();
    setNotice("");
    setText("");
    askAi.mutate(
      { question: question.trim(), language: lang, sessionId },
      {
        onSuccess: (turn) => {
          speak(turn as Turn);
          setTimeout(() => bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" }), 300);
        },
        onError: () => {
          setText(question);
          setNotice(t("failed"));
        },
      },
    );
  };

  const toggleMic = () => {
    if (listening) return recognition.current?.stop();
    const Recognition =
      (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;
    if (!Recognition) return setNotice(t("noSpeech"));
    stop();
    setNotice("");
    const r = new Recognition();
    r.lang = lang === "te" ? "te-IN" : "en-IN";
    r.interimResults = true;
    let finalText = "";
    r.onresult = (event: any) => {
      const results = Array.from(event.results as ArrayLike<any>);
      const heard = results.map((x) => x[0].transcript).join(" ");
      setText(heard);
      if (results.every((x) => x.isFinal)) finalText = heard;
    };
    r.onerror = (event: any) =>
      setNotice(
        ["not-allowed", "service-not-allowed"].includes(event.error)
          ? t("micDenied")
          : t("micError"),
      );
    r.onend = () => {
      setListening(false);
      if (finalText) submit(finalText);
    };
    recognition.current = r;
    try {
      r.start();
      setListening(true);
    } catch {
      setNotice(t("micError"));
    }
  };

  const state = listening
    ? t("listening")
    : askAi.isPending
      ? t("processing")
      : speaking
        ? t("speaking")
        : t("tapMic");

  return (
    <Page title="AgriMitra AI Assistant" intro={t("cropQ")} photo={PHOTO.phone}>
      <AiNotice />
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <div className="h-fit space-y-4 rounded-3xl bg-gradient-to-b from-green-950 to-green-800 p-6 text-center text-white lg:sticky lg:top-4">
          <div className="relative mx-auto grid size-44 place-items-center">
            {listening && <span className="absolute inset-4 animate-ping rounded-full bg-lime-300/50" />}
            <button
              onClick={toggleMic}
              disabled={askAi.isPending}
              aria-label={t("tapMic")}
              aria-pressed={listening}
              className={`relative grid size-32 place-items-center rounded-full text-green-950 shadow-xl transition hover:scale-105 disabled:opacity-60 ${listening ? "bg-lime-300" : "bg-amber-300"}`}
            >
              <IconMicrophone size={56} />
            </button>
          </div>
          <div className="flex h-10 items-center justify-center gap-1" aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => (
              <span
                key={i}
                className={`w-1.5 rounded-full bg-lime-300 ${speaking ? "h-8 animate-pulse" : "h-2 opacity-40"}`}
                style={speaking ? { animationDelay: `${(i % 5) * 120}ms`, height: `${12 + ((i * 7) % 24)}px` } : undefined}
              />
            ))}
          </div>
          <p role="status" className="text-lg font-semibold">{state}</p>
          {notice && <p role="alert" className="rounded-xl bg-amber-100 p-3 text-sm text-green-950">{notice}</p>}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="secondary" onClick={stop} disabled={!speaking}>
              <IconPlayerStop size={18} /> {t("stop")}
            </Button>
            <Button variant="secondary" onClick={() => speak(turns[turns.length - 1]!)} disabled={!turns.length}>
              <IconRepeat size={18} /> {t("repeat")}
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold">{t("history")}</h2>
            {turns.length > 0 && (
              <Button variant="ghost" onClick={() => { stop(); clear.mutate({ sessionId }); }}>
                <IconTrash size={16} /> {t("clear")}
              </Button>
            )}
          </div>
          {history.isLoading && <p>{t("loading")}</p>}
          {history.isError && <p role="alert" className="text-destructive">{t("failed")}</p>}
          {!turns.length && !askAi.isPending && (
            <div className="space-y-2">
              {EXAMPLES.map((q) => (
                <button key={q[0]} onClick={() => submit(tr(q))} className="block w-full rounded-2xl border bg-card p-4 text-left hover:border-primary">
                  {tr(q)}
                </button>
              ))}
            </div>
          )}
          {turns.map((turn) => (
            <div key={turn.id} className="space-y-2">
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-primary-foreground">{turn.question}</p>
              <AnswerCard turn={turn} />
              <Button variant="ghost" size="sm" onClick={() => speak(turn)}>
                <IconVolume size={16} /> {t("listen")}
              </Button>
            </div>
          ))}
          {askAi.isPending && (
            <p className="animate-pulse rounded-2xl bg-secondary p-4">{t("processing")}</p>
          )}
          <form
            onSubmit={(e) => { e.preventDefault(); submit(text); }}
            className="flex gap-2"
          >
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("typeHere")} aria-label={t("typeHere")} maxLength={1500} className={fieldClass} />
            <Button type="submit" className="h-auto px-5" disabled={askAi.isPending || !text.trim()}>
              <IconSend size={18} /> <span className="sr-only sm:not-sr-only">{t("send")}</span>
            </Button>
          </form>
          <div ref={bottom} />
        </div>
      </div>
    </Page>
  );
}
