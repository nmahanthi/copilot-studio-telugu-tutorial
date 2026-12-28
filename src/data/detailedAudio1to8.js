/**
 * Full pin-to-pin instructor-led Telugu audio lecture scripts for Units u01 – u08
 * (~2.5 to 3.5 minutes each with te-IN-MohanNeural)
 */

export const detailedAudio1to8 = {
  u01: `నమస్కారం! Microsoft Copilot Studio పూర్తిస్థాయి తెలుగు ట్రైనింగ్ మాడ్యూల్ 1, యూనిట్ 1 కు స్వాగతం. ఈ యూనిట్‌లో మనం Microsoft Copilot Studio అంటే అసలు ఏమిటి, ఇది పాత Power Virtual Agents నుండి ఎలా ఎదిగింది, ఇందులో ఉండే ప్రతి భాగం ఏం పనిచేస్తుంది, మరియు కంపెనీలలో దీనిని ఎలా వాడతారు అనే విషయాలను పిన్-టు-పిన్ వివరంగా తెలుసుకుందాం.

ముందుగా ఒక చిన్న బ్యాక్‌గ్రౌండ్ చూద్దాం. 2019 నుండి 2023 వరకు మైక్రోసాఫ్ట్ దగ్గర "Power Virtual Agents" అంటే PVA అనే చాట్‌బాట్ టూల్ ఉండేది. అప్పట్లో అది కేవలం ఒక ఫ్లోచార్ట్ లాగా పనిచేసేది — అంటే మనం ముందుగానే Trigger Phrases రాసి, ఒక ప్రశ్న అడిగి, ఒక జవాబు చూపించేలా మాత్రమే డిజైన్ చేయాల్సి వచ్చేది. కానీ 2023 చివరలో మరియు 2024–2026 మధ్య మైక్రోసాఫ్ట్ దానిని పూర్తిగా అప్‌గ్రేడ్ చేసి "Microsoft Copilot Studio" గా మార్చింది.

ఇప్పుడు Copilot Studio కేవలం ఒక చాట్‌బాట్ బిల్డర్ కాదు — ఇది ఒక పూర్తిస్థాయి Enterprise AI Agent Platform! మీరు ఇందులో రెండు రకాల ఏజెంట్లను తయారు చేయవచ్చు: మొదటిది Conversational Agents — అంటే Microsoft Teams లో, మీ కంపెనీ వెబ్‌సైట్‌లో, లేదా WhatsApp లో యూజర్లతో చాట్ చేసే ఏజెంట్స్. రెండవది Autonomous Agents — అంటే యూజర్ చాట్ చేయకపోయినా, కొత్త ఈమెయిల్ రాగానే లేదా SharePoint లో కొత్త PDF అప్‌లోడ్ అవ్వగానే స్వయంగా బ్యాక్‌గ్రౌండ్‌లో మేల్కొని పనులు పూర్తి చేసే ఏజెంట్స్!

ఇప్పుడు Copilot Studio లోపల మీరు చూసే 5 ప్రధాన భాగాలను పిన్-టు-పిన్ అర్థం చేసుకుందాం.
మొదటి భాగం — Instructions మరియు Persona. మీ ఏజెంట్ ఎవరు, ఏ భాషలో మాట్లాడాలి, ఎంత మర్యాదగా ఉండాలి, మరియు తెలియని విషయాల గురించి అస్సలు ఊహించి చెప్పకూడదు అనే నియమాలను ఇక్కడ రాస్తాం.
రెండవ భాగం — Knowledge. ఇక్కడే అసలు మ్యాజిక్ ఉంది! మీరు మీ కంపెనీ Public Website లింక్, SharePoint సైట్, OneDrive ఫోల్డర్, PDF లేదా Word డాక్యుమెంట్స్, ఇంకా Dataverse టేబుల్స్ అన్నీ నేరుగా యాడ్ చేయవచ్చు. ఏజెంట్ ఆ డాక్యుమెంట్స్ చదివి, పేజీ Citation తో సహా ఖచ్చితమైన జవాబు ఇస్తుంది.
మూడవ భాగం — Topics. HR Leave Apply చేయడం, Password Reset చేయడం, లేదా Order Refund ప్రాసెస్ చేయడం లాంటి స్టెప్-బై-స్టెప్ బిజినెస్ ఫ్లోస్ అన్నీ Topics లో బిల్డ్ చేస్తాం.
నాలుగవ భాగం — Tools మరియు Actions. మీ ఏజెంట్ కేవలం మాట్లాడటమే కాదు, పనులు చేయాలి కదా? అందుకే Power Platform లో ఉన్న 1,400 పైగా Connectors — ఉదాహరణకు Outlook, Teams, ServiceNow, Salesforce, SAP, SQL Server, ఇంకా Power Automate Agent Flows మరియు MCP Servers ను Tools గా కనెక్ట్ చేస్తాం.
ఐదవ భాగం — Triggers మరియు Channels. Triggers ద్వారా Autonomous పనులు నడుస్తాయి; Channels ద్వారా మీ ఏజెంట్ Microsoft Teams, M365 Copilot, Custom Website, Mobile App, మరియు Dynamics 365 Customer Service లో పబ్లిష్ అవుతుంది.

ఇక ప్రాక్టికల్‌గా మీరు మొదలుపెట్టాలంటే: మీ బ్రౌజర్‌లో copilotstudio.microsoft.com ఓపెన్ చేసి, మీ Work లేదా School Microsoft 365 అకౌంట్‌తో సైన్ ఇన్ అవ్వండి. ఎడమవైపు మెనూలో Home, Create, Agents, Flows, Tools, మరియు Solutions అనే ట్యాబ్స్ కనిపిస్తాయి. టాప్-రైట్ కార్నర్‌లో Environment సెలెక్టర్ ఉంటుంది.

చివరిగా ఒక ముఖ్యమైన ప్రొఫెషనల్ టిప్ మరియు లైసెన్సింగ్ విషయం: నేర్చుకోవడానికి మీరు ఫ్రీ ట్రయల్ లేదా Power Apps Developer Plan వాడుకోవచ్చు. కానీ ప్రొడక్షన్ కంపెనీలలో Copilot Studio బిల్లింగ్ అనేది Copilot Credits లేదా Message Packs ఆధారంగా నడుస్తుంది — ప్రతి Classic answer, Generative answer, మరియు Autonomous action కు నిర్ణీత క్రెడిట్స్ ఖర్చవుతాయి. కాబట్టి ఎప్పుడు Classic Topic వాడాలి, ఎప్పుడు Generative AI వాడాలి అనేది మనం తర్వాతి యూనిట్లలో పిన్-టు-పిన్ నేర్చుకుంటాం. ఇప్పుడు తర్వాతి యూనిట్‌లో Environments, Solutions మరియు Governance గురించి వివరంగా చూద్దాం!`,

  u02: `యూనిట్ 2 కు స్వాగతం! ఈ యూనిట్‌లో మనం ప్రతి రియల్ కంపెనీ ప్రాజెక్టులో మరియు PL-200 లేదా Copilot Studio ఇంటర్వ్యూలలో తప్పనిసరిగా అడిగే అంశం గురించి పిన్-టు-పిన్ తెలుసుకుందాం — అదే Power Platform Environments, Solutions, ALM అంటే Application Lifecycle Management, మరియు DLP Policies!

చాలామంది బిగినర్స్ చేసే అతి పెద్ద తప్పు ఏంటంటే: Copilot Studio ఓపెన్ చేయగానే టాప్-రైట్‌లో ఉన్న "Default" Environment లోనే తమ ఏజెంట్‌ను క్రియేట్ చేసేస్తారు. కానీ ఎంటర్‌ప్రైజ్ కంపెనీలలో ఎప్పుడూ Default Environment లో ప్రొడక్షన్ ఏజెంట్లను బిల్డ్ చేయకూడదు! ఎందుకో మూడు కారణాలు చూడండి: మొదటిది, Default Environment లో కంపెనీలోని ప్రతి ఒక్క ఉద్యోగికి బై-డిఫాల్ట్ Maker పర్మిషన్స్ ఉంటాయి, కాబట్టి ఎవరైనా పొరపాటున మీ ఫ్లోస్ లేదా డేటాను మార్చే ప్రమాదం ఉంటుంది. రెండవది, అందులో సెక్యూరిటీ రోల్స్ మరియు డేటా కెపాసిటీ కంట్రోల్ సరిగ్గా ఉండవు. మూడవది, Microsoft బెస్ట్ ప్రాక్టీసెస్ ప్రకారం Dev, Test మరియు Production వేర్వేరుగా ఉండాలి.

మరి రియల్ కంపెనీలలో Environment స్ట్రక్చర్ ఎలా ఉంటుంది? కనీసం మూడు Environments ఉంటాయి:
1) Development Environment (Dev): ఇక్కడ డెవలపర్లు మరియు Copilot Studio Makers కొత్త Agents, Topics, మరియు Power Automate Flows బిల్డ్ చేస్తారు. ఇక్కడ మనం "Unmanaged Solution" వాడతాం.
2) Test లేదా UAT Environment: బిల్డ్ పూర్తయ్యాక, మన Solution ను "Managed Solution" గా ఎక్స్‌పోర్ట్ చేసి Test Environment లో ఇంపోర్ట్ చేస్తాం. ఇక్కడ QA టెస్టర్స్ మరియు బిజినెస్ యూజర్లు ప్రతి సినారియో టెస్ట్ చేస్తారు.
3) Production Environment (Prod): UAT సైన్-ఆఫ్ అయ్యాక మాత్రమే, అదే Managed Solution ను Production లో డిప్లాయ్ చేసి లైవ్ యూజర్లకు పబ్లిష్ చేస్తాం! Managed Solution లో ఎవరూ నేరుగా ప్రొడక్షన్‌లో ఎడిట్ చేయకుండా లాక్ ఉంటుంది, అంతేకాదు ఏదైనా సమస్య వస్తే సులభంగా Rollback లేదా Uninstall చేయవచ్చు.

ఇప్పుడు Solution లోపల ఏమేమి ఉంటాయో పిన్-టు-పిన్ చూద్దాం! మీరు ఎడమవైపు మెనూలో Solutions → + New solution నొక్కి, ఒక Publisher (ఉదాహరణకు contoso_) ఎంచుకుని, ఆ Solution లోపలే "+ New → Agent" క్రియేట్ చేయాలి. అప్పుడు మీ Agent, దానిలోని అన్ని Topics, Entities, Power Automate Agent Flows, Connection References, మరియు Environment Variables అన్నీ ఒకే ప్యాకేజీలో ఆటోమేటిక్‌గా ట్రాక్ అవుతాయి!
ఇక్కడ "Connection Reference" అంటే ఏమిటి? Dev లో మీరు మీ స్వంత టెస్ట్ అకౌంట్‌తో Outlook లేదా SharePoint కనెక్ట్ చేస్తారు; Prod లో కంపెనీ సర్వీస్ అకౌంట్ వాడాలి. Connection Reference వాడితే ప్రొడక్షన్‌లో ఇంపోర్ట్ చేసేటప్పుడు ఒక్క క్లిక్‌తో కనెక్షన్ మార్చుకోవచ్చు — ఏ Flow ఓపెన్ చేసి ఎడిట్ చేయాల్సిన అవసరం లేదు!

ఇక చివరిగా అత్యంత కీలకమైన సెక్యూరిటీ కాన్సెప్ట్ — DLP అంటే Data Loss Prevention Policies! Power Platform Admin Center (admin.powerplatform.microsoft.com) లో అడ్మిన్ Connectors ను మూడు గ్రూపులుగా విభజిస్తారు: Business, Non-Business, మరియు Blocked. ఉదాహరణకు SharePoint మరియు Dataverse ను Business గ్రూప్‌లో పెట్టి, X/Twitter లేదా వ్యక్తిగత Gmail ను Non-Business లేదా Blocked లో పెడతారు. దీనివల్ల ఒకే ఏజెంట్‌లో కంపెనీ SharePoint డేటా తీసుకుని వ్యక్తిగత Gmail కు పంపడానికి ప్రయత్నిస్తే, Copilot Studio వెంటనే "Blocked by DLP Policy" అని ఆపేస్తుంది! అలాగే ఒక అడ్మిన్ Power Platform Admin Center లో Copilot Studio కోసం Generative AI ఫీచర్లు లేదా Web Search అనుమతించాలో లేదో కూడా కంట్రోల్ చేయగలరు.

ఈ యూనిట్ నుండి మీరు గుర్తుంచుకోవాల్సిన గోల్డెన్ రూల్: ఎప్పుడూ Default Environment వద్దు — ముందుగా ఒక Solution క్రియేట్ చేసి, ఆ Solution లోపలే మీ Agent మరియు Flows అన్నీ బిల్డ్ చేయండి! తర్వాతి యూనిట్ 3 లో మనం స్టెప్-బై-స్టెప్ మన మొదటి ఏజెంట్‌ను క్రియేట్ చేద్దాం.`,

  u03: `యూనిట్ 3 కు స్వాగతం! ఇప్పుడు మనం ప్రాక్టికల్‌గా Copilot Studio లో మన మొదటి ఏజెంట్‌ను ఎలా క్రియేట్ చేయాలో, ప్రతి ఒక్క ఫీల్డ్‌లో ఏం రాయాలో, మరియు ప్రొఫెషనల్ Instructions ఎలా డిజైన్ చేయాలో పిన్-టు-పిన్ నేర్చుకుందాం.

మీరు మీ Development Environment లోకి వెళ్ళి, ఎడమవైపు మెనూలో "Agents" క్లిక్ చేసి, పైన ఉన్న "+ New agent" బటన్ నొక్కగానే మీకు రెండు మార్గాలు కనిపిస్తాయి.
మొదటి మార్గం: "Describe" — ఇక్కడ మీరు సహజ భాషలో "I want an HR helpdesk agent for Indian employees" అని చాట్ చేస్తే Copilot Studio ఆటోమేటిక్‌గా పేరు, వివరణ, మరియు ప్రాథమిక Instructions రాసిస్తుంది. ఇది కొత్తవారికి త్వరగా డెమో చేయడానికి బాగుంటుంది.
రెండవ మార్గం: కుడివైపు క్రింద ఉన్న "Skip to configure" బటన్! ప్రొఫెషనల్ డెవలపర్లు మరియు సొల్యూషన్ ఆర్కిటెక్ట్స్ ఎప్పుడూ "Skip to configure" నే ఎంచుకుంటారు. ఎందుకంటే ఇక్కడ మీకు ప్రతి ఒక్క ఫీల్డ్ మీద 100% కంట్రోల్ ఉంటుంది.

ఇప్పుడు "Skip to configure" స్క్రీన్‌లో కనిపించే ప్రతి ఫీల్డ్‌ను పిన్-టు-పిన్ పరిశీలిద్దాం:
1) Name: ఇది మీ ఏజెంట్ పేరు — ఉదాహరణకు "Contoso HR & IT Support Agent". ఇది Microsoft Teams మరియు వెబ్ చాట్ హెడర్‌లో యూజర్లకు నేరుగా కనిపిస్తుంది కాబట్టి స్పష్టంగా, షార్ట్‌గా ఉండాలి.
2) Icon: మీ కంపెనీ లోగో లేదా క్లీన్ ఐకాన్ అప్‌లోడ్ చేసుకోవచ్చు.
3) Description: చాలామంది దీనిని లైట్ తీసుకుంటారు, కానీ ఇది అత్యంత ముఖ్యం! Generative Orchestration మరియు Microsoft 365 Copilot మీ ఏజెంట్ ఏం చేస్తుందో అర్థం చేసుకోవడానికి ఈ Description నే చదువుతాయి. ఉదాహరణకు: "Helps Contoso India employees with HR leave policies, reimbursement rules, IT password resets, and support tickets in Telugu and English." అని క్లియర్‌గా రాయండి.
4) Instructions: ఇదే మీ ఏజెంట్ యొక్క బ్రెయిన్ మరియు రూల్‌బుక్! ఇక్కడ మీరు 4 స్పష్టమైన విభాగాలుగా Instructions రాయాలి:
   - మొదటిది Role & Tone: "You are a polite, concise HR and IT Support Specialist."
   - రెండవది Language Rule: "If the user writes in Telugu or Tenglish, respond clearly in polite Telugu while keeping technical terms in English. If the user writes in English, respond in crisp English."
   - మూడవది Strict Grounding & Refusal: "Answer ONLY from configured Knowledge sources and approved Tools. Never guess salary figures, leave balances, or unverified policies. Always cite the document name."
   - నాలుగవది Fallback & Escalation: "If the user asks for human help or you cannot find verified info, offer to escalate to a live HR/IT engineer."
5) Knowledge: ఇక్కడే "+ Add knowledge" నొక్కి మీ కంపెనీ Public Website URL లేదా SharePoint లింక్ ఇవ్వవచ్చు. ఒకవేళ ఇప్పుడే లేకపోతే తర్వాత Overview పేజీలో యాడ్ చేసుకోవచ్చు.
6) Language (Primary & Secondary Languages): Create నొక్కిన తర్వాత Settings → Languages లో మీరు Primary Language English గా ఉంచి, Secondary Languages గా Telugu లేదా ఇతర భాషలను యాడ్ చేసుకోవచ్చు — అంతేకాదు Generative AI నాచురల్‌గా తెలుగు మరియు Tenglish ను అద్భుతంగా అర్థం చేసుకుంటుంది!

అన్నీ నింపి "Create" బటన్ నొక్కగానే సుమారు 20 నుండి 30 సెకన్లలో Copilot Studio బ్యాకెండ్‌లో Dataverse లో మీ ఏజెంట్‌ను ప్రొవిజన్ చేస్తుంది. ఆ తర్వాత మీకు Overview పేజీ ఓపెన్ అవుతుంది. ఈ Overview పేజీలోనే మీ ఏజెంట్ యొక్క మొత్తం కంట్రోల్ సెంటర్ ఉంటుంది: పైన Details & Instructions, మధ్యలో Knowledge, Tools, Triggers, మరియు కుడివైపు వెంటనే టెస్ట్ చేసుకోవడానికి "Test your agent" చాట్ విండో!

ఒక ముఖ్యమైన ప్రో టిప్: మీరు Instructions లో ఎప్పుడైనా మార్పు చేస్తే, క్రింద ఉన్న Save బటన్ నొక్కడం మర్చిపోకండి — Save చేసిన తర్వాతే కుడివైపు Test Pane లో కొత్త ప్రవర్తన కనిపిస్తుంది. తర్వాతి యూనిట్ 4 లో మనం Declarative Agents మరియు Custom Standalone Copilot Studio Agents మధ్య ఉన్న కీలక తేడాలను పిన్-టు-పిన్ చూద్దాం!`,

  u04: `యూనిట్ 4 కు స్వాగతం! ఈ యూనిట్‌లో మైక్రోసాఫ్ట్ ఎకోసిస్టమ్‌లో చాలామందికి కన్ఫ్యూజన్ కలిగించే ఒక ముఖ్యమైన ఆర్కిటెక్చర్ ప్రశ్నను పూర్తిగా క్లియర్ చేసుకుందాం — అదే Declarative Agents vs Custom Standalone Copilot Studio Agents! మీరు ఒక క్లయింట్ ప్రాజెక్ట్ డిజైన్ చేసేటప్పుడు లేదా జాబ్ ఇంటర్వ్యూలో "ఈ సినారియోకు ఏ ఏజెంట్ వాడాలి?" అని అడిగితే, ఈ యూనిట్ విన్న తర్వాత మీరు 100% కాన్ఫిడెన్స్‌తో సమాధానం చెప్పగలరు.

ముందుగా "Declarative Agent" అంటే ఏమిటో చూద్దాం. మీ కంపెనీలోని ఉద్యోగులందరికీ ఇప్పటికే Microsoft 365 Copilot లైసెన్స్ ఉండి, వాళ్ళు రోజూ Microsoft 365 Copilot Chat (Teams లేదా Word/Outlook పక్కన) వాడుతున్నారు అనుకోండి. వాళ్ళు వేరే కొత్త యాప్ ఓపెన్ చేయకుండానే, అక్కడే "@HRPolicyAgent" అని పిలిచి తమ HR SharePoint ఫైల్స్ గురించి అడగాలి, లేదా ఒక ServiceNow టికెట్ క్రియేట్ చేయాలి. ఇలాంటి సందర్భంలో మనం "Declarative Agent" బిల్డ్ చేస్తాం!
Copilot Studio లో ఎడమవైపు మెనూలో Agents → Microsoft 365 Copilot → + Add agent ద్వారా దీనిని 10 నిమిషాల్లో తయారు చేయవచ్చు. దీనికి "Declarative" అని పేరు ఎందుకు వచ్చింది అంటే — మీరు కేవలం ఏం కావాలో డిక్లేర్ చేస్తారు: Instructions + Scoped Knowledge (ఉదా: ఒక ప్రత్యేక SharePoint లైబ్రరీ) + కొన్ని Actions/Connectors + Conversation Starters! ఇది మైక్రోసాఫ్ట్ యొక్క ప్రధాన M365 Copilot బ్రెయిన్ మరియు సెక్యూరిటీ పైన తేలికగా రన్ అవుతుంది.
కానీ దీని పరిమితులు ఏమిటి? ఇందులో మీరు కస్టమ్ Topics ఫ్లోచార్ట్ బిల్డ్ చేయలేరు, Power Fx వేరియబుల్స్ & కండిషన్ బ్రాంచింగ్ రాయలేరు, Autonomous Event Triggers పెట్టలేరు, మరియు దీనిని మీ కంపెనీ పబ్లిక్ వెబ్‌సైట్‌లో లేదా WhatsApp లో బయటి కస్టమర్లకు పబ్లిష్ చేయలేరు!

ఇప్పుడు "Custom Standalone Copilot Studio Agent" అంటే ఏమిటో చూద్దాం! మీరు Copilot Studio లో Agents → + New agent క్లిక్ చేసి తయారు చేసేదే పూర్తిస్థాయి Custom Agent. ఇందులో మీకు 100% ఫుల్ పవర్ ఉంటుంది:
1) కస్టమ్ Authoring Canvas — Topics, Question Nodes, Condition Branches, Entities, మరియు Power Fx ఫార్ములాలు.
2) పూర్తి Orchestration కంట్రోల్ — Classic Mode లేదా Generative Orchestration, కస్టమ్ LLM మోడల్ ఎంపిక, మరియు Content Moderation కంట్రోల్.
3) Autonomous Event Triggers — కొత్త ఈమెయిల్, SharePoint ఫైల్, లేదా Dataverse రికార్డ్ రాగానే స్వయంగా పనిచేసే ఏజెంట్స్.
4) Multi-Channel Publishing — Microsoft Teams, M365 Copilot, మీ పబ్లిక్ కంపెనీ వెబ్‌సైట్, మొబైల్ యాప్, Facebook, WhatsApp, మరియు Dynamics 365 Voice IVR లో కూడా పబ్లిష్ చేయవచ్చు!
5) Custom Authentication — బయటి కస్టమర్ల కోసం No Authentication లేదా Manual OAuth2 లాగిన్ సెట్ చేయవచ్చు.

ఇప్పుడు రియల్ ఇంటర్వ్యూ సినారియోలతో సులభంగా గుర్తుంచుకుందాం:
- సినారియో A: "మా ఇంటర్నల్ సేల్స్ టీమ్‌కు M365 Copilot లైసెన్స్ ఉంది. వాళ్ళు కేవలం Sales SharePoint ఫోల్డర్ నుండి ప్రపోజల్స్ వెతికి సమ్మరైజ్ చేసే చిన్న ఏజెంట్ కావాలి." → సమాధానం: Declarative Agent! త్వరగా బిల్డ్ అవుతుంది, అదనపు ఖర్చు ఉండదు.
- సినారియో B: "మా ఈ-కామర్స్ పబ్లిక్ వెబ్‌సైట్‌లో కస్టమర్లు తమ ఆర్డర్ ట్రాక్ చేయాలి, OTP వెరిఫై చేసి రీఫండ్ అప్లై చేయాలి, లేకపోతే లైవ్ ఏజెంట్‌కు ట్రాన్స్‌ఫర్ అవ్వాలి." → సమాధానం: Custom Standalone Copilot Studio Agent!
- సినారియో C: "కొత్త ఇన్వాయిస్ ఈమెయిల్ రాగానే ఆటోమేటిక్‌గా SAP లో చెక్ చేసి Teams లో Approval పంపే ఏజెంట్ కావాలి." → సమాధానం: Autonomous Custom Copilot Studio Agent!

ఇంతటితో మాడ్యూల్ 1 పూర్తయింది! ఇప్పుడు మాడ్యూల్ 2, యూనిట్ 5 లో Copilot Studio యొక్క గుండెకాయ అయిన System Topics మరియు Custom Topics గురించి పిన్-టు-పిన్ నేర్చుకుందాం.`,

  u05: `మాడ్యూల్ 2, యూనిట్ 5 కు స్వాగతం! ఇక్కడి నుండి మనం Copilot Studio లో నిజమైన హ్యాండ్స్-ఆన్ డెవలప్‌మెంట్ లోకి అడుగుపెడుతున్నాం. ఈ యూనిట్‌లో Topics అంటే ఏమిటి, System Topics vs Custom Topics మధ్య తేడా ఏమిటి, మరియు ప్రతి ఒక్క System Topic ఏ సమయంలో ఫైర్ అవుతుందో పిన్-టు-పిన్ చూద్దాం.

ముందుగా Topic అంటే ఏమిటి? ఒక కస్టమర్ లేదా ఉద్యోగి మీ ఏజెంట్‌తో మాట్లాడేటప్పుడు, ఒక్కో నిర్దిష్ట పనిని లేదా సంభాషణ ప్రవాహాన్ని నడిపే బ్లూప్రింట్ నే Topic అంటారు. ఉదాహరణకు "Check Leave Balance" ఒక Topic, "Apply Sick Leave" ఇంకో Topic, "IT Laptop Issue" మరొక Topic. మీరు మీ Agent లోపల పైన ఉన్న Topics ట్యాబ్ ఓపెన్ చేయగానే రెండు సబ్-ట్యాబ్స్ కనిపిస్తాయి: Custom మరియు System.

ముందుగా System Topics గురించి పిన్-టు-పిన్ తెలుసుకుందాం! ఇవి మైక్రోసాఫ్ట్ ప్రతి కొత్త ఏజెంట్‌తో ఆటోమేటిక్‌గా ఇచ్చే రెడీమేడ్ లైఫ్‌సైకిల్ ఫ్లోస్. వీటిని మీరు డిలీట్ చేయలేరు, కానీ ఓపెన్ చేసి మీ కంపెనీ స్టైల్ మరియు తెలుగు భాషకు తగ్గట్టుగా కస్టమైజ్ చేసుకోవచ్చు లేదా అవసరమైతే Turn Off చేయవచ్చు. ముఖ్యమైన 7 System Topics ఇవే:
1) Conversation Start: యూజర్ చాట్ విండో ఓపెన్ చేయగానే (మెసేజ్ టైప్ చేయకముందే!) ఆటోమేటిక్‌గా వెల్కమ్ మెసేజ్ చూపిస్తుంది. ఇక్కడే మీరు మీ తెలుగు వెల్కమ్ మెసేజ్ మరియు Quick Reply బటన్లు పెట్టాలి!
2) Greeting: యూజర్ "Hi", "Hello", "నమస్కారం" అని టైప్ చేసినప్పుడు రన్ అవుతుంది.
3) Conversational boosting: ఇది చాలా ముఖ్యమైన System Topic! యూజర్ అడిగిన ప్రశ్నకు ఏ Custom Topic మ్యాచ్ కానప్పుడు, ఈ Topic ఆటోమేటిక్‌గా రన్ అయి, లోపల ఉన్న Create generative answers నోడ్ ద్వారా మీ SharePoint, Website, లేదా PDF Knowledge Sources నుండి జవాబు వెతికి ఇస్తుంది!
4) Fallback: యూజర్ ప్రశ్నకు ఏ Custom Topic మ్యాచ్ అవ్వకపోతే, మరియు Conversational boosting లో కూడా సమాధానం దొరకకపోతే, అప్పుడు Fallback Topic రన్ అవుతుంది! డిఫాల్ట్‌గా ఇది ఒక కౌంటర్ ("System.FallbackCount") ఉంచుకుంటుంది: మొదటి రెండు సార్లు "క్షమించండి, మళ్ళీ కొంచెం వివరంగా అడగండి" అంటుంది; మూడవ సారి కూడా అర్థం కాకపోతే ఆటోమేటిక్‌గా Escalate Topic కు Redirect చేస్తుంది!
5) Escalate: యూజర్ "Talk to human", "Agent", "Manager" అన్నప్పుడు రన్ అవుతుంది. ఇక్కడ మీరు Dynamics 365 Customer Service (Omnichannel) కు లైవ్ ట్రాన్స్‌ఫర్ నోడ్ పెట్టవచ్చు, లేదా ఒక Support Ticket క్రియేట్ చేసే Flow కాల్ చేయవచ్చు.
6) End of Conversation: పని పూర్తయ్యాక "మీ సమస్య పరిష్కారమైందా?" అని అడిగి, 1 నుండి 5 స్టార్స్ CSAT రేటింగ్ కలెక్ట్ చేస్తుంది — ఇదే తర్వాత మీ Analytics Dashboard లో CSAT స్కోర్‌గా కనిపిస్తుంది!
7) On Error: ఏదైనా Connector లేదా Flow క్రాష్ అయితే యూజర్‌కు గందరగోళమైన టెక్నికల్ ఎర్రర్ చూపించకుండా, మర్యాదగా క్షమాపణ చెప్పి ఎర్రర్ కోడ్ లాగ్ చేయడానికి వాడతారు.

ఇప్పుడు Custom Topics ఎలా క్రియేట్ చేయాలో చూద్దాం! Topics ట్యాబ్‌లో + Add a topic నొక్కగానే రెండు ఆప్షన్స్ వస్తాయి: From blank (సున్నా నుండి మీరే బిల్డ్ చేయడానికి) లేదా Create from description with Copilot (మీరు ఇంగ్లీష్‌లో వివరిస్తే ఆటోమేటిక్‌గా నోడ్స్ జనరేట్ చేస్తుంది).
ప్రతి Custom Topic పైభాగంలో ఒక Trigger Node ఉంటుంది. Classic మోడ్‌లో మీరు ఇక్కడ 5 నుండి 10 భిన్నమైన Trigger Phrases ఇవ్వాలి — ఉదాహరణకు "Apply leave", "I need sick leave", "సెలవు కావాలి", "Request time off". కానీ Generative Orchestration మోడ్‌లో మీరు Description ఫీల్డ్‌ను స్పష్టంగా రాయాలి: "Use this topic when an employee wants to submit a new leave request or check leave approval status."

ఒక ముఖ్యమైన ప్రో టిప్: మీరు ఒక Topic ను తాత్కాలికంగా ఆపాలనుకుంటే డిలీట్ చేయనక్కర్లేదు — Topics లిస్ట్‌లో దాని పక్కన ఉన్న Status Toggle ను Off చేస్తే చాలు! తర్వాతి యూనిట్ 6 లో Authoring Canvas లోని ప్రతి ఒక్క Node ను పిన్-టు-పిన్ ప్రాక్టికల్‌గా నేర్చుకుందాం.`,

  u06: `యూనిట్ 6 కు స్వాగతం! ఈ యూనిట్‌లో మనం Copilot Studio యొక్క Authoring Canvas లోకి వెళ్ళి, మీరు "+" బటన్ నొక్కినప్పుడు కనిపించే ప్రతి ఒక్క Node ఏం చేస్తుంది, దాని Properties లో ఏం సెట్టింగ్స్ ఉంటాయి, మరియు ప్రొఫెషనల్ ఫ్లోస్ ఎలా నిర్మించాలో పిన్-టు-పిన్ నేర్చుకుందాం.

మీరు ఒక Custom Topic ఓపెన్ చేయగానే, పైన Trigger Node ఉంటుంది. దాని క్రింద ఉన్న చిన్న (+) ఐకాన్ క్లిక్ చేస్తే 6 ప్రధాన నోడ్ కేటగిరీలు కనిపిస్తాయి. ఒక్కొక్కటి వివరంగా చూద్దాం:

1) Send a message Node: యూజర్‌కు సమాధానం చూపించడానికి వాడతారు. కానీ చాలామందికి తెలియని ప్రో ఫీచర్లు ఇందులో ఉన్నాయి:
   - "+ Add" నొక్కి మీరు కేవలం టెక్స్ట్ మాత్రమే కాదు — Image, Video, Basic Card, Adaptive Card, మరియు Quick Replies (క్లిక్ చేయగల బటన్లు) యాడ్ చేయవచ్చు!
   - "Message variations" ద్వారా ఒకే సమాధానాన్ని 3 వేర్వేరు విధాలుగా రాస్తే, ప్రతిసారి బాట్ రోబోట్‌లా ఒకే మాట చెప్పకుండా సహజంగా మాట్లాడుతుంది.
   - "Speech" ట్యాబ్‌లో వాయిస్ ఛానెల్స్ (IVR/Phone) కోసం ప్రత్యేకంగా మాట్లాడే టెక్స్ట్ ఇవ్వవచ్చు.

2) Ask a question Node: యూజర్ నుండి సమాచారం సేకరించడానికి అత్యంత కీలకమైన నోడ్! ఇందులో మూడు ముఖ్యమైన భాగాలు ఉంటాయి:
   - మొదటిది: ప్రశ్న టెక్స్ట్ (ఉదా: "దయచేసి మీ ఆర్డర్ నంబర్ చెప్పండి").
   - రెండవది: Identify — యూజర్ ఇచ్చే సమాధానం ఏ రకమైన డేటా? "Multiple choice options" పెడితే యూజర్‌కు బటన్లు కనిపిస్తాయి. లేదా "User's entire response" అంటే యూజర్ టైప్ చేసిన పూర్తి వాక్యం సేవ్ అవుతుంది. లేదా Email, City, Date, Custom Regex లాంటి Entity ఎంచుకోవచ్చు!
   - మూడవది: Save user response as — ఇక్కడ ఆటోమేటిక్‌గా "Var1" అని పేరు వస్తుంది. ప్రో రూల్: ఎప్పుడూ "Var1", "Var2" అని వదిలేయకండి! దాన్ని క్లిక్ చేసి "OrderID" లేదా "LeaveReason" అని అర్థవంతమైన పేరుగా రీనేమ్ చేయండి!
   - ఇంకా Question Node లోపల మూడు చుక్కలు (⋯) → Properties → Question behavior లోకి వెళ్తే సూపర్ సెట్టింగ్స్ ఉంటాయి: యూజర్ తప్పు ఫార్మాట్ ఇస్తే ఎన్నిసార్లు మళ్ళీ అడగాలి (How many reprompts, డిఫాల్ట్ 2), తప్పు ఇస్తే ఏ మెసేజ్ చూపించాలి (Retry prompt), మరియు యూజర్ మధ్యలో వేరే ప్రశ్న అడిగితే Allow switching to another topic ఆన్ లో ఉంచాలా వద్దా అనేది ఇక్కడే కంట్రోల్ చేయవచ్చు!

3) Add a condition Node: ఇదే మీ if-else లాజిక్! ఉదాహరణకు ఒక Condition Node పెట్టి, "Topic.LeaveType is equal to "Sick Leave"" అయితే ఒక బ్రాంచ్, "Topic.Days > 3" అయితే మేనేజర్ అప్రూవల్ బ్రాంచ్, మరియు చివర్లో ఎప్పుడూ All other conditions అనే డిఫాల్ట్ బ్రాంచ్ ఉంటుంది. మీరు సింపుల్ డ్రాప్‌డౌన్ బదులు "Change to formula" క్లిక్ చేసి సంక్లిష్టమైన Power Fx కండిషన్స్ కూడా రాయవచ్చు!

4) Variable management Node: ఇందులో మూడు ముఖ్యమైన యాక్షన్స్ ఉంటాయి:
   - Set a variable value: ఒక కొత్త వేరియబుల్ క్రియేట్ చేయడానికి లేదా Power Fx ఫార్ములాతో విలువ లెక్కించడానికి.
   - Parse value: API నుండి వచ్చిన JSON స్ట్రింగ్‌ను స్ట్రక్చర్డ్ ఆబ్జెక్ట్/టేబుల్‌గా మార్చడానికి!
   - Clear variable values: ఫ్లో పూర్తయ్యాక పాత వేరియబుల్స్ క్లియర్ చేయడానికి (మళ్ళీ అదే Topic రన్ చేసినప్పుడు పాత OrderID అడ్డు రాకుండా ఉండటానికి ఇది చాలా ముఖ్యం!).

5) Topic management Node:
   - Go to another topic (Redirect): ఒక పెద్ద Topic లో 50 నోడ్స్ పెట్టకుండా, "Verify OTP" లేదా "Create Ticket" లాంటి రీయూజబుల్ సబ్-టాపిక్స్ తయారు చేసి ఇక్కడి నుండి కాల్ చేయవచ్చు! పైగా Input మరియు Output వేరియబుల్స్ కూడా పాస్ చేయవచ్చు.
   - End current topic vs End all topics vs End conversation: వీటి తేడా గుర్తుంచుకోండి — End current topic అంటే సబ్-టాపిక్ ముగించి పేరెంట్ Topic కు తిరిగి వెళ్తుంది; End conversation అంటే మొత్తం చాట్ ముగించి CSAT ఫీడ్‌బ్యాక్ అడుగుతుంది.

6) Add a tool Node: ఇక్కడి నుండే మీరు Power Automate Agent Flows, Connectors, AI Builder Prompts, లేదా Create Generative Answers నోడ్స్ ను మీ ఫ్లో మధ్యలో కాల్ చేస్తారు!

చివరిగా ఒక ప్రో డెవలపర్ షార్ట్‌కట్: Authoring Canvas టాప్-రైట్‌లో మూడు చుక్కలు (⋯) → "Open code editor" క్లిక్ చేస్తే, మీ మొత్తం Topic క్లీన్ YAML కోడ్ లాగా కనిపిస్తుంది! పెద్ద ఫ్లోస్ కాపీ చేయడానికి, వెతకడానికి, లేదా త్వరగా ఎడిట్ చేయడానికి సీనియర్ డెవలపర్లు ఈ YAML కోడ్ ఎడిటర్‌ను తరచుగా వాడతారు. తర్వాతి యూనిట్ 7 లో Entities మరియు Smart Slot Filling గురించి పిన్-టు-పిన్ చూద్దాం!`,

  u07: `యూనిట్ 7 కు స్వాగతం! ఒక సాధారణ రోబోటిక్ బాట్‌కు మరియు ఒక స్మార్ట్, ప్రొఫెషనల్ Copilot Studio ఏజెంట్‌కు మధ్య ఉన్న అతి పెద్ద UX తేడా ఏంటో తెలుసా? అదే Entities మరియు Smart Slot Filling! ఈ యూనిట్‌లో దీన్ని పిన్-టు-పిన్ అర్థం చేసుకుందాం.

ముందుగా ఒక రియల్-లైఫ్ కస్టమర్ అనుభవం ఊహించుకోండి. ఒక కస్టమర్ చాట్ ఓపెన్ చేసి ఇలా టైప్ చేశాడు: "నా ఆర్డర్ ORD-4821 ని హైదరాబాద్ అడ్రస్‌కు మార్చండి."
ఒక సాధారణ బాట్ ఏం చేస్తుంది? ముందు "మీ ఆర్డర్ నంబర్ ఏంటి?" అని అడుగుతుంది, తర్వాత "ఏ సిటీకి మార్చాలి?" అని మళ్ళీ అడుగుతుంది! కస్టమర్‌కు చిరాకు వస్తుంది — "నేను ఇప్పుడే చెప్పాను కదా!" అని చాట్ క్లోజ్ చేసేస్తాడు.
ఇప్పుడు Entities + Slot Filling ఉన్న ప్రొఫెషనల్ Copilot Studio ఏజెంట్ ఏం చేస్తుందో చూడండి! కస్టమర్ ఆ ఒక్క వాక్యం పంపగానే, Copilot Studio లోపల ఉన్న NLU ఇంజిన్ ఆ వాక్యాన్ని స్కాన్ చేసి: "ఆహా! ఇందులో "ORD-4821" అనేది OrderID Entity, "Hyderabad" అనేది City Entity!" అని గుర్తించి, వెంటనే ఆ రెండు విలువలను "Topic.OrderID" మరియు "Topic.City" వేరియబుల్స్‌లో సేవ్ చేసుకుంటుంది. ఆ తర్వాత మీ Topic లో ఉన్న "Ask for OrderID" మరియు "Ask for City" అనే రెండు Question Nodes ను ఆటోమేటిక్‌గా Skip చేసి, నేరుగా మూడవ స్టెప్ అయిన అప్‌డేట్ కన్ఫర్మేషన్‌కు వెళ్ళిపోతుంది! ఇదే Proactive Slot Filling!

ఇప్పుడు Copilot Studio లో ఉన్న 3 రకాల Entities ను పిన్-టు-పిన్ చూద్దాం. వీటిని చూడటానికి ఎడమవైపు లేదా టాప్-రైట్ Settings → Entities లోకి వెళ్ళండి:

1) Prebuilt Entities: మైక్రోసాఫ్ట్ మన కోసం ముందుగానే ట్రైన్ చేసి ఇచ్చిన 25+ స్మార్ట్ Entities ఇక్కడ ఉంటాయి — ఉదాహరణకు "Age", "Boolean" (Yes/No), "City", "Color", "Country", "Date and time", "Email", "Money", "Number", "Organization", "Person name", "Phone number", "URL", "Zip code". ఉదాహరణకు యూజర్ "Next Monday at 5 PM" అని రాసినా, "Date and time" Entity దానిని ఆటోమేటిక్‌గా ఖచ్చితమైన ISO డేట్ & టైమ్ గా మార్చి ఇస్తుంది!

2) Custom Closed List Entity: మీ కంపెనీకి మాత్రమే ప్రత్యేకమైన ప్రొడక్ట్స్, డిపార్ట్‌మెంట్స్, లేదా సెలవుల రకాల కోసం ఇది వాడతారు! Settings → Entities → + Add an entity → New entity → Closed list ఎంచుకోండి.
   - ఉదాహరణకు "LeaveType" అనే Entity లో మీరు 3 లిస్ట్ ఐటమ్స్ యాడ్ చేస్తారు: "Sick Leave", "Casual Leave", "Earned Leave".
   - ఇక్కడే అసలు ప్రో సీక్రెట్ — Synonyms! "Sick Leave" పక్కన "+ Synonyms" క్లిక్ చేసి "medical leave", "fever", "unwell", "health issue", "అనారోగ్యం" అని యాడ్ చేయండి!
   - ఇంకా క్రింద ఉన్న Smart matching టోగుల్‌ను ON చేయండి! దీనివల్ల యూజర్ "medcal leev" అని స్పెల్లింగ్ తప్పు రాసినా Copilot Studio దాన్ని "Sick Leave" గా ఖచ్చితంగా గుర్తిస్తుంది!

3) Custom Regular Expression (Regex) Entity: ఒక స్థిరమైన ఫార్మాట్ ఉన్న కోడ్స్ లేదా నంబర్ల కోసం Closed List పనిచేయదు — లక్షల ఆర్డర్ నంబర్లు మనం లిస్ట్ చేయలేం కదా! అప్పుడే Regex Entity వాడాలి.
   - ఉదాహరణకు మీ కంపెనీ ఆర్డర్ నంబర్లు "ORD-4821" ఫార్మాట్‌లో ఉంటే, Regex Entity లో "ORD-[0-9]{4,6}" అని రాయండి.
   - ఎంప్లాయీ ఐడీ "EMP-1024" కోసం "EMP-\d{4}" అని రాయండి.
   - భారతీయ పిన్‌కోడ్ (6 అంకెలు) కోసం "\b[1-9][0-9]{5}\b" అని రాయండి!

ఇప్పుడు Slot Filling పనిచేయాలంటే మీరు తప్పక చెక్ చేయాల్సిన రెండు సెట్టింగ్స్:
మొదటిది: మీ Topic లో ఉన్న "Ask a question" నోడ్ లో Identify క్రింద మీరు క్రియేట్ చేసిన Entity ని సెలెక్ట్ చేయండి.
రెండవది: ఆ Question Node యొక్క Properties → Question behavior లో "Skip question" ఆప్షన్ *"Allow question to be skipped if variable already has a value"* (డిఫాల్ట్) మీద ఉండేలా చూసుకోండి. ఒకవేళ సెక్యూరిటీ కోసం ప్రతిసారి మళ్ళీ అడగాలనుకుంటే (ఉదా: Delete Confirmation), అప్పుడు మాత్రమే "Ask every time" ఎంచుకోండి!

ఇలా Entities & Slot Filling వాడితే మీ బాట్ Abandon Rate సగానికి పడిపోతుంది. తర్వాతి యూనిట్ 8 లో Variables Scopes మరియు Power Fx ఫార్ములాలను పిన్-టు-పిన్ ప్రాక్టీస్ చేద్దాం!`,

  u08: `యూనిట్ 8 కు స్వాగతం! ఈ యూనిట్‌లో మనం Copilot Studio లోని 4 Variable Scopes మరియు Power Fx Formulas ను పిన్-టు-పిన్ నేర్చుకుందాం. చాలామంది నాన్-కోడర్స్ "ఫార్ములాస్" అనగానే భయపడతారు — కానీ Power Fx అచ్చం Microsoft Excel ఫార్ములాలాగా చాలా సులభంగా ఉంటుంది, పైగా దీనితో మీరు Power Automate కాల్ చేయకుండానే చాట్ లోపలే లైవ్ డేటా ప్రాసెసింగ్ చేయవచ్చు!

ముందుగా Copilot Studio లో ఉండే 4 Variable Scopes స్పష్టంగా చూద్దాం:

1) Topic Variables ("Topic.*"): మీరు ఒక Question Node లేదా Set Variable Node క్రియేట్ చేసినప్పుడు బై-డిఫాల్ట్ అది Topic Variable అవుతుంది. ఇది కేవలం ఆ ఒక్క Topic రన్ అవుతున్నంత వరకే బతికి ఉంటుంది — వేరే Topic లోకి వెళ్తే ఇది కనిపించదు. తాత్కాలిక విలువలకు (ఉదా: "Topic.OrderID", "Topic.FeedbackText") ఇదే బెస్ట్.
   - ప్రో ఫీచర్: Variable Properties లో "Receive values from other topics" (Input) లేదా "Return values to original topics" (Output) టిక్ చేస్తే, మీరు Redirect Node ద్వారా వేరే Topics తో డేటా షేర్ చేసుకోవచ్చు!

2) Global Variables ("Global.*"): ఒక వేరియబుల్‌ను మొత్తం సంభాషణ అంతటా ఏ Topic లోనైనా వాడుకోవాలనుకుంటే, Variable Properties లో Usage → Global (any topic can access) ఎంచుకోండి! ఉదాహరణకు Greeting Topic లో యూజర్ "తెలుగు" ఎంచుకుంటే "Global.PreferredLanguage = "Telugu"" అని సేవ్ చేస్తాం. ఆ తర్వాత యూజర్ ఏ Topic ఓపెన్ చేసినా "Global.PreferredLanguage" అందుబాటులో ఉంటుంది. అలాగే CRM నుండి తెచ్చిన "Global.CustomerTier = "VIP"" ను అన్ని Topics లో వాడుకోవచ్చు.

3) System Variables ("System.*"): ఇవి మైక్రోసాఫ్ట్ ఆటోమేటిక్‌గా ఇచ్చే రీడ్-ఓన్లీ వేరియబుల్స్! రియల్ ప్రాజెక్టులలో మీరు రోజూ వాడే ముఖ్యమైన System Variables ఇవే:
   - "System.User.DisplayName" మరియు "System.User.Email" — Microsoft Entra ID ద్వారా లాగిన్ అయిన ఉద్యోగి పేరు & ఈమెయిల్!
   - "System.User.IsLoggedIn" — యూజర్ లాగిన్ అయ్యాడా లేదా (True/False).
   - "System.Activity.Text" — యూజర్ ఇప్పుడే టైప్ చేసిన చివరి మెసేజ్.
   - "System.Channel" — యూజర్ Microsoft Teams నుండి వచ్చాడా, Web Chat నుండా, లేదా WhatsApp నుండా అని చెప్తుంది! (దీన్ని బట్టి మీరు Teams లో Adaptive Card, WhatsApp లో సింపుల్ టెక్స్ట్ చూపించవచ్చు!)
   - "System.FallbackCount" — వరుసగా ఎన్నిసార్లు Fallback ఫైర్ అయిందో లెక్కిస్తుంది.

4) Environment Variables ("Env.*"): ఇవి ALM అంటే Dev నుండి Prod డిప్లాయ్‌మెంట్‌కు ప్రాణం! ఉదాహరణకు మీ ఏజెంట్ Dev లో "test-support@contoso.com" కు, Prod లో "live-support@contoso.com" కు ఈమెయిల్ పంపాలి. Solution లో "Env.SupportEmail" అనే Environment Variable క్రియేట్ చేసి, Topic లో దాన్ని వాడితే — ప్రొడక్షన్‌కు మూవ్ చేసినప్పుడు ఒక్క Topic కూడా ఎడిట్ చేయనక్కర్లేదు!

ఇప్పుడు మీరు రోజువారీ Copilot Studio ప్రాజెక్టులలో వాడే 5 అతి ముఖ్యమైన Power Fx ఫార్ములాలు చూద్దాం:
- మొదటిది, స్ట్రింగ్ కలుపుకోవడం & ఫస్ట్ నేమ్ తీయడం: ""నమస్కారం " & First(Split(System.User.DisplayName, " ")).Value & "!"" — "Ravi Kumar" నుండి కేవలం "Ravi" మాత్రమే తీసుకుని మర్యాదగా పలకరిస్తుంది!
- రెండవది, టెక్స్ట్ క్లీన్ చేయడం: "Upper(Trim(Topic.OrderID))" — యూజర్ ముందు వెనుక స్పేసులు పెట్టి చిన్న అక్షరాలలో " ord-4821 " అని రాసినా దాన్ని "ORD-4821" గా శుభ్రం చేస్తుంది.
- మూడవది, డేట్ లెక్కించడం: "DateDiff(Topic.OrderDate, Today(), TimeUnit.Days) <= 14" — ఆర్డర్ చేసి 14 రోజులలోపు ఉందో లేదో తక్షణమే చెక్ చేసి రిఫండ్ అర్హత నిర్ధారిస్తుంది!
- నాలుగవది, కండిషనల్ రౌటింగ్: "If(Topic.Amount > 5000 || Global.CustomerTier = "VIP", "Priority", "Standard")" — పెద్ద అమౌంట్ లేదా VIP కస్టమర్లను వెంటనే ప్రయారిటీ క్యూకు పంపుతుంది.
- ఐదవది, ఖాళీ చెక్ చేయడం: "!IsBlank(Topic.OrderID)" — వేరియబుల్‌లో విలువ ఖచ్చితంగా ఉందో లేదో సేఫ్‌గా వెరిఫై చేస్తుంది.

ఇంతటితో మాడ్యూల్ 2 పూర్తయింది! ఇప్పుడు మాడ్యూల్ 3 లో Copilot Studio యొక్క అత్యంత ఆధునిక శక్తి అయిన Knowledge Sources మరియు Generative AI Orchestration గురించి పిన్-టు-పిన్ తెలుసుకుందాం.`,
};
