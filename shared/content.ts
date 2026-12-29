export type Lang = "en" | "te" | "tg";
/** [English, Telugu, Tenglish] */
export type Tri = [string, string, string];
export const pick = (t: Tri, lang: Lang) =>
  t[lang === "en" ? 0 : lang === "te" ? 1 : 2];

export const COMPILED_ON = "2026-12-29";

export const CROP_FIELDS = [
  "basic",
  "conditions",
  "soil",
  "water",
  "stages",
  "problems",
  "nutrients",
  "harvest",
] as const;

export interface Crop {
  id: string;
  emoji: string;
  name: Tri;
  keywords: string;
  source: { name: string; url: string };
  info: Record<(typeof CROP_FIELDS)[number], Tri>;
}

const ICAR = {
  name: "ICAR – Indian Council of Agricultural Research",
  url: "https://icar.org.in",
};

export const CROPS: Crop[] = [
  {
    id: "rice",
    emoji: "🌾",
    name: ["Rice", "వరి", "Vari (Rice)"],
    keywords: "rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper",
    source: ICAR,
    info: {
      basic: [
        "A major cereal food crop, grown mainly in kharif and also in rabi under irrigation.",
        "ప్రధాన ఆహార ధాన్య పంట. ముఖ్యంగా ఖరీఫ్‌లో, నీటి సదుపాయం ఉంటే రబీలో కూడా పండిస్తారు.",
        "Main food crop. Kharif lo ekkuva, neeti vasathi unte rabi lo kuda pandistaru.",
      ],
      conditions: [
        "Warm, humid weather with plenty of sunshine and assured water.",
        "వెచ్చని, తేమతో కూడిన వాతావరణం, మంచి ఎండ, నమ్మకమైన నీటి సరఫరా అవసరం.",
        "Vechani, thema unna weather, manchi enda, neeti supply avasaram.",
      ],
      soil: [
        "Clay and clay-loam soils that hold water well.",
        "నీటిని బాగా నిలుపుకునే బంకమట్టి, బంక గరప నేలలు అనుకూలం.",
        "Neeru baga nilipe banka matti, clay loam nelalu best.",
      ],
      water: [
        "Keep shallow water or use alternate wetting and drying. Avoid water stress at flowering.",
        "తక్కువ లోతు నీరు ఉంచండి లేదా తడి-ఆరు పద్ధతి పాటించండి. పూత సమయంలో నీటి ఎద్దడి రాకూడదు.",
        "Shallow water unchandi or alternate wetting-drying cheyandi. Flowering time lo neeti koratha raakudadu.",
      ],
      stages: [
        "Nursery → transplanting → tillering → panicle initiation → flowering → grain filling → maturity.",
        "నారుమడి → నాట్లు → పిలకలు → అంకురం → పూత → గింజ పాలుపోసుకోవడం → పక్వత.",
        "Narumadi → naatlu → pilakalu → ankuram → pootha → ginja nindadam → pakvatha.",
      ],
      problems: [
        "Stem borer, brown planthopper, blast, sheath blight. Yellow leaves can come from nitrogen, iron or zinc shortage, poor drainage, pests or disease.",
        "కాండం తొలుచు పురుగు, సుడిదోమ, అగ్గి తెగులు, పొడ తెగులు. ఆకులు పసుపు రంగుకు మారడానికి నత్రజని, ఇనుము లేదా జింక్ లోపం, నీరు నిల్వ, పురుగులు లేదా తెగుళ్లు కారణం కావచ్చు.",
        "Kaandam toluchu purugu, sudidoma, aggi tegulu, poda tegulu. Aakulu yellow avvadaniki nitrogen, iron, zinc lopam, drainage problem, purugulu or tegulu kaaranam kavachu.",
      ],
      nutrients: [
        "Apply fertilizer based on a soil test. Split nitrogen across growth stages instead of one heavy application.",
        "భూసార పరీక్ష ఆధారంగా ఎరువులు వేయండి. నత్రజనిని ఒకేసారి కాకుండా దఫాలుగా వేయండి.",
        "Soil test batti eruvulu veyandi. Nitrogen okesari kakunda dafaluga veyandi.",
      ],
      harvest: [
        "Harvest when most grains in the panicle turn golden. Dry grain well before storage.",
        "వెన్నులో ఎక్కువ గింజలు బంగారు రంగుకు మారినప్పుడు కోయండి. నిల్వకు ముందు బాగా ఆరబెట్టండి.",
        "Vennu lo ekkuva ginjalu golden color ayyaka koyandi. Store chese mundu baga aarabettandi.",
      ],
    },
  },
  {
    id: "maize",
    emoji: "🌽",
    name: ["Maize", "మొక్కజొన్న", "Mokkajonna (Maize)"],
    keywords: "maize,corn,mokkajonna,మొక్కజొన్న,armyworm",
    source: ICAR,
    info: {
      basic: [
        "A versatile cereal used for food, feed and industry.",
        "ఆహారం, పశుగ్రాసం, పరిశ్రమలకు ఉపయోగపడే ధాన్య పంట.",
        "Food, feed, industry ki upayogapade pantaa.",
      ],
      conditions: [
        "Warm weather with moderate rainfall; sensitive to waterlogging.",
        "వెచ్చని వాతావరణం, మధ్యస్థ వర్షపాతం. నీరు నిలిస్తే తట్టుకోదు.",
        "Vechani weather, moderate varsham. Neeru nilisthe thattukodu.",
      ],
      soil: [
        "Well-drained loam rich in organic matter.",
        "నీరు ఇంకే, సేంద్రియ పదార్థం గల గరప నేలలు.",
        "Drainage unna, organic matter ekkuva loam nelalu.",
      ],
      water: [
        "Irrigate at knee-high, tasselling, silking and grain filling.",
        "మోకాలి ఎత్తు, పూత, పీచు, గింజ నిండే దశల్లో తడులు ఇవ్వండి.",
        "Knee-high, tasselling, silking, grain filling stages lo neeru ivvandi.",
      ],
      stages: [
        "Germination → vegetative → tasselling → silking → grain filling → maturity.",
        "మొలక → శాఖీయ దశ → జల్లు → పీచు → గింజ నిండటం → పక్వత.",
        "Molaka → vegetative → tasselling → silking → ginja nindadam → pakvatha.",
      ],
      problems: [
        "Fall armyworm, stem borer, leaf blights and stalk rot.",
        "కత్తెర పురుగు, కాండం తొలుచు పురుగు, ఆకు ఎండు తెగులు, కాండం కుళ్లు.",
        "Kattera purugu (fall armyworm), stem borer, leaf blight, stalk rot.",
      ],
      nutrients: [
        "Needs good nitrogen supply in splits; decide quantities from a soil test.",
        "నత్రజని దఫాలుగా అవసరం. మోతాదు భూసార పరీక్ష ఆధారంగా నిర్ణయించండి.",
        "Nitrogen dafaluga kavali. Quantity soil test batti decide cheyandi.",
      ],
      harvest: [
        "Harvest when husks dry and kernels are hard.",
        "పొట్టు ఎండి, గింజలు గట్టిపడినప్పుడు కోయండి.",
        "Pottu endi, ginjalu gattipadaka koyandi.",
      ],
    },
  },
  {
    id: "cotton",
    emoji: "☁️",
    name: ["Cotton", "పత్తి", "Patti (Cotton)"],
    keywords: "cotton,patti,pratti,పత్తి,bollworm,whitefly",
    source: { name: "ICAR – Central Institute for Cotton Research", url: "https://cicr.org.in" },
    info: {
      basic: [
        "A key commercial fibre crop, mostly sown in kharif.",
        "ముఖ్యమైన వాణిజ్య నారు పంట. ఎక్కువగా ఖరీఫ్‌లో విత్తుతారు.",
        "Important commercial fibre pantaa. Ekkuva kharif lo vestaru.",
      ],
      conditions: [
        "Warm, long frost-free season; dry weather at boll opening.",
        "వెచ్చని, దీర్ఘకాల సీజన్. కాయ పగిలే సమయంలో పొడి వాతావరణం మేలు.",
        "Vechani long season. Kaya pagile time lo dry weather manchidi.",
      ],
      soil: [
        "Deep black soils and well-drained loams.",
        "లోతైన నల్లరేగడి, నీరు ఇంకే గరప నేలలు.",
        "Lothaina nalla regadi, drainage unna loam nelalu.",
      ],
      water: [
        "Critical at flowering and boll development; drain excess water.",
        "పూత, కాయ దశల్లో నీరు కీలకం. అధిక నీటిని తీసివేయండి.",
        "Pootha, kaya stages lo neeru mukhyam. Extra neeru teeseyandi.",
      ],
      stages: [
        "Germination → vegetative → squaring → flowering → boll development → boll opening.",
        "మొలక → శాఖీయ → మొగ్గ → పూత → కాయ → కాయ పగలడం.",
        "Molaka → vegetative → mogga → pootha → kaya → kaya pagaladam.",
      ],
      problems: [
        "Pink bollworm, whitefly, jassids, aphids, leaf spots and wilt.",
        "గులాబీ రంగు పురుగు, తెల్లదోమ, పచ్చదోమ, పేనుబంక, ఆకుమచ్చ, ఎండు తెగులు.",
        "Pink bollworm, tella doma, pacha doma, penu banka, aaku macha, wilt.",
      ],
      nutrients: [
        "Use soil-test based nutrients; watch for magnesium and boron deficiency symptoms.",
        "భూసార పరీక్ష ఆధారంగా పోషకాలు ఇవ్వండి. మెగ్నీషియం, బోరాన్ లోప లక్షణాలు గమనించండి.",
        "Soil test batti poshakalu ivvandi. Magnesium, boron lopam lakshanalu gamaninchandi.",
      ],
      harvest: [
        "Pick fully opened bolls in dry hours, in several pickings.",
        "పూర్తిగా పగిలిన కాయలను పొడి సమయంలో, విడతలుగా ఏరండి.",
        "Full ga pagilina kayalu dry time lo, vidathaluga erandi.",
      ],
    },
  },
  {
    id: "groundnut",
    emoji: "🥜",
    name: ["Groundnut", "వేరుశనగ", "Verusenaga (Groundnut)"],
    keywords: "groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka",
    source: ICAR,
    info: {
      basic: [
        "A leguminous oilseed crop grown in kharif and rabi.",
        "ఖరీఫ్, రబీలో పండించే పప్పు జాతి నూనెగింజల పంట.",
        "Kharif, rabi lo pandinche oilseed pantaa.",
      ],
      conditions: [
        "Warm weather with moderate, well-spread rain.",
        "వెచ్చని వాతావరణం, సమానంగా పడే మధ్యస్థ వర్షాలు.",
        "Vechani weather, moderate ga spread ayye varshalu.",
      ],
      soil: [
        "Loose, well-drained sandy loam so pegs can enter easily.",
        "ఊడలు సులభంగా దిగేందుకు వదులైన ఇసుక గరప నేలలు.",
        "Oodalu easy ga digadaniki vadulaina sandy loam nela.",
      ],
      water: [
        "Critical at flowering, pegging and pod filling.",
        "పూత, ఊడ దిగే, కాయ నిండే దశల్లో నీరు కీలకం.",
        "Pootha, ooda, kaya nindadam stages lo neeru mukhyam.",
      ],
      stages: [
        "Germination → vegetative → flowering → pegging → pod development → maturity.",
        "మొలక → శాఖీయ → పూత → ఊడలు → కాయ → పక్వత.",
        "Molaka → vegetative → pootha → oodalu → kaya → pakvatha.",
      ],
      problems: [
        "Leaf miner, aphids, tikka leaf spot, rust and root rot.",
        "ఆకుముడత పురుగు, పేనుబంక, తిక్కా ఆకుమచ్చ, తుప్పు, వేరుకుళ్లు.",
        "Aaku mudatha purugu, penu banka, tikka leaf spot, rust, veru kullu.",
      ],
      nutrients: [
        "Calcium and sulphur matter for pod filling; apply only as a soil test advises.",
        "కాయ నిండటానికి కాల్షియం, సల్ఫర్ ముఖ్యం. భూసార పరీక్ష సూచన ప్రకారమే వేయండి.",
        "Kaya nindadaniki calcium, sulphur mukhyam. Soil test cheppinattu veyandi.",
      ],
      harvest: [
        "Harvest when leaves yellow and inner shells darken. Dry pods well.",
        "ఆకులు పసుపెక్కి, కాయ లోపలి భాగం ముదురు రంగుకు మారినప్పుడు తీయండి. బాగా ఆరబెట్టండి.",
        "Aakulu yellow ayyi, kaya lopala dark ayyaka teeyandi. Baga aarabettandi.",
      ],
    },
  },
  {
    id: "chilli",
    emoji: "🌶️",
    name: ["Chilli", "మిరప", "Mirapa (Chilli)"],
    keywords: "chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha",
    source: { name: "ICAR – Indian Institute of Horticultural Research", url: "https://iihr.res.in" },
    info: {
      basic: [
        "A high-value spice crop, widely grown in Andhra Pradesh and Telangana.",
        "అధిక విలువ గల సుగంధ ద్రవ్య పంట. ఆంధ్రప్రదేశ్, తెలంగాణలో విస్తృతంగా సాగు.",
        "High value spice pantaa. AP, Telangana lo ekkuva saagu.",
      ],
      conditions: [
        "Warm weather; heavy rain and very high heat reduce flowering.",
        "వెచ్చని వాతావరణం. భారీ వర్షాలు, తీవ్ర వేడి పూతను తగ్గిస్తాయి.",
        "Vechani weather. Heavy rain, ekkuva vedi pootha taggistayi.",
      ],
      soil: [
        "Well-drained black or loam soils.",
        "నీరు ఇంకే నల్ల లేదా గరప నేలలు.",
        "Drainage unna nalla or loam nelalu.",
      ],
      water: [
        "Light, regular irrigation; never let water stand.",
        "తేలికపాటి, క్రమమైన తడులు. నీరు నిలవనీయకండి.",
        "Light ga regular neeru. Neeru nilavaniyyakandi.",
      ],
      stages: [
        "Nursery → transplanting → vegetative → flowering → fruiting → ripening.",
        "నారుమడి → నాటడం → శాఖీయ → పూత → కాయ → పండటం.",
        "Narumadi → naatadam → vegetative → pootha → kaya → pandadam.",
      ],
      problems: [
        "Thrips, mites, leaf curl virus, fruit rot and wilt.",
        "తామర పురుగులు, నల్లి, ఆకుముడత వైరస్, కాయకుళ్లు, ఎండు తెగులు.",
        "Thamara purugu (thrips), nalli, aaku mudatha virus, kaya kullu, wilt.",
      ],
      nutrients: [
        "Combine organic manure with soil-test based nutrients in splits.",
        "సేంద్రియ ఎరువుతో పాటు భూసార పరీక్ష ఆధారంగా పోషకాలు దఫాలుగా ఇవ్వండి.",
        "Organic eruvu tho paatu soil test batti dafaluga poshakalu ivvandi.",
      ],
      harvest: [
        "Pick green fruits tender, or red ripe fruits for drying.",
        "పచ్చి కాయలు లేతగా, ఎండు మిర్చికి బాగా పండిన ఎర్ర కాయలు కోయండి.",
        "Pachi kayalu lethaga, endu mirchi ki erra pandina kayalu koyandi.",
      ],
    },
  },
  {
    id: "sugarcane",
    emoji: "🎋",
    name: ["Sugarcane", "చెరకు", "Cheraku (Sugarcane)"],
    keywords: "sugarcane,cheraku,చెరకు,red rot",
    source: { name: "ICAR – Sugarcane Breeding Institute", url: "https://sugarcane.res.in" },
    info: {
      basic: [
        "A long-duration cash crop for sugar and jaggery.",
        "చక్కెర, బెల్లం కోసం పండించే దీర్ఘకాలిక వాణిజ్య పంట.",
        "Sugar, bellam kosam long duration commercial pantaa.",
      ],
      conditions: [
        "Warm, humid growth period and a cooler, dry ripening period.",
        "పెరుగుదలలో వెచ్చని తేమ వాతావరణం, పక్వ దశలో చల్లని పొడి వాతావరణం.",
        "Growth lo vechani thema, ripening lo challani dry weather.",
      ],
      soil: [
        "Deep, fertile, well-drained loams.",
        "లోతైన, సారవంతమైన, నీరు ఇంకే గరప నేలలు.",
        "Lothaina, saravanthamaina, drainage unna loam.",
      ],
      water: [
        "High water need; drip and trash mulching help save water.",
        "నీటి అవసరం ఎక్కువ. బిందు సేద్యం, చెత్త కప్పడం నీటిని ఆదా చేస్తాయి.",
        "Neeru ekkuva kavali. Drip, trash mulching tho neeru save avutundi.",
      ],
      stages: [
        "Germination → tillering → grand growth → ripening.",
        "మొలక → పిలకలు → వేగవంతమైన పెరుగుదల → పక్వత.",
        "Molaka → pilakalu → grand growth → pakvatha.",
      ],
      problems: [
        "Early shoot borer, red rot, smut and woolly aphid.",
        "పీక పురుగు, ఎర్రకుళ్లు, కాటుక తెగులు, దూది పేను.",
        "Peeka purugu, erra kullu, kaatuka tegulu, doodi penu.",
      ],
      nutrients: [
        "Heavy feeder; plan nutrients in splits from soil-test results.",
        "పోషకాల అవసరం ఎక్కువ. భూసార పరీక్ష ఫలితాల ప్రకారం దఫాలుగా ఇవ్వండి.",
        "Poshakalu ekkuva kavali. Soil test results batti dafaluga ivvandi.",
      ],
      harvest: [
        "Harvest at maturity, cut close to the ground and send to the mill quickly.",
        "పక్వ దశలో నేలకు దగ్గరగా నరికి, త్వరగా మిల్లుకు పంపండి.",
        "Mature ayyaka nelaki daggaraga nariki, tvaraga mill ki pampandi.",
      ],
    },
  },
  {
    id: "pulses",
    emoji: "🫘",
    name: ["Pulses", "పప్పు ధాన్యాలు", "Pappu dhanyalu (Pulses)"],
    keywords: "pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ",
    source: ICAR,
    info: {
      basic: [
        "Redgram, blackgram, greengram and chickpea; they fix nitrogen in the soil.",
        "కంది, మినుము, పెసర, శనగ. ఇవి నేలలో నత్రజనిని స్థిరీకరిస్తాయి.",
        "Kandi, minumu, pesara, senaga. Ivi nela lo nitrogen fix chestayi.",
      ],
      conditions: [
        "Moderate rainfall; chickpea prefers the cool season.",
        "మధ్యస్థ వర్షపాతం. శనగకు చల్లని కాలం అనుకూలం.",
        "Moderate varsham. Senaga ki challani season best.",
      ],
      soil: [
        "Well-drained soils, not saline or waterlogged.",
        "నీరు ఇంకే, చౌడు లేని నేలలు.",
        "Drainage unna, chaudu leni nelalu.",
      ],
      water: [
        "Mostly rainfed; a protective irrigation at flowering and pod filling helps.",
        "ఎక్కువగా వర్షాధారం. పూత, కాయ దశల్లో రక్షక తడి మేలు.",
        "Ekkuva rainfed. Pootha, kaya time lo oka protective irrigation manchidi.",
      ],
      stages: [
        "Germination → vegetative → flowering → pod formation → maturity.",
        "మొలక → శాఖీయ → పూత → కాయ → పక్వత.",
        "Molaka → vegetative → pootha → kaya → pakvatha.",
      ],
      problems: [
        "Pod borer, aphids, wilt and yellow mosaic virus.",
        "కాయ తొలుచు పురుగు, పేనుబంక, ఎండు తెగులు, పల్లాకు తెగులు.",
        "Kaya toluchu purugu, penu banka, wilt, pallaku tegulu (yellow mosaic).",
      ],
      nutrients: [
        "Low nitrogen need; rhizobium seed treatment and soil-test based phosphorus help.",
        "నత్రజని అవసరం తక్కువ. రైజోబియం విత్తన శుద్ధి, భూసార పరీక్ష ఆధారిత భాస్వరం మేలు.",
        "Nitrogen takkuva kavali. Rhizobium seed treatment, soil test batti phosphorus manchidi.",
      ],
      harvest: [
        "Harvest when most pods turn brown; dry seed well.",
        "ఎక్కువ కాయలు గోధుమ రంగుకు మారినప్పుడు కోయండి. గింజలు బాగా ఆరబెట్టండి.",
        "Ekkuva kayalu brown ayyaka koyandi. Ginjalu baga aarabettandi.",
      ],
    },
  },
  {
    id: "vegetables",
    emoji: "🥬",
    name: ["Vegetables", "కూరగాయలు", "Kooragayalu (Vegetables)"],
    keywords: "vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ",
    source: { name: "ICAR – Indian Institute of Horticultural Research", url: "https://iihr.res.in" },
    info: {
      basic: [
        "Short-duration crops such as tomato, brinjal, okra and onion.",
        "టమాటా, వంకాయ, బెండ, ఉల్లి వంటి స్వల్పకాలిక పంటలు.",
        "Tomato, vankaya, benda, ulli lanti short duration pantalu.",
      ],
      conditions: [
        "Varies by vegetable; choose season-suited varieties.",
        "కూరగాయను బట్టి మారుతుంది. సీజన్‌కు తగిన రకాలు ఎంచుకోండి.",
        "Kooragaya batti maarutundi. Season ki saripoye variety teesukondi.",
      ],
      soil: [
        "Fertile, well-drained loam with organic matter.",
        "సేంద్రియ పదార్థం గల సారవంతమైన గరప నేలలు.",
        "Organic matter unna saravanthamaina loam.",
      ],
      water: [
        "Frequent light irrigation; drip works well.",
        "తరచుగా తేలికపాటి తడులు. బిందు సేద్యం అనుకూలం.",
        "Taruchuga light ga neeru. Drip baga panichestundi.",
      ],
      stages: [
        "Nursery or sowing → vegetative → flowering → fruiting → picking.",
        "నారు/విత్తడం → శాఖీయ → పూత → కాయ → కోత.",
        "Naaru/vitthadam → vegetative → pootha → kaya → kotha.",
      ],
      problems: [
        "Fruit borers, sucking pests, damping off, blights and viral diseases.",
        "కాయ తొలుచు పురుగులు, రసం పీల్చే పురుగులు, నారుకుళ్లు, ఎండు తెగుళ్లు, వైరస్‌లు.",
        "Kaya toluchu purugulu, rasam peelche purugulu, naaru kullu, blight, virus tegullu.",
      ],
      nutrients: [
        "Use compost plus soil-test based nutrients.",
        "కంపోస్ట్‌తో పాటు భూసార పరీక్ష ఆధారిత పోషకాలు వాడండి.",
        "Compost tho paatu soil test batti poshakalu vaadandi.",
      ],
      harvest: [
        "Pick at tender or market maturity and handle gently.",
        "లేత లేదా మార్కెట్ పక్వ దశలో కోసి, జాగ్రత్తగా నిర్వహించండి.",
        "Letha or market stage lo kosi, jagrathaga handle cheyandi.",
      ],
    },
  },
];

