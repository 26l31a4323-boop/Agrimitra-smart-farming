import { createContext, useContext, useEffect, useState } from "react";

import { pick, type Lang, type Tri } from "../../shared/content";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("agrimitra-lang");
    if (saved === "te" || saved === "tg") set(saved);
  }, []);
  const setLang = (l: Lang) => {
    localStorage.setItem("agrimitra-lang", l);
    window.speechSynthesis?.cancel();
    set(l);
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const { lang, setLang } = useContext(Ctx);
  const tr = (t: Tri) => pick(t, lang);
  return { lang, setLang, tr, t: (k: keyof typeof S) => pick(S[k], lang) };
}

export function useSessionId() {
  const [id, setId] = useState("");
  useEffect(() => {
    let value = localStorage.getItem("agrimitra-session");
    if (!value) {
      value = crypto.randomUUID();
      localStorage.setItem("agrimitra-session", value);
    }
    setId(value);
  }, []);
  return id;
}

const S = {
  home: ["Home", "హోమ్", "Home"],
  dashboard: ["Dashboard", "డాష్‌బోర్డ్", "Dashboard"],
  assistant: ["AI Assistant", "AI సహాయకుడు", "AI Assistant"],
  crops: ["Crops", "పంటలు", "Pantalu"],
  disease: ["Disease Help", "తెగుళ్ల సహాయం", "Tegulla Help"],
  weather: ["Weather", "వాతావరణం", "Weather"],
  fertilizer: ["Fertilizer", "ఎరువులు", "Eruvulu"],
  schemes: ["Schemes", "పథకాలు", "Pathakalu"],
  community: ["Cooperation", "రైతు సహకారం", "Rythu Sahakaram"],
  heroTitle: ["AgriMitra – Growing Smarter, Farming Better", "అగ్రిమిత్ర – తెలివైన సాగు, మెరుగైన వ్యవసాయం", "AgriMitra – Smart ga penchandi, baga vyavasayam cheyandi"],
  heroSub: ["Your Intelligent Farming Partner – Anytime, Anywhere.", "రైతులకు సాంకేతికతతో తెలివైన వ్యవసాయ సహాయం.", "Rythulaku technology tho smart farming sahayam."],
  welcome: ["Namaskaram Farmer! Welcome to AgriMitra.", "నమస్కారం రైతన్నా! అగ్రిమిత్రకు స్వాగతం.", "Namaskaram Rythanna! AgriMitra ki swagatham."],
  talk: ["Talk to AI Assistant", "AI సహాయకుడితో మాట్లాడండి", "AI Assistant tho maatladandi"],
  explore: ["Explore Farming Solutions", "వ్యవసాయ పరిష్కారాలు చూడండి", "Farming solutions chudandi"],
  solutions: ["How AgriMitra helps you", "అగ్రిమిత్ర మీకు ఎలా సహాయపడుతుంది", "AgriMitra meeku ela help chestundi"],
  trustTitle: ["Answers you can check", "మీరు సరిచూసుకోగల సమాధానాలు", "Meeru check chesukogala answers"],
  trustBody: ["Every answer shows its source and how strong the evidence is. When AgriMitra does not know, it says so.", "ప్రతి సమాధానంలో మూలం, ఆధారాల బలం కనిపిస్తాయి. తెలియకపోతే అగ్రిమిత్ర అలాగే చెబుతుంది.", "Prati answer lo source, evidence strength kanipistayi. Teliyakapothe AgriMitra adhe cheptundi."],
  cropQ: ["What crop are you growing?", "మీరు ఏ పంట పండిస్తున్నారు?", "Meeru ye crop pandistunnaru?"],
  typeHere: ["Type your farming question…", "మీ వ్యవసాయ ప్రశ్న టైప్ చేయండి…", "Mee farming question type cheyandi…"],
  send: ["Send", "పంపు", "Pampu"],
  tapMic: ["Tap the microphone and speak", "మైక్ నొక్కి మాట్లాడండి", "Mic nokki maatladandi"],
  listening: ["Listening…", "వింటున్నాను…", "Vintunnanu…"],
  processing: ["Processing…", "ఆలోచిస్తున్నాను…", "Process chestunnanu…"],
  speaking: ["Speaking…", "చెబుతున్నాను…", "Cheptunnanu…"],
  stop: ["Stop speaking", "ఆపండి", "Aapandi"],
  repeat: ["Repeat answer", "మళ్ళీ చెప్పండి", "Malli cheppandi"],
  listen: ["Listen", "వినండి", "Vinandi"],
  history: ["Conversation history", "సంభాషణ చరిత్ర", "Conversation history"],
  clear: ["Clear", "తొలగించు", "Clear cheyi"],
  noSpeech: ["Voice input is not supported in this browser. Use Chrome on Android or desktop, or type below.", "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ లేదు. Chrome వాడండి లేదా కింద టైప్ చేయండి.", "Ee browser lo voice input ledu. Chrome vaadandi leda kinda type cheyandi."],
  micDenied: ["Microphone permission was blocked. Allow it in browser settings (or open the site in a new tab).", "మైక్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతించండి (లేదా కొత్త ట్యాబ్‌లో తెరవండి).", "Mic permission block ayyindi. Browser settings lo allow cheyandi (leda new tab lo open cheyandi)."],
  micError: ["Could not hear you. Check your internet and try again.", "వినపడలేదు. ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించండి.", "Vinapadaledu. Internet check chesi malli try cheyandi."],
  noVoice: ["This device has no voice for the selected language. Read the text answer, or install the voice in phone settings.", "ఈ పరికరంలో ఈ భాష వాయిస్ లేదు. సమాధానం చదవండి లేదా ఫోన్ సెట్టింగ్స్‌లో వాయిస్ ఇన్‌స్టాల్ చేయండి.", "Ee device lo ee language voice ledu. Text chadavandi leda phone settings lo voice install cheyandi."],
  answer: ["Answer", "సమాధానం", "Samadhanam"],
  action: ["Recommended action", "సూచించిన చర్య", "Emi cheyyali"],
  source: ["Source", "మూలం", "Source"],
  confidence: ["Confidence", "విశ్వసనీయత", "Confidence"],
  high: ["High", "ఎక్కువ", "High"],
  moderate: ["Moderate", "మధ్యస్థం", "Moderate"],
  insufficient: ["Insufficient evidence", "తగిన ఆధారాలు లేవు", "Evidence saripodu"],
  updated: ["Compiled", "సంకలనం", "Compiled"],
  unreviewed: ["Summary not yet reviewed by an agriculture expert. Confirm before acting.", "ఈ సారాంశాన్ని ఇంకా వ్యవసాయ నిపుణులు సమీక్షించలేదు. అమలుకు ముందు నిర్ధారించుకోండి.", "Ee summary ni inka agriculture expert review cheyaledu. Cheyyakamundu confirm cheskondi."],
  offline: ["The AI service is not connected or did not respond, so no AI answer was generated.", "AI సేవ కనెక్ట్ కాలేదు లేదా స్పందించలేదు. అందువల్ల AI సమాధానం రూపొందలేదు.", "AI service connect avvaledu leda respond avvaledu. Anduke AI answer generate kaaledu."],
  libraryMatches: ["Related reference notes (English, not an AI answer)", "సంబంధిత సమాచారం (ఇంగ్లీష్‌లో, AI సమాధానం కాదు)", "Related reference notes (English lo, AI answer kaadu)"],
  connectAi: ["Connect AI", "AI కనెక్ట్ చేయండి", "AI connect cheyandi"],
  needConnect: ["AI is not connected yet. Connect a model to get AI answers and photo analysis.", "AI ఇంకా కనెక్ట్ కాలేదు. AI సమాధానాలు, ఫోటో విశ్లేషణ కోసం మోడల్ కనెక్ట్ చేయండి.", "AI inka connect avvaledu. AI answers, photo analysis kosam model connect cheyandi."],
  failed: ["Something went wrong. Check your network and try again.", "ఏదో తప్పు జరిగింది. నెట్‌వర్క్ చూసి మళ్ళీ ప్రయత్నించండి.", "Edo problem vachindi. Network check chesi malli try cheyandi."],
  loading: ["Loading…", "లోడ్ అవుతోంది…", "Load avutondi…"],
  askAi: ["Ask the AI assistant", "AI సహాయకుడిని అడగండి", "AI assistant ni adagandi"],
  footer1: ["AgriMitra – Empowering Farmers Through Artificial Intelligence.", "అగ్రిమిత్ర – కృత్రిమ మేధతో రైతుల సాధికారత.", "AgriMitra – AI tho rythulaku balam."],
  footer2: ["Smart Farming. Better Decisions. Stronger Farmers.", "తెలివైన సాగు. మెరుగైన నిర్ణయాలు. బలమైన రైతులు.", "Smart saagu. Manchi nirnayalu. Balamaina rythulu."],
} satisfies Record<string, Tri>;
