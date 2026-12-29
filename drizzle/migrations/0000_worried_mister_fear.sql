CREATE TABLE "announcements" (
	"id" text PRIMARY KEY NOT NULL,
	"title_en" text NOT NULL,
	"title_te" text NOT NULL,
	"title_tg" text NOT NULL,
	"body_en" text NOT NULL,
	"body_te" text NOT NULL,
	"body_tg" text NOT NULL,
	"created_at" text DEFAULT now()::text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "conversations" (
	"id" text PRIMARY KEY NOT NULL,
	"session_id" text NOT NULL,
	"question" text NOT NULL,
	"language" text NOT NULL,
	"answer" text NOT NULL,
	"action" text NOT NULL,
	"confidence" text NOT NULL,
	"status" text NOT NULL,
	"source_ids" text NOT NULL,
	"created_at" text DEFAULT now()::text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "forum_posts" (
	"id" text PRIMARY KEY NOT NULL,
	"author" text NOT NULL,
	"village" text NOT NULL,
	"body" text NOT NULL,
	"created_at" text DEFAULT now()::text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "forum_replies" (
	"id" text PRIMARY KEY NOT NULL,
	"post_id" text NOT NULL,
	"author" text NOT NULL,
	"body" text NOT NULL,
	"created_at" text DEFAULT now()::text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "knowledge_entries" (
	"id" text PRIMARY KEY NOT NULL,
	"topic" text NOT NULL,
	"crop" text,
	"title" text NOT NULL,
	"content" text NOT NULL,
	"keywords" text NOT NULL,
	"source_name" text NOT NULL,
	"source_url" text NOT NULL,
	"review_status" text DEFAULT 'unreviewed' NOT NULL,
	"last_updated" text NOT NULL
);

--> statement-breakpoint
INSERT INTO "knowledge_entries" (id,topic,crop,title,content,keywords,source_name,source_url,last_updated) VALUES
('rice-basic','basic','rice','Rice: basic','A major cereal food crop, grown mainly in kharif and also in rabi under irrigation.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,basic','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('rice-conditions','conditions','rice','Rice: conditions','Warm, humid weather with plenty of sunshine and assured water.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,conditions','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('rice-soil','soil','rice','Rice: soil','Clay and clay-loam soils that hold water well.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,soil','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('rice-water','water','rice','Rice: water','Keep shallow water or use alternate wetting and drying. Avoid water stress at flowering.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,water','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('rice-stages','stages','rice','Rice: stages','Nursery → transplanting → tillering → panicle initiation → flowering → grain filling → maturity.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,stages','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('rice-problems','problems','rice','Rice: problems','Stem borer, brown planthopper, blast, sheath blight. Yellow leaves can come from nitrogen, iron or zinc shortage, poor drainage, pests or disease.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,problems','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('rice-nutrients','nutrients','rice','Rice: nutrients','Apply fertilizer based on a soil test. Split nitrogen across growth stages instead of one heavy application.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,nutrients','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('rice-harvest','harvest','rice','Rice: harvest','Harvest when most grains in the panicle turn golden. Dry grain well before storage.','rice,paddy,vari,వరి,dhaan,nursery,blast,stem borer,planthopper,harvest','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-basic','basic','maize','Maize: basic','A versatile cereal used for food, feed and industry.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,basic','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-conditions','conditions','maize','Maize: conditions','Warm weather with moderate rainfall; sensitive to waterlogging.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,conditions','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-soil','soil','maize','Maize: soil','Well-drained loam rich in organic matter.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,soil','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-water','water','maize','Maize: water','Irrigate at knee-high, tasselling, silking and grain filling.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,water','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-stages','stages','maize','Maize: stages','Germination → vegetative → tasselling → silking → grain filling → maturity.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,stages','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-problems','problems','maize','Maize: problems','Fall armyworm, stem borer, leaf blights and stalk rot.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,problems','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-nutrients','nutrients','maize','Maize: nutrients','Needs good nitrogen supply in splits; decide quantities from a soil test.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,nutrients','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('maize-harvest','harvest','maize','Maize: harvest','Harvest when husks dry and kernels are hard.','maize,corn,mokkajonna,మొక్కజొన్న,armyworm,harvest','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('cotton-basic','basic','cotton','Cotton: basic','A key commercial fibre crop, mostly sown in kharif.','cotton,patti,pratti,పత్తి,bollworm,whitefly,basic','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('cotton-conditions','conditions','cotton','Cotton: conditions','Warm, long frost-free season; dry weather at boll opening.','cotton,patti,pratti,పత్తి,bollworm,whitefly,conditions','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('cotton-soil','soil','cotton','Cotton: soil','Deep black soils and well-drained loams.','cotton,patti,pratti,పత్తి,bollworm,whitefly,soil','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('cotton-water','water','cotton','Cotton: water','Critical at flowering and boll development; drain excess water.','cotton,patti,pratti,పత్తి,bollworm,whitefly,water','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('cotton-stages','stages','cotton','Cotton: stages','Germination → vegetative → squaring → flowering → boll development → boll opening.','cotton,patti,pratti,పత్తి,bollworm,whitefly,stages','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('cotton-problems','problems','cotton','Cotton: problems','Pink bollworm, whitefly, jassids, aphids, leaf spots and wilt.','cotton,patti,pratti,పత్తి,bollworm,whitefly,problems','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('cotton-nutrients','nutrients','cotton','Cotton: nutrients','Use soil-test based nutrients; watch for magnesium and boron deficiency symptoms.','cotton,patti,pratti,పత్తి,bollworm,whitefly,nutrients','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('cotton-harvest','harvest','cotton','Cotton: harvest','Pick fully opened bolls in dry hours, in several pickings.','cotton,patti,pratti,పత్తి,bollworm,whitefly,harvest','ICAR – Central Institute for Cotton Research','https://cicr.org.in','2026-12-29'),
('groundnut-basic','basic','groundnut','Groundnut: basic','A leguminous oilseed crop grown in kharif and rabi.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,basic','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('groundnut-conditions','conditions','groundnut','Groundnut: conditions','Warm weather with moderate, well-spread rain.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,conditions','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('groundnut-soil','soil','groundnut','Groundnut: soil','Loose, well-drained sandy loam so pegs can enter easily.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,soil','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('groundnut-water','water','groundnut','Groundnut: water','Critical at flowering, pegging and pod filling.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,water','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('groundnut-stages','stages','groundnut','Groundnut: stages','Germination → vegetative → flowering → pegging → pod development → maturity.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,stages','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('groundnut-problems','problems','groundnut','Groundnut: problems','Leaf miner, aphids, tikka leaf spot, rust and root rot.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,problems','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('groundnut-nutrients','nutrients','groundnut','Groundnut: nutrients','Calcium and sulphur matter for pod filling; apply only as a soil test advises.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,nutrients','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('groundnut-harvest','harvest','groundnut','Groundnut: harvest','Harvest when leaves yellow and inner shells darken. Dry pods well.','groundnut,peanut,verusenaga,verushanaga,వేరుశనగ,tikka,harvest','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('chilli-basic','basic','chilli','Chilli: basic','A high-value spice crop, widely grown in Andhra Pradesh and Telangana.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,basic','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('chilli-conditions','conditions','chilli','Chilli: conditions','Warm weather; heavy rain and very high heat reduce flowering.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,conditions','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('chilli-soil','soil','chilli','Chilli: soil','Well-drained black or loam soils.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,soil','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('chilli-water','water','chilli','Chilli: water','Light, regular irrigation; never let water stand.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,water','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('chilli-stages','stages','chilli','Chilli: stages','Nursery → transplanting → vegetative → flowering → fruiting → ripening.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,stages','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('chilli-problems','problems','chilli','Chilli: problems','Thrips, mites, leaf curl virus, fruit rot and wilt.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,problems','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('chilli-nutrients','nutrients','chilli','Chilli: nutrients','Combine organic manure with soil-test based nutrients in splits.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,nutrients','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('chilli-harvest','harvest','chilli','Chilli: harvest','Pick green fruits tender, or red ripe fruits for drying.','chilli,chili,mirapa,mirchi,మిరప,thrips,leaf curl,mudatha,harvest','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('sugarcane-basic','basic','sugarcane','Sugarcane: basic','A long-duration cash crop for sugar and jaggery.','sugarcane,cheraku,చెరకు,red rot,basic','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('sugarcane-conditions','conditions','sugarcane','Sugarcane: conditions','Warm, humid growth period and a cooler, dry ripening period.','sugarcane,cheraku,చెరకు,red rot,conditions','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('sugarcane-soil','soil','sugarcane','Sugarcane: soil','Deep, fertile, well-drained loams.','sugarcane,cheraku,చెరకు,red rot,soil','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('sugarcane-water','water','sugarcane','Sugarcane: water','High water need; drip and trash mulching help save water.','sugarcane,cheraku,చెరకు,red rot,water','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('sugarcane-stages','stages','sugarcane','Sugarcane: stages','Germination → tillering → grand growth → ripening.','sugarcane,cheraku,చెరకు,red rot,stages','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('sugarcane-problems','problems','sugarcane','Sugarcane: problems','Early shoot borer, red rot, smut and woolly aphid.','sugarcane,cheraku,చెరకు,red rot,problems','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('sugarcane-nutrients','nutrients','sugarcane','Sugarcane: nutrients','Heavy feeder; plan nutrients in splits from soil-test results.','sugarcane,cheraku,చెరకు,red rot,nutrients','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('sugarcane-harvest','harvest','sugarcane','Sugarcane: harvest','Harvest at maturity, cut close to the ground and send to the mill quickly.','sugarcane,cheraku,చెరకు,red rot,harvest','ICAR – Sugarcane Breeding Institute','https://sugarcane.res.in','2026-12-29'),
('pulses-basic','basic','pulses','Pulses: basic','Redgram, blackgram, greengram and chickpea; they fix nitrogen in the soil.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,basic','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('pulses-conditions','conditions','pulses','Pulses: conditions','Moderate rainfall; chickpea prefers the cool season.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,conditions','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('pulses-soil','soil','pulses','Pulses: soil','Well-drained soils, not saline or waterlogged.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,soil','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('pulses-water','water','pulses','Pulses: water','Mostly rainfed; a protective irrigation at flowering and pod filling helps.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,water','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('pulses-stages','stages','pulses','Pulses: stages','Germination → vegetative → flowering → pod formation → maturity.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,stages','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('pulses-problems','problems','pulses','Pulses: problems','Pod borer, aphids, wilt and yellow mosaic virus.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,problems','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('pulses-nutrients','nutrients','pulses','Pulses: nutrients','Low nitrogen need; rhizobium seed treatment and soil-test based phosphorus help.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,nutrients','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('pulses-harvest','harvest','pulses','Pulses: harvest','Harvest when most pods turn brown; dry seed well.','pulses,gram,redgram,blackgram,greengram,kandi,minumu,pesara,senaga,పప్పు,కంది,మినుము,పెసర,శనగ,harvest','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('vegetables-basic','basic','vegetables','Vegetables: basic','Short-duration crops such as tomato, brinjal, okra and onion.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,basic','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('vegetables-conditions','conditions','vegetables','Vegetables: conditions','Varies by vegetable; choose season-suited varieties.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,conditions','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('vegetables-soil','soil','vegetables','Vegetables: soil','Fertile, well-drained loam with organic matter.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,soil','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('vegetables-water','water','vegetables','Vegetables: water','Frequent light irrigation; drip works well.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,water','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('vegetables-stages','stages','vegetables','Vegetables: stages','Nursery or sowing → vegetative → flowering → fruiting → picking.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,stages','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('vegetables-problems','problems','vegetables','Vegetables: problems','Fruit borers, sucking pests, damping off, blights and viral diseases.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,problems','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('vegetables-nutrients','nutrients','vegetables','Vegetables: nutrients','Use compost plus soil-test based nutrients.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,nutrients','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('vegetables-harvest','harvest','vegetables','Vegetables: harvest','Pick at tender or market maturity and handle gently.','vegetable,tomato,brinjal,okra,onion,kooragaya,tamata,vankaya,benda,ullipaya,కూరగాయ,టమాటా,వంకాయ,బెండ,harvest','ICAR – Indian Institute of Horticultural Research','https://iihr.res.in','2026-12-29'),
('scheme-pm-kisan','scheme',NULL,'PM-KISAN','Purpose: Income support for landholding farmer families. Eligibility: Landholding farmer families, subject to exclusions (for example income-tax payers and certain government employees or pensioners). e-KYC is required. Benefits: ₹6,000 per year in three instalments, paid to the bank account. Documents: Aadhaar, land records, bank account details, mobile number.','pm-kisan,pm kisan,pmkisan,kisan samman,6000,income support,పీఎం కిసాన్,scheme,pathakam,పథకం,subsidy','PM-KISAN official portal','https://pmkisan.gov.in','2026-12-29'),
('scheme-pmfby','scheme',NULL,'Pradhan Mantri Fasal Bima Yojana','Purpose: Crop insurance against notified natural risks, pests and diseases. Eligibility: Farmers, including tenants and sharecroppers, growing notified crops in notified areas. State participation varies. Benefits: Farmer premium is capped at 2% (kharif), 1.5% (rabi) and 5% (commercial/horticulture) of the sum insured. Documents: Aadhaar, bank account, land record or tenancy proof, sowing declaration.','pmfby,fasal bima,insurance,crop insurance,bima,beema,బీమా,scheme,pathakam,పథకం,subsidy','PMFBY official portal','https://pmfby.gov.in','2026-12-29'),
('scheme-soil-health-card','scheme',NULL,'Soil Health Card Scheme','Purpose: Soil testing with a card showing nutrient status and recommendations. Eligibility: All farmers. Contact your agriculture office or testing lab for sampling. Benefits: Know soil nutrients and pH, and fertilize only as needed. Documents: Farmer identity, land details and a soil sample.','soil health card,soil test,bhoosara,nela pariksha,భూసార,మట్టి పరీక్ష,scheme,pathakam,పథకం,subsidy','Soil Health Card official portal','https://soilhealth.dac.gov.in','2026-12-29'),
('scheme-kcc','scheme',NULL,'Kisan Credit Card','Purpose: Timely, affordable credit for cultivation and allied activities. Eligibility: Owner cultivators, tenant farmers, sharecroppers and groups; also animal husbandry and fisheries farmers. The bank decides. Benefits: Revolving crop credit; interest subvention and prompt-repayment incentive as per current rules. Confirm rates with your bank. Documents: Application form, identity and address proof, land or tenancy documents, photo.','kisan credit card,kcc,loan,runam,appu,రుణం,కిసాన్ క్రెడిట్,scheme,pathakam,పథకం,subsidy','myScheme – Government of India','https://www.myscheme.gov.in/schemes/kcc','2026-12-29'),
('gen-soil-test','fertilizer',NULL,'Soil testing before fertilizing','Test soil before deciding fertilizer. Collect samples from several spots in a field, mix them and send a composite sample to a soil testing lab. Apply nutrients according to the report and the state university package of practices. Do not apply chemical quantities by guesswork.','fertilizer,fertiliser,eruvu,erulu,urea,dap,npk,dose,soil,ఎరువు,యూరియా,మట్టి','Soil Health Card official portal','https://soilhealth.dac.gov.in','2026-12-29'),
('gen-yellow','disease',NULL,'Yellowing leaves','Yellow leaves have many possible causes: nitrogen, sulphur, iron or zinc deficiency, waterlogging or drought, sucking pests, root damage or disease. Note whether old or new leaves are affected, check roots and drainage, inspect for insects, and consult a KVK or agriculture officer before applying anything.','yellow,yellowing,pasupu,పసుపు,aaku,leaf,leaves,ఆకులు','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('gen-pest','disease',NULL,'Pest management (IPM)','Identify the pest before acting. Scout the field regularly, remove badly affected parts, use traps and protect natural enemies. Use pesticides only when an expert or official advisory recommends one, follow the registered label, and wear protective clothing.','pest,insect,purugu,purugulu,keetakam,పురుగు,పురుగులు,spray,mandu,మందు','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29'),
('gen-image','disease',NULL,'Confirming a crop disease','A photo alone cannot confirm a disease. Show fresh affected plant samples to a Krishi Vigyan Kendra scientist or agriculture officer, or call the Kisan Call Centre 1800-180-1551.','disease,tegulu,rogam,తెగులు,spots,machalu,మచ్చలు,wilt','ICAR – Indian Council of Agricultural Research','https://icar.org.in','2026-12-29');
--> statement-breakpoint
INSERT INTO "announcements" (id,title_en,title_te,title_tg,body_en,body_te,body_tg) VALUES
('a1','Test your soil before the next sowing','తదుపరి విత్తనానికి ముందు భూసార పరీక్ష చేయించండి','Next sowing mundu soil test cheyinchandi','Ask your agriculture office about soil sampling and Soil Health Cards.','మట్టి నమూనా, సాయిల్ హెల్త్ కార్డు గురించి వ్యవసాయ కార్యాలయంలో అడగండి.','Soil sample, Soil Health Card gurinchi agriculture office lo adagandi.'),
('a2','Check official weather warnings','అధికారిక వాతావరణ హెచ్చరికలు చూడండి','Official weather warnings chudandi','Before spraying, irrigating or harvesting, check IMD at mausam.imd.gov.in.','పిచికారీ, నీటి తడి, కోతకు ముందు mausam.imd.gov.in లో IMD హెచ్చరికలు చూడండి.','Spray, irrigation, harvest mundu mausam.imd.gov.in lo IMD warnings chudandi.'),
('a3','Free farm advice: 1800-180-1551','ఉచిత వ్యవసాయ సలహా: 1800-180-1551','Free farm advice: 1800-180-1551','The Kisan Call Centre answers farming questions in local languages.','కిసాన్ కాల్ సెంటర్ స్థానిక భాషల్లో వ్యవసాయ ప్రశ్నలకు సమాధానం ఇస్తుంది.','Kisan Call Centre local languages lo farming doubts clear chestundi.');
--> statement-breakpoint
INSERT INTO "forum_posts" (id,author,village,body) VALUES
('p1','Sample: Ramesh','Guntur','Mirapa lo aaku mudatha kanipistundi. Meeru ela manage chestunnaru?'),
('p2','Sample: Lakshmi','Warangal','తడి-ఆరు పద్ధతితో వరిలో నీరు ఆదా అయింది. మీ అనుభవం చెప్పండి.');
--> statement-breakpoint
INSERT INTO "forum_replies" (id,post_id,author,body) VALUES
('r1','p1','Sample: Suresh','First KVK vallaki plant sample chupinchandi, tarvatha mandu vaadandi.');