export interface Scheme {
  id: string;
  name: string;
  keywords: string;
  url: string;
  source: string;
  purpose: Tri;
  eligibility: Tri;
  benefits: Tri;
  documents: Tri;
}

export const SCHEMES: Scheme[] = [
  {
    id: "pm-kisan",
    name: "PM-KISAN",
    keywords: "pm-kisan,pm kisan,pmkisan,kisan samman,6000,income support,పీఎం కిసాన్",
    url: "https://pmkisan.gov.in",
    source: "PM-KISAN official portal",
    purpose: [
      "Income support for landholding farmer families.",
      "భూమి ఉన్న రైతు కుటుంబాలకు ఆదాయ సహాయం.",
      "Bhoomi unna rythu kutumbalaku income support.",
    ],
    eligibility: [
      "Landholding farmer families, subject to exclusions (for example income-tax payers and certain government employees or pensioners). e-KYC is required.",
      "భూమి ఉన్న రైతు కుటుంబాలు. కొన్ని మినహాయింపులు ఉన్నాయి (ఆదాయపు పన్ను చెల్లించేవారు, కొందరు ప్రభుత్వ ఉద్యోగులు/పెన్షనర్లు). e-KYC తప్పనిసరి.",
      "Bhoomi unna rythu families. Exclusions unnayi (income tax kattevallu, konni govt employees/pensioners). e-KYC compulsory.",
    ],
    benefits: [
      "₹6,000 per year in three instalments, paid to the bank account.",
      "సంవత్సరానికి ₹6,000, మూడు విడతల్లో బ్యాంక్ ఖాతాకు.",
      "Year ki ₹6,000, moodu installments lo bank account ki.",
    ],
    documents: [
      "Aadhaar, land records, bank account details, mobile number.",
      "ఆధార్, భూమి రికార్డులు, బ్యాంక్ ఖాతా వివరాలు, మొబైల్ నంబర్.",
      "Aadhaar, land records, bank details, mobile number.",
    ],
  },
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana",
    keywords: "pmfby,fasal bima,insurance,crop insurance,bima,beema,బీమా",
    url: "https://pmfby.gov.in",
    source: "PMFBY official portal",
    purpose: [
      "Crop insurance against notified natural risks, pests and diseases.",
      "ప్రకృతి విపత్తులు, పురుగులు, తెగుళ్ల నష్టానికి పంట బీమా.",
      "Prakruthi vipathulu, purugulu, tegulla nashtaniki crop insurance.",
    ],
    eligibility: [
      "Farmers, including tenants and sharecroppers, growing notified crops in notified areas. State participation varies.",
      "నోటిఫై చేసిన ప్రాంతాల్లో నోటిఫై చేసిన పంటలు పండించే రైతులు (కౌలు రైతులు సహా). రాష్ట్రాన్ని బట్టి అమలు మారుతుంది.",
      "Notified area lo notified crops pandinche rythulu (kaulu rythulu kuda). State batti implementation maarutundi.",
    ],
    benefits: [
      "Farmer premium is capped at 2% (kharif), 1.5% (rabi) and 5% (commercial/horticulture) of the sum insured.",
      "రైతు ప్రీమియం గరిష్టంగా బీమా మొత్తంలో ఖరీఫ్ 2%, రబీ 1.5%, వాణిజ్య/ఉద్యాన పంటలకు 5%.",
      "Farmer premium max: kharif 2%, rabi 1.5%, commercial/horticulture 5%.",
    ],
    documents: [
      "Aadhaar, bank account, land record or tenancy proof, sowing declaration.",
      "ఆధార్, బ్యాంక్ ఖాతా, భూమి రికార్డు లేదా కౌలు రుజువు, విత్తిన పంట ధృవీకరణ.",
      "Aadhaar, bank account, land record or kaulu proof, sowing declaration.",
    ],
  },
  {
    id: "soil-health-card",
    name: "Soil Health Card Scheme",
    keywords: "soil health card,soil test,bhoosara,nela pariksha,భూసార,మట్టి పరీక్ష",
    url: "https://soilhealth.dac.gov.in",
    source: "Soil Health Card official portal",
    purpose: [
      "Soil testing with a card showing nutrient status and recommendations.",
      "భూసార పరీక్ష చేసి, పోషక స్థితి, సిఫార్సులతో కార్డు ఇవ్వడం.",
      "Soil test chesi, nutrient status, recommendations tho card istaru.",
    ],
    eligibility: [
      "All farmers. Contact your agriculture office or testing lab for sampling.",
      "రైతులందరూ. నమూనా సేకరణకు వ్యవసాయ కార్యాలయం లేదా ల్యాబ్‌ను సంప్రదించండి.",
      "Rythulandaru. Sample kosam agriculture office or lab ni contact cheyandi.",
    ],
    benefits: [
      "Know soil nutrients and pH, and fertilize only as needed.",
      "నేల పోషకాలు, pH తెలుసుకుని అవసరమైనంత ఎరువు వేయవచ్చు.",
      "Nela nutrients, pH telusukuni avasaramainantha eruvu veyochu.",
    ],
    documents: [
      "Farmer identity, land details and a soil sample.",
      "రైతు గుర్తింపు, భూమి వివరాలు, మట్టి నమూనా.",
      "Farmer ID, land details, soil sample.",
    ],
  },
  {
    id: "kcc",
    name: "Kisan Credit Card",
    keywords: "kisan credit card,kcc,loan,runam,appu,రుణం,కిసాన్ క్రెడిట్",
    url: "https://www.myscheme.gov.in/schemes/kcc",
    source: "myScheme – Government of India",
    purpose: [
      "Timely, affordable credit for cultivation and allied activities.",
      "సాగు, అనుబంధ పనులకు సకాలంలో తక్కువ వడ్డీ రుణం.",
      "Saagu, allied panulaku time ki takkuva vaddi loan.",
    ],
    eligibility: [
      "Owner cultivators, tenant farmers, sharecroppers and groups; also animal husbandry and fisheries farmers. The bank decides.",
      "సొంత, కౌలు, భాగస్వామ్య రైతులు, రైతు సంఘాలు; పశుపోషణ, మత్స్య రైతులు. తుది నిర్ణయం బ్యాంక్‌దే.",
      "Sontha, kaulu rythulu, groups; dairy, fisheries farmers kuda. Final decision bank di.",
    ],
    benefits: [
      "Revolving crop credit; interest subvention and prompt-repayment incentive as per current rules. Confirm rates with your bank.",
      "పంట రుణ సదుపాయం; ప్రస్తుత నిబంధనల ప్రకారం వడ్డీ రాయితీ. రేట్లు బ్యాంక్‌లో నిర్ధారించుకోండి.",
      "Crop loan facility; current rules prakaram vaddi subsidy. Rates bank lo confirm cheskondi.",
    ],
    documents: [
      "Application form, identity and address proof, land or tenancy documents, photo.",
      "దరఖాస్తు, గుర్తింపు మరియు చిరునామా రుజువు, భూమి/కౌలు పత్రాలు, ఫోటో.",
      "Application, ID and address proof, land/kaulu documents, photo.",
    ],
  },
];
