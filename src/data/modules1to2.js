export const modules1to2 = [
  {
    id: 'mod1',
    number: 1,
    titleTe: 'Module 1: Microsoft Copilot Studio పరిచయం & సెటప్',
    titleTeng: 'Module 1: Microsoft Copilot Studio Introduction & Setup',
    titleEn: 'Module 1: Get Started with Microsoft Copilot Studio',
    duration: '40 min • 4 Units',
    xp: 500,
    objectives: [
      'Understand how Microsoft Copilot Studio evolved from Power Virtual Agents into a full Agent platform',
      'Set up Power Platform Environments (Dev / Test / Prod), Solutions, and DLP governance',
      'Create and configure your first Custom Agent with Instructions and Knowledge',
      'Choose correctly between Declarative Agents (M365 Copilot) and Custom Copilot Studio Agents',
    ],
    units: [
      {
        id: 'u01',
        unitNumber: 1,
        readTime: '8 min',
        xp: 120,
        titleTe: 'Microsoft Copilot Studio అంటే ఏమిటి?',
        titleTeng: 'Microsoft Copilot Studio ante emiti?',
        titleEn: 'What is Microsoft Copilot Studio?',
        audioTe:
          'నమస్కారం! Microsoft Copilot Studio తెలుగు ట్రైనింగ్‌కు స్వాగతం. ముందుగా Copilot Studio అంటే ఏమిటో స్పష్టంగా తెలుసుకుందాం. గతంలో దీనిని Power Virtual Agents అని పిలిచేవారు. ఇప్పుడు ఇది కేవలం సాధారణ చాట్‌బాట్ టూల్ కాదు — ఒక పూర్తి స్థాయి Low-Code AI Agent ప్లాట్‌ఫామ్! దీని ద్వారా మీరు కోడింగ్ తక్కువగా రాసి, మీ కంపెనీ SharePoint, Website, Dataverse మరియు 1,400 పైగా Connectors ను కనెక్ట్ చేసి, స్వయంగా సమాధానాలు చెప్పే మరియు పనులు చేసే Enterprise Agents ను తయారు చేయవచ్చు. మీరు Microsoft Teams, మీ కంపెనీ వెబ్‌సైట్, లేదా WhatsApp లో దీనిని సులభంగా పబ్లిష్ చేయవచ్చు.',
        audioTeng:
          'Namaskaram! Microsoft Copilot Studio Telugu training ku swaagatham. Munduga Copilot Studio ante emito clear ga thelusukundaam. Gathamlo deenini Power Virtual Agents ani pilichevaaru. Ippudu idi kevalam simple chatbot tool kaadu — oka full Low-Code AI Agent platform! Deeni dwaaraa meeru thakkuva coding tho mee company SharePoint, Website, Dataverse mariyu 1,400+ Connectors ni connect chesi, answers cheppe mariyu real actions theesukune Enterprise Agents ni build cheyavachhu. Microsoft Teams, mee website, ledha WhatsApp lo easy ga publish cheyavachhu.',
        audioEn:
          'Welcome to the Microsoft Copilot Studio training! Formerly known as Power Virtual Agents, Copilot Studio is Microsoft’s low-code platform for building, orchestrating, testing, and publishing conversational and autonomous AI agents. You can ground agents on SharePoint, websites, Dataverse, and 1,400+ Power Platform connectors, and publish them directly to Microsoft Teams, custom websites, or Omnichannel.',
        sections: [
          {
            headingTe: '1. Power Virtual Agents నుండి Copilot Studio వరకు మార్పు',
            headingEn: '1. Evolution: Power Virtual Agents → Copilot Studio',
            bodyTe:
              'పాత Power Virtual Agents (PVA) లో ప్రతి సంభాషణను మనం మాన్యువల్‌గా Topics & Trigger Phrases తో డిజైన్ చేయాల్సి వచ్చేది. కానీ ఆధునిక Microsoft Copilot Studio లో Generative AI, Knowledge Grounding (RAG), 1,400+ Power Platform Connectors, Power Automate Flows, మరియు Autonomous Event Triggers అన్నీ ఒకే స్టూడియోలో కలిసి ఉన్నాయి.',
            bodyEn:
              'Classic Power Virtual Agents relied primarily on hand-authored dialog trees. Modern Microsoft Copilot Studio combines deterministic Topics with Generative Orchestration, instant Knowledge grounding (SharePoint/Web/Files), Power Automate actions, and event-driven Autonomous Agents.',
          },
          {
            headingTe: '2. Copilot Studio యొక్క 5 ప్రధాన భాగాలు (Core Pillars)',
            headingEn: '2. The 5 Core Pillars of an Agent in Copilot Studio',
            bodyTe:
              '1) Instructions & Persona — ఏజెంట్ ఎలా మాట్లాడాలి, ఏ రూల్స్ పాటించాలి.\n2) Knowledge — SharePoint, Public Websites, PDFs, Dataverse డేటా.\n3) Topics — కచ్చితమైన బిజినెస్ ఫ్లోస్ (ఉదా: Leave Apply, Order Return).\n4) Tools / Actions — Power Automate Flows, REST Connectors, MCP Tools.\n5) Triggers & Channels — యూజర్ చాట్ లేదా కొత్త ఈమెయిల్ రాగానే ఆటోమేటిక్‌గా పనిచేయడం, మరియు Teams/Web పబ్లిషింగ్.',
            bodyEn:
              'Every Copilot Studio agent is assembled from 5 pillars: (1) Instructions, (2) Knowledge sources, (3) Deterministic Topics, (4) Tools/Connectors/Flows, and (5) Triggers & Publishing Channels.',
          },
        ],
        clickPath: [
          'Open https://copilotstudio.microsoft.com and sign in with your Microsoft 365 Work/School account.',
          'Check the top-right Environment picker to verify which Power Platform environment you are working in.',
          'Explore the left navigation bar: Home, Create, Agents, Flows, Tools, and Solutions.',
        ],
        table: {
          headers: ['Feature', 'Classic PVA (Old)', 'Microsoft Copilot Studio (Modern)'],
          rows: [
            ['Intent Routing', 'Trigger Phrases only', 'Classic Topics + Generative AI Orchestration'],
            ['Company Data', 'Manual Q&A Maker setup', 'Built-in SharePoint, Web, PDF & Dataverse Knowledge'],
            ['Automation', 'Power Automate calls', 'Power Automate, 1,400+ Connectors, REST & MCP Tools'],
            ['Autonomy', 'User must initiate chat', 'Event Triggers (New Email, New File, Dataverse Record)'],
          ],
        },
        callout: {
          type: 'note',
          title: 'Licensing Quick Note',
          te: 'Copilot Studio లో మీరు ఫ్రీ ట్రయల్ లేదా Microsoft 365 Copilot లైసెన్స్ ద్వారా ప్రాక్టీస్ చేయవచ్చు. ప్రొడక్షన్‌లో సాధారణంగా Copilot Credits (Message Packs / Pay-as-you-go) బిల్లింగ్ ఉంటుంది.',
          en: 'You can start with a free Copilot Studio trial or Developer Environment. Production usage is metered via Copilot Credits / Message packs or included for internal M365 Copilot users.',
        },
        quiz: {
          qTe: 'గతంలో Power Virtual Agents గా పిలువబడిన ప్లాట్‌ఫామ్ ప్రస్తుత పేరు ఏమిటి?',
          qEn: 'What is the modern platform name that evolved from Power Virtual Agents?',
          options: [
            { te: 'Microsoft Copilot Studio', en: 'Microsoft Copilot Studio' },
            { te: 'Microsoft Paint 3D', en: 'Microsoft Paint 3D' },
            { te: 'Azure Virtual Machines', en: 'Azure Virtual Machines' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! Power Virtual Agents ఇప్పుడు Microsoft Copilot Studio గా విస్తరించబడింది.',
          explainEn: 'Correct! Power Virtual Agents evolved into Microsoft Copilot Studio.',
        },
      },
      {
        id: 'u02',
        unitNumber: 2,
        readTime: '9 min',
        xp: 120,
        titleTe: 'Power Platform Environments, Solutions & Governance',
        titleTeng: 'Power Platform Environments, Solutions & Governance',
        titleEn: 'Working with Environments, Solutions & DLP Policies',
        audioTe:
          'రెండవ యూనిట్‌లో మనం చాలా ముఖ్యమైన ప్రొఫెషనల్ రూల్ నేర్చుకుందాం — అదే Power Platform Environments మరియు Solutions! రియల్ కంపెనీలలో ఎప్పుడూ Default Environment లో ప్రొడక్షన్ ఏజెంట్లను బిల్డ్ చేయరు. మనకు కనీసం 3 Environments ఉండాలి: Development (బిల్డ్ చేయడానికి), Test లేదా UAT (టెస్ట్ చేయడానికి), మరియు Production (లైవ్ యూజర్ల కోసం). అంతేకాదు, మీ ఏజెంట్, Topics, మరియు Power Automate Flows అన్నీ ఒక Solution లోపల పెట్టి, Managed Solution గా ప్రొడక్షన్‌కు మూవ్ చేయాలి. దీనివల్ల ALM అంటే Application Lifecycle Management పక్కాగా ఉంటుంది.',
        audioTeng:
          'Rendava unit lo manam chaalaa mukhyamaina professional rule nerchukundaam — ade Power Platform Environments mariyu Solutions! Real companies lo eppudoo Default Environment lo production agents ni build cheyaru. Manaku minimum 3 Environments undaali: Development, Test/UAT, mariyu Production. Anthekaadu, mee Agent, Topics, mariyu Power Automate Flows annee oka Solution lopala petti, Managed Solution ga production ku move cheyaali.',
        audioEn:
          'In Unit 2, we cover enterprise governance: Power Platform Environments, Solutions, and Data Loss Prevention (DLP) policies. Never build production agents in the Default environment. Always isolate work across Dev, Test/UAT, and Production environments, and package your Agent, Topics, Flows, and Connection References inside a Power Platform Solution.',
        sections: [
          {
            headingTe: '1. Default Environment ఎందుకు వాడకూడదు?',
            headingEn: '1. Why You Should Avoid the Default Environment',
            bodyTe:
              'Default Environment లో కంపెనీలోని ప్రతి ఒక్క ఉద్యోగికి యాక్సెస్ ఉంటుంది, పైగా అక్కడ Dataverse కెపాసిటీ & సెక్యూరిటీ కంట్రోల్స్ లిమిటెడ్‌గా ఉంటాయి. అందుకే ఎప్పుడూ ఒక ప్రత్యేక Developer Environment లేదా Sandbox Environment లో మీ Copilot Studio Agent ను క్రియేట్ చేయండి.',
            bodyEn:
              'Every user in your tenant shares the Default environment, making security auditing and upgrades messy. Create dedicated Dev, UAT, and Prod environments in Power Platform Admin Center (PPAC).',
          },
          {
            headingTe: '2. Solutions & DLP Policies (డేటా లీక్ కాకుండా రక్షణ)',
            headingEn: '2. Solutions & Data Loss Prevention (DLP)',
            bodyTe:
              '• Solution: మీ Agent + Topics + Flows + Environment Variables అన్నీ ఒకే ప్యాకేజీలో ఉంచుతుంది (Dev లో Unmanaged → Prod లో Managed).\n• DLP Policies: మీ కంపెనీ SharePoint డేటా పబ్లిక్ X/Twitter లేదా వ్యక్తిగత Gmail కనెక్టర్‌కు వెళ్ళకుండా అడ్మిన్ బ్లాక్ చేసే సెక్యూరిటీ నియమాలు!',
            bodyEn:
              'Package every agent inside a Solution (export as Managed for Test/Prod) so Connection References and Environment Variables deploy cleanly. DLP policies classify connectors into Business, Non-Business, and Blocked to prevent data exfiltration.',
          },
        ],
        clickPath: [
          'In Copilot Studio, click the Environment selector at the top-right corner.',
          'Select your dedicated Development / Sandbox environment (not Default).',
          'Open Left Menu → Solutions → + New solution → give a Publisher prefix (e.g., "contoso_").',
          'Inside your Solution, click + New → Agent so all assets stay tracked for ALM deployment.',
        ],
        table: {
          headers: ['Environment Tier', 'Solution Type', 'Who Uses It?'],
          rows: [
            ['Development (Dev)', 'Unmanaged Solution', 'Copilot Studio Makers & Developers'],
            ['Test / UAT', 'Managed Solution', 'QA Testers & Business Stakeholders'],
            ['Production (Prod)', 'Managed Solution', 'Live Employees & External Customers'],
          ],
        },
        callout: {
          type: 'important',
          title: 'DLP Policy Warning',
          te: 'మీరు ఒక Connector యాడ్ చేసినప్పుడు "Blocked by DLP Policy" అని వస్తే, అది మీ Power Platform Admin బ్లాక్ చేసిన సెక్యూరిటీ నియమం — Admin Center లో Business గ్రూప్‌కు అనుమతి తీసుకోవాలి.',
          en: 'If a Connector fails with a DLP error during authoring, ask your Power Platform Admin to allow that connector in the environment’s Business DLP group.',
        },
        quiz: {
          qTe: 'Dev Environment నుండి Production కు Copilot Studio Agent ను సురక్షితంగా మూవ్ చేయడానికి ఏ ఫీచర్ వాడతారు?',
          qEn: 'Which Power Platform feature packages an Agent, Flows, and Variables for safe Dev → Prod deployment?',
          options: [
            { te: 'Power Platform Solutions (Managed export)', en: 'Power Platform Solutions (Managed export)' },
            { te: 'Copy-pasting screenshots into Word', en: 'Copy-pasting screenshots into Word' },
          ],
          correct: 0,
          explainTe: 'సూపర్! Solutions ద్వారా Agent + Flows + Connection References అన్నీ క్లీన్‌గా ప్రొడక్షన్‌కు వెళ్తాయి.',
          explainEn: 'Exact! Solutions keep Agents, Topics, Flows, and Connection References packaged cleanly for ALM.',
        },
      },
      {
        id: 'u03',
        unitNumber: 3,
        readTime: '10 min',
        xp: 130,
        titleTe: 'మీ మొదటి Agent ని క్రియేట్ & కాన్ఫిగర్ చేయడం',
        titleTeng: 'Mee modati Agent ni create & configure cheyadam',
        titleEn: 'Create & Configure Your First Copilot Studio Agent',
        audioTe:
          'ఇప్పుడు ప్రాక్టికల్‌గా మీ మొదటి Copilot Studio Agent ఎలా క్రియేట్ చేయాలో చూద్దాం! Copilot Studio లో "+ New agent" నొక్కగానే మీకు రెండు దారులు కనిపిస్తాయి: ఒకటి సహజ భాషలో చాట్ చేసి క్రియేట్ చేయడం (Describe), రెండవది "Skip to configure" నొక్కి నేరుగా ప్రొఫెషనల్‌గా సెటప్ చేయడం. ప్రో డెవలపర్లు ఎప్పుడూ "Skip to configure" వాడతారు! అక్కడ మీరు 4 ముఖ్యమైన వివరాలు ఇవ్వాలి: Agent Name, స్పష్టమైన Description, ప్రవర్తనను నియంత్రించే Instructions, మరియు మీ కంపెనీ Knowledge URL లేదా SharePoint సైట్. Create నొక్కిన 30 సెకన్లలో మీ ఏజెంట్ టెస్ట్ చేయడానికి సిద్ధమైపోతుంది!',
        audioTeng:
          'Ippudu practical ga mee modati Copilot Studio Agent ela create cheyaalo chooddaam! Copilot Studio lo "+ New agent" nokkagaane meeku rendu options kanipisthaayi: okati natural language chat (Describe), rendavadi "Skip to configure" nokki direct ga setup cheyadam. Pro developers eppudoo "Skip to configure" vaadathaaru! Akkada 4 mukhyamaina details ivvaali: Agent Name, clear Description, Instructions, mariyu Knowledge URL ledha SharePoint site. Create nokkina 30 seconds lo mee agent test cheyadaaniki ready avuthundi!',
        audioEn:
          'Let’s walk through creating your first agent in Copilot Studio. Clicking "+ New agent" offers two paths: conversational Describe mode or "Skip to configure." Pro makers prefer "Skip to configure" for full control over Name, Description, Behavioral Instructions, Primary Language, and Initial Knowledge sources.',
        sections: [
          {
            headingTe: '1. Skip to Configure లో ఇచ్చే 4 ముఖ్యమైన ఫీల్డ్స్',
            headingEn: '1. The 4 Essential Configuration Fields',
            bodyTe:
              '• Name: యూజర్లకు చాట్ విండోలో కనిపించే పేరు (ఉదా: "HR Helpdesk Agent").\n• Description: ఈ ఏజెంట్ ఏం చేస్తుందో 2 లైన్లలో స్పష్టంగా రాయండి — Generative Orchestrator దీన్ని చదువుతుంది!\n• Instructions: ఏజెంట్ టోన్, భాష (ఉదా: "Reply politely in Telugu or English matching the user"), మరియు గార్డ్‌రెయిల్స్ ("Never guess salary or policy details").\n• Primary Language & Secondary Languages: మీ ఏజెంట్ తెలుగుతో సహా 20+ భాషలకు మద్దతు ఇస్తుంది!',
            bodyEn:
              'Fill Name, a crisp Description (read by the orchestrator), structured Instructions (persona, tone, refusal guardrails, output format), and initial Knowledge sources before clicking Create.',
          },
        ],
        clickPath: [
          'Go to Agents → click + New agent.',
          'Click "Skip to configure" (bottom-right) for direct full configuration.',
          'Enter Name (e.g., "IT & HR Support Agent") and Description.',
          'Write clear Instructions including tone, scope, and refusal rules.',
          'Under Knowledge, click + Add knowledge and paste your public help website or SharePoint URL.',
          'Click Create — wait ~20 seconds for provisioning, then verify in the Overview page.',
        ],
        snippet: {
          title: 'Recommended Pro Instructions Template (Copy into Copilot Studio → Overview → Instructions)',
          code: `You are the official IT & HR Support Agent for Contoso India.
LANGUAGE:
- If the user writes in Telugu or Tenglish, reply clearly in polite Telugu with English technical terms.
- Otherwise reply concisely in professional English.

RULES & GUARDRAILS:
- Answer ONLY using configured Knowledge sources and approved Tools.
- Always include the document or page citation when answering policy questions.
- Never invent leave balances, salary details, or IT passwords.
- If you cannot find the answer, politely offer to escalate to a live HR/IT engineer.`,
        },
        callout: {
          type: 'tip',
          title: 'Telugu Support Tip',
          te: 'Copilot Studio లో Primary Language English గా ఉంచినా, Instructions లో "Match user language (Telugu/Tenglish/English)" అని రాస్తే Generative AI తెలుగులో చాలా సహజంగా జవాబు ఇస్తుంది!',
          en: 'Even with English as the primary language, instructing your Generative Agent to match Telugu/Tenglish/English works remarkably well out of the box.',
        },
        quiz: {
          qTe: 'Copilot Studio లో Name, Instructions, Knowledge అన్నీ నేరుగా ఒకే ఫారమ్‌లో సెటప్ చేయడానికి ఏ బటన్ క్లిక్ చేయాలి?',
          qEn: 'Which button lets you jump straight into manual Name, Instructions, and Knowledge configuration?',
          options: [
            { te: 'Skip to configure', en: 'Skip to configure' },
            { te: 'Delete environment', en: 'Delete environment' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! "Skip to configure" ప్రొఫెషనల్ మేకర్స్‌కు ఫాస్ట్ & ఫుల్ కంట్రోల్ ఇస్తుంది.',
          explainEn: 'Right! "Skip to configure" opens the full configuration form immediately.',
        },
      },
      {
        id: 'u04',
        unitNumber: 4,
        readTime: '9 min',
        xp: 130,
        titleTe: 'Declarative Agents vs Custom Engine Agents (ఏది ఎప్పుడు?)',
        titleTeng: 'Declarative Agents vs Custom Engine Agents',
        titleEn: 'Declarative Agents vs. Custom Copilot Studio Agents',
        audioTe:
          'నాలుగవ యూనిట్‌లో ఇంటర్వ్యూలలో మరియు ప్రాజెక్ట్ డిజైన్‌లో అతి ముఖ్యమైన తేడా తెలుసుకుందాం: Declarative Agents vs Custom Standalone Agents! ఒకవేళ మీ యూజర్లందరూ ఇప్పటికే Microsoft 365 Copilot చాట్ వాడుతుంటే, అక్కడ కేవలం మీ SharePoint డాక్యుమెంట్స్ మరియు కొన్ని Actions జత చేయడానికి తేలికైన Declarative Agent సరిపోతుంది. కానీ మీకు కస్టమ్ Topics, కండిషన్ బ్రాంచింగ్, వెబ్‌సైట్ పబ్లిషింగ్, WhatsApp ఛానెల్, లేదా Autonomous Event Triggers కావాలంటే పూర్తిస్థాయి Custom Copilot Studio Agent ఎంచుకోవాలి!',
        audioTeng:
          'Naalugava unit lo interviews mariyu project design lo athi mukhyamaina difference thelusukundaam: Declarative Agents vs Custom Standalone Agents! Oka vela mee users andaru already Microsoft 365 Copilot chat vaaduthunte, akkada kevalam mee SharePoint documents mariyu konni Actions add cheyadaaniki lightweight Declarative Agent saripothundi. Kaani meeku custom Topics, condition branching, website publishing, WhatsApp channel, ledha Autonomous Event Triggers kaavaalante full Custom Copilot Studio Agent select chesukovaali!',
        audioEn:
          'In Unit 4, learn the architectural difference between Declarative Agents (which extend Microsoft 365 Copilot with scoped instructions, knowledge, and actions) and Custom Standalone Copilot Studio Agents (which give you full Topics, custom variables, Power Fx, autonomous triggers, and multi-channel publishing to external websites, Teams, and WhatsApp).',
        sections: [
          {
            headingTe: '1. సరైన Agent రకాన్ని ఎంచుకునే విధానం',
            headingEn: '1. Architecture Decision Guide',
            bodyTe:
              '• Declarative Agent (M365 Copilot లోపల): త్వరితగతిన 10 నిమిషాల్లో తయారవుతుంది, Microsoft 365 Copilot లోపలే కనిపిస్తుంది, ప్రత్యేక ఛానెల్స్ లేదా కాంప్లెక్స్ Topic ఫ్లోస్ ఉండవు.\n• Custom Copilot Studio Agent: పూర్తి Authoring Canvas, Topics, Entities, Power Fx, Custom Auth, External Website Widget, WhatsApp, Voice IVR & Autonomous Triggers అన్నీ ఉంటాయి!',
            bodyEn:
              'Choose Declarative Agents for fast internal M365 Copilot extensions; choose Custom Copilot Studio Agents whenever you need deterministic Topics, external customer channels, custom authentication, or autonomous event triggers.',
          },
        ],
        clickPath: [
          'For Declarative Agent: Open Copilot Studio → Agents → Microsoft 365 Copilot → + Add agent.',
          'For Custom Standalone Agent: Open Copilot Studio → Agents → + New agent.',
        ],
        table: {
          headers: ['Capability', 'Declarative Agent (M365)', 'Custom Copilot Studio Agent'],
          rows: [
            ['Where it runs', 'Inside Microsoft 365 Copilot Chat', 'Teams, Custom Website, WhatsApp, Mobile, Voice'],
            ['Custom Topics & Power Fx', 'Not supported', 'Full Authoring Canvas + Power Fx ✅'],
            ['Autonomous Event Triggers', 'Not supported', 'Supported (Email, SharePoint, Dataverse) ✅'],
            ['External Customer Access', 'Internal M365 users only', 'Public / Custom OAuth2 external customers ✅'],
          ],
        },
        callout: {
          type: 'important',
          title: 'Customer-Facing Website Bot?',
          te: 'మీరు పబ్లిక్ వెబ్‌సైట్ లేదా బయటి కస్టమర్ల కోసం బాట్ కడుతుంటే ఎప్పుడూ Custom Copilot Studio Agent నే ఎంచుకోవాలి — Declarative Agent బయటి యూజర్లకు పనిచేయదు.',
          en: 'Always choose a Custom Copilot Studio Agent for external/public customer websites or WhatsApp bots.',
        },
        quiz: {
          qTe: 'మీ కంపెనీ పబ్లిక్ వెబ్‌సైట్‌లో కస్టమర్ల కోసం Custom Topics & Power Fx తో బాట్ కట్టాలంటే ఏ రకం ఎంచుకోవాలి?',
          qEn: 'Which agent type is required for a public website customer bot with custom Topics and Power Fx?',
          options: [
            { te: 'Custom Standalone Copilot Studio Agent', en: 'Custom Standalone Copilot Studio Agent' },
            { te: 'Declarative Agent only', en: 'Declarative Agent only' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! పబ్లిక్ ఛానెల్స్, Topics & Power Fx అన్నీ Custom Copilot Studio Agent లోనే ఉంటాయి.',
          explainEn: 'Correct! External publishing, Topics, and Power Fx require a Custom Copilot Studio Agent.',
        },
      },
    ],
  },

  {
    id: 'mod2',
    number: 2,
    titleTe: 'Module 2: Topics, Nodes, Entities & Power Fx Variables',
    titleTeng: 'Module 2: Topics, Nodes, Entities & Power Fx Variables',
    titleEn: 'Module 2: Topics, Conversation Nodes, Entities & Power Fx',
    duration: '50 min • 4 Units',
    xp: 600,
    objectives: [
      'Distinguish System Topics (Greeting, Fallback, Escalate, Conversational Boosting) from Custom Topics',
      'Build complete conversation flows using Message, Question, Condition, Redirect, and Adaptive Card nodes',
      'Use Prebuilt & Custom Entities (Closed List & Regex) with Smart Slot Filling',
      'Write clean Power Fx formulas across Topic, Global, System, and Environment Variables',
    ],
    units: [
      {
        id: 'u05',
        unitNumber: 5,
        readTime: '10 min',
        xp: 140,
        titleTe: 'System Topics vs Custom Topics (సంభాషణ ప్రవాహాల పునాది)',
        titleTeng: 'System Topics vs Custom Topics',
        titleEn: 'System Topics vs. Custom Topics',
        audioTe:
          'మాడ్యూల్ 2 లోకి స్వాగతం! ఇక్కడే మీరు నిజమైన Copilot Studio డెవలపర్‌గా మారతారు. Copilot Studio లో ప్రతి సంభాషణ "Topics" ద్వారా నడుస్తుంది. ఇవి రెండు రకాలు: System Topics మరియు Custom Topics. System Topics అనేవి మైక్రోసాఫ్ట్ ముందుగానే ఇచ్చే రెడీమేడ్ ఫ్లోస్ — ఉదాహరణకు Greeting (హలో చెప్పడం), Fallback (అర్థం కానప్పుడు స్పష్టత అడగడం), Escalate (లైవ్ హ్యూమన్ ఏజెంట్‌కు ట్రాన్స్‌ఫర్ చేయడం), మరియు Conversational Boosting (మీ Knowledge సోర్స్ నుండి GenAI జవాబు ఇవ్వడం). Custom Topics అనేవి మీ బిజినెస్ కోసం మీరే కొత్తగా తయారు చేసే ఫ్లోస్ — ఉదాహరణకు "Apply Leave" లేదా "Check Order Status"!',
        audioTeng:
          'Module 2 loki swaagatham! Ikkade meeru real Copilot Studio developer ga maaruthaaru. Copilot Studio lo prathi conversation "Topics" dwaaraa nadusthundi. Ivi rendu rakaalu: System Topics mariyu Custom Topics. System Topics anevi Microsoft mundugaane iche readymade flows — Greeting, Fallback, Escalate, mariyu Conversational Boosting. Custom Topics anevi mee business kosam meere kotthaga create chese flows — like "Apply Leave" ledha "Check Order Status"!',
        audioEn:
          'Welcome to Module 2! Conversations in Copilot Studio are organized into System Topics and Custom Topics. System Topics handle universal lifecycle events like Greeting, Conversational Boosting (Generative Answers), Fallback, and Escalate. Custom Topics handle your specific business workflows like Order Tracking, IT Ticket Creation, or Leave Requests.',
        sections: [
          {
            headingTe: '1. మీరు తప్పక తెలుసుకోవాల్సిన 5 System Topics',
            headingEn: '1. The 5 Most Important System Topics',
            bodyTe:
              '1) Conversation Start: యూజర్ చాట్ ఓపెన్ చేయగానే ఆటోమేటిక్‌గా పలకరిస్తుంది.\n2) Conversational Boosting: మ్యాచింగ్ Custom Topic లేనప్పుడు మీ SharePoint/Website Knowledge నుండి Generative Answer ఇస్తుంది!\n3) Fallback: ఏ Topic లేదా Knowledge మ్యాచ్ కానప్పుడు నడుస్తుంది (సాధారణంగా 2 సార్లు ఫెయిల్ అయితే Escalate కు వెళ్తుంది).\n4) Escalate: యూజర్ "Talk to human" అన్నప్పుడు లైవ్ ఏజెంట్‌కు ట్రాన్స్‌ఫర్ చేస్తుంది.\n5) End of Conversation: CSAT (1–5 స్టార్ రేటింగ్) అడుగుతుంది.',
            bodyEn:
              'Understand how Conversation Start, Conversational Boosting, Fallback, Escalate, and End of Conversation interact — you can customize their messages, but never delete System Topics.',
          },
        ],
        clickPath: [
          'Open your Agent → click Topics in the top/left navigation.',
          'Switch between the "Custom" and "System" tabs to inspect built-in System Topics.',
          'Open "Conversational boosting" to see how the Create Generative Answers node connects to Knowledge.',
          'Click + Add a topic → From blank to start authoring your own Custom Topic.',
        ],
        table: {
          headers: ['Topic Type', 'Can Be Deleted?', 'Typical Examples'],
          rows: [
            ['System Topics', 'No (can customize/disable)', 'Conversation Start, Fallback, Escalate, Conversational Boosting'],
            ['Custom Topics', 'Yes (full CRUD)', 'Track Order, Reset Password, Book Appointment, Leave Request'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Trigger Phrases Best Practice',
          te: 'ప్రతి Custom Topic కు 5 నుండి 10 విభిన్న Trigger Phrases (తెలుగు + Tenglish + English) ఇవ్వండి, మరియు పైన Description స్పష్టంగా రాయండి — Generative Orchestration ఆ Description చదివే Topic ను ఎంచుకుంటుంది!',
          en: 'Always write a crisp Topic Description in addition to 5–10 diverse Trigger Phrases — Generative Orchestration relies heavily on the Description.',
        },
        quiz: {
          qTe: 'ఏ Custom Topic మ్యాచ్ కానప్పుడు మీ SharePoint/Website Knowledge నుండి Generative Answer ఇచ్చే System Topic ఏది?',
          qEn: 'Which System Topic triggers Generative Answers from your Knowledge sources when no Custom Topic matches?',
          options: [
            { te: 'Conversational boosting', en: 'Conversational boosting' },
            { te: 'Reset conversation', en: 'Reset conversation' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! Conversational boosting System Topic లోనే Create Generative Answers నోడ్ ఉంటుంది.',
          explainEn: 'Right! Conversational boosting runs the Create Generative Answers node automatically.',
        },
      },
      {
        id: 'u06',
        unitNumber: 6,
        readTime: '12 min',
        xp: 150,
        titleTe: 'Authoring Canvas Nodes (Message, Question, Condition & Redirect)',
        titleTeng: 'Authoring Canvas Nodes (Message, Question, Condition & Redirect)',
        titleEn: 'Authoring Canvas Nodes: Building Real Dialog Flows',
        audioTe:
          'ఇప్పుడు Authoring Canvas లో ఉండే ముఖ్యమైన Nodes గురించి చూద్దాం! మీరు "+" బటన్ నొక్కగానే 6 ప్రధాన నోడ్స్ కనిపిస్తాయి. 1) Send a message — యూజర్‌కు టెక్స్ట్, ఇమేజ్ లేదా Adaptive Card చూపించడానికి. 2) Ask a question — యూజర్ నుండి ఇన్‌పుట్ అడిగి Variable లో సేవ్ చేయడానికి. 3) Add a condition — if-else లాగా వేర్వేరు దారులలో (Branches) వెళ్ళడానికి. 4) Variable management — విలువలను సెట్ చేయడానికి లేదా క్లియర్ చేయడానికి. 5) Topic management — ఇంకో Topic కు Redirect చేయడానికి. 6) Add a tool — Power Automate Flow లేదా API కాల్ చేయడానికి! ఈ 6 నోడ్స్ కలిపితే ఏ ఎంటర్‌ప్రైజ్ ఫ్లో అయినా బిల్డ్ చేయవచ్చు.',
        audioTeng:
          'Ippudu Authoring Canvas lo unde mukhyamaina Nodes gurinchi chooddaam! Meeru "+" button nokkagaane 6 main nodes kanipisthaayi: Send a message, Ask a question, Add a condition, Variable management, Topic management (Redirect), mariyu Add a tool (Power Automate Flow / Connector). Ee 6 nodes kalipithe ye enterprise workflow aina build cheyavachhu.',
        audioEn:
          'The Copilot Studio Authoring Canvas uses 6 building-block nodes: Send a message (including rich Adaptive Cards), Ask a question (with Entity validation), Add a condition (multi-branch logic), Variable management, Topic management (Redirect & End Topic), and Add a tool (Power Automate Flows or Connectors).',
        sections: [
          {
            headingTe: '1. Clean Modular Design — Redirect Node శక్తి',
            headingEn: '1. Modular Flows with Topic Redirects',
            bodyTe:
              'ఒకే పెద్ద Topic లో 50 నోడ్స్ పెట్టకండి! చిన్న చిన్న రీయూజబుల్ Topics (ఉదా: "Verify Customer OTP", "Create Support Ticket") తయారు చేసి, అవసరం ఉన్న చోట "Topic management → Go to another topic" ద్వారా కాల్ చేయండి. Input/Output variables పాస్ చేసి మళ్ళీ అదే చోటికి తిరిగి రావచ్చు!',
            bodyEn:
              'Avoid giant 50-node spaghetti topics. Break shared logic (like OTP Verification or Ticket Creation) into reusable sub-topics and call them via Redirect with Input and Output variables.',
          },
        ],
        clickPath: [
          'Open a Custom Topic → click the (+) icon beneath the Trigger node.',
          'Add "Ask a question" → type your question → under Identify, pick "Multiple choice options" or an Entity.',
          'Click (+) below the question → select "Add a condition" → set Branch 1 (e.g., Topic.Choice = "Refund") and All other conditions.',
          'Inside each branch, add "Send a message" or "Add a tool" to complete the user request.',
        ],
        table: {
          headers: ['Canvas Node', 'Purpose', 'Pro Tip'],
          rows: [
            ['Send a message', 'Display text, quick replies, or Adaptive Cards', 'Add Speech variation for Voice/IVR channels'],
            ['Ask a question', 'Collect validated user input into a Variable', 'Configure Reprompt count (default 2) under Question behavior'],
            ['Add a condition', 'Branch flow using Variable or Power Fx formula', 'Always handle the "All other conditions" fallback branch'],
            ['Redirect to topic', 'Call reusable sub-topics with Inputs/Outputs', 'Keeps enterprise bots clean and maintainable'],
          ],
        },
        callout: {
          type: 'note',
          title: 'Question Node Interruptions',
          te: 'యూజర్ ఒక ప్రశ్నకు జవాబు చెప్పకుండా మధ్యలో ఇంకో కొత్త ప్రశ్న అడిగితే ఏమవుతుంది? Question Node → Properties → Question behavior లో "Allow switching to another topic" ఆన్ లో ఉంటుంది — దాన్ని మీ అవసరాన్ని బట్టి కంట్రోల్ చేయవచ్చు!',
          en: 'Under Question Behavior, you can control whether users are allowed to interrupt a question to switch topics or must complete the current flow first.',
        },
        quiz: {
          qTe: 'ఒకే పెద్ద Topic లో 50 నోడ్స్ రాయకుండా, రీయూజబుల్ సబ్-ఫ్లో (ఉదా: OTP చెక్) ను కాల్ చేయడానికి ఏ Node వాడతారు?',
          qEn: 'Which node lets you call a reusable sub-topic (like OTP Verification) and pass variables to it?',
          options: [
            { te: 'Topic management → Go to another topic (Redirect)', en: 'Topic management → Go to another topic (Redirect)' },
            { te: 'Send a message', en: 'Send a message' },
          ],
          correct: 0,
          explainTe: 'సూపర్! Redirect నోడ్ ద్వారా Input/Output variables తో క్లీన్ మాడ్యులర్ బాట్స్ నిర్మించవచ్చు.',
          explainEn: 'Spot on! Redirect with Input/Output variables keeps complex bots modular.',
        },
      },
      {
        id: 'u07',
        unitNumber: 7,
        readTime: '11 min',
        xp: 150,
        titleTe: 'Entities & Slot Filling (యూజర్ వాక్యం నుండి డేటా లాగడం)',
        titleTeng: 'Entities & Slot Filling (User sentence nundi data extraction)',
        titleEn: 'Entities & Smart Slot Filling',
        audioTe:
          'యూనిట్ 7 లో Copilot Studio లోని సూపర్ పవర్ నేర్చుకుందాం — అదే Entities మరియు Slot Filling! ఉదాహరణకు యూజర్ "నా ఆర్డర్ ORD-4821 ని హైదరాబాద్ అడ్రస్‌కు మార్చండి" అని ఒకే వాక్యంలో చెప్పాడు అనుకోండి. మీరు OrderID కోసం ఒక Custom Regex Entity మరియు City కోసం Prebuilt City Entity సెట్ చేసి ఉంటే — Copilot Studio మళ్ళీ "మీ ఆర్డర్ నంబర్ ఏమిటి? ఏ సిటీ?" అని విసిగించకుండా, నేరుగా ఆ రెండు విలువలను Variables లో ఫిల్ చేసి తర్వాతి స్టెప్‌కు వెళ్ళిపోతుంది! దీన్నే Slot Filling అంటారు.',
        audioTeng:
          'Unit 7 lo Copilot Studio loni super power nerchukundaam — ade Entities mariyu Slot Filling! Example ki user "Naa order ORD-4821 ni Hyderabad address ku maarchandi" ani oke sentence lo cheppaadu anukondi. Meeru OrderID kosam oka Custom Regex Entity mariyu City kosam Prebuilt City Entity set chesi unte — Copilot Studio malli "Order ID enti? City enti?" ani adagakundaa direct ga aa rendu values ni Variables lo fill chesi next step ku velthundi! Deenne Slot Filling antaaru.',
        audioEn:
          'Entities let Copilot Studio recognize real-world data types like Dates, Emails, Cities, Money, or Custom Order IDs inside natural user sentences. With Slot Filling enabled on Question nodes, if the user already provided their Order ID or City in their first message, Copilot Studio automatically skips asking that question again!',
        sections: [
          {
            headingTe: '1. Copilot Studio లోని 3 రకాల Entities',
            headingEn: '1. The 3 Types of Entities in Copilot Studio',
            bodyTe:
              '1) Prebuilt Entities: Date and time, Email, City, Phone Number, Money, Number, Person name — మైక్రోసాఫ్ట్ రెడీమేడ్‌గా ఇస్తుంది.\n2) Closed List Entity: మీ కంపెనీకి మాత్రమే ప్రత్యేకమైన ఆప్షన్స్ + Synonyms (ఉదా: "Sick Leave" కు పర్యాయపదాలు: "Medical leave", "Health issue", "అనారోగ్యం").\n3) Regular Expression (Regex) Entity: ఖచ్చితమైన ప్యాటర్న్ ఉన్న IDs (ఉదా: Order ID "ORD-4821" కోసం Regex: ^ORD-\\d{4}$).',
            bodyEn:
              'Combine Prebuilt Entities (Date, Email, City, Money), Custom Closed Lists with Synonyms (plus Smart Matching for typos!), and Regex Entities for structured IDs like Order Numbers or Employee IDs.',
          },
        ],
        clickPath: [
          'Go to Settings → Entities → + Add an entity → New entity.',
          'Choose "Closed list" (for Departments/Products + Synonyms) OR "Regular expression (regex)" (for Order IDs like ORD-\\d{4}).',
          'Enable "Smart matching" on Closed Lists so minor spelling mistakes still match cleanly.',
          'In your Topic’s "Ask a question" node, select your new Entity under "Identify" and ensure "Skip question if variable already has a value" is ON!',
        ],
        table: {
          headers: ['Entity Kind', 'Best Use Case', 'Example Pattern / Values'],
          rows: [
            ['Prebuilt Entity', 'Email, City, DateTime, Money, Boolean', '"ravi@contoso.com", "Tomorrow 4 PM"'],
            ['Closed List + Synonyms', 'Fixed business categories', 'LeaveType: Sick (medical, fever), Casual (personal)'],
            ['Regex Entity', 'Strict structured codes & IDs', 'OrderID: ORD-[0-9]{4,6}'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Smart Slot Filling = Best User Experience',
          te: 'Question Node → Properties → Question behavior లో "Skip question" ఆప్షన్ ON లో ఉంచండి — అప్పుడే యూజర్ ముందుగానే చెప్పిన వివరాలు మళ్ళీ అడగకుండా బాట్ ప్రొఫెషనల్‌గా ప్రవర్తిస్తుంది!',
          en: 'Always verify "Skip question" is enabled on Question nodes so Slot Filling works seamlessly whenever users supply info up front.',
        },
        quiz: {
          qTe: '"ORD-4821" లాంటి ఖచ్చితమైన ఫార్మాట్ ఉన్న ఆర్డర్ నంబర్‌ను గుర్తించడానికి ఏ Custom Entity రకం బెస్ట్?',
          qEn: 'Which Custom Entity type is best for matching strict ID formats like "ORD-4821"?',
          options: [
            { te: 'Regular Expression (Regex) Entity', en: 'Regular Expression (Regex) Entity' },
            { te: 'Boolean (Yes/No) Entity', en: 'Boolean (Yes/No) Entity' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! ఖచ్చితమైన ID ప్యాటర్న్స్ (Invoice, Ticket, Order ID) కు Regex Entity బెస్ట్.',
          explainEn: 'Exact! Regex Entities reliably extract structured codes like ORD-4821.',
        },
      },
      {
        id: 'u08',
        unitNumber: 8,
        readTime: '12 min',
        xp: 160,
        titleTe: 'Variables Scopes & Power Fx Formulas (లైవ్ లాజిక్ రాయడం)',
        titleTeng: 'Variables Scopes & Power Fx Formulas',
        titleEn: 'Variables Scopes & Power Fx Formulas',
        audioTe:
          'యూనిట్ 8 లో Copilot Studio లోని Variables మరియు Power Fx ఫార్ములాల గురించి తెలుసుకుందాం! మీరు Excel ఫార్ములాలు చూసి ఉంటే Power Fx చాలా ఈజీ! Copilot Studio లో 4 రకాల Variable Scopes ఉంటాయి: 1) Topic Variable — ఆ ఒక్క Topic లోపలే పనిచేస్తుంది. 2) Global Variable — మొత్తం చాట్ అంతటా ఏ Topic లోనైనా వాడుకోవచ్చు (ఉదా: Global.UserName). 3) System Variable — మైక్రోసాఫ్ట్ ఆటోమేటిక్‌గా ఇచ్చే వివరాలు (ఉదా: System.User.DisplayName, System.Channel). 4) Environment Variable — Dev మరియు Prod లో వేర్వేరు URLs లేదా API endpoints ఉంచడానికి! Power Fx తో మీరు డేట్ క్యాలిక్యులేషన్స్, టెక్స్ట్ ఫార్మాటింగ్, మరియు కండిషన్స్ క్షణాల్లో రాయవచ్చు.',
        audioTeng:
          'Unit 8 lo Copilot Studio loni Variables mariyu Power Fx formulas gurinchi thelusukundaam! Meeru Excel formulas choosi unte Power Fx chaalaa easy! Copilot Studio lo 4 Variable Scopes untaayi: Topic Variable, Global Variable, System Variable (like System.User.DisplayName), mariyu Environment Variable (Dev vs Prod URLs kosam). Power Fx tho date calculations, text formatting, mariyu dynamic conditions seconds lo raayavachhu.',
        audioEn:
          'Variables carry state across your agent, organized into 4 scopes: Topic (local to one topic), Global (shared across the entire conversation), System (built-in metadata like System.User.DisplayName and System.Channel), and Environment (deployment-specific URLs or thresholds). Pair them with Excel-like Power Fx formulas for dynamic logic without writing C# or Python!',
        sections: [
          {
            headingTe: '1. 4 Variable Scopes స్పష్టమైన తేడా',
            headingEn: '1. Understanding the 4 Variable Scopes',
            bodyTe:
              '• Topic.OrderID → కేవలం ప్రస్తుత Topic లోపలే ఉంటుంది.\n• Global.PreferredLang → Greeting లో సెట్ చేస్తే, తర్వాత ఓపెన్ అయ్యే అన్ని Topics లో గుర్తుంటుంది.\n• System.User.Email → Microsoft Entra ID లాగిన్ ద్వారా ఆటోమేటిక్‌గా వస్తుంది!\n• Env.SupportApiUrl → Dev లో test-api.contoso.com, Prod లో api.contoso.com గా ఆటోమేటిక్‌గా మారుతుంది.',
            bodyEn:
              'Keep temporary inputs as Topic variables, promote shared user context (like PreferredLanguage or CustomerTier) to Global, read identity from System.User.*, and store environment-specific endpoints in Environment Variables.',
          },
        ],
        clickPath: [
          'Click any Variable pill inside a Question or Set Variable node to open Variable Properties.',
          'Under Usage, toggle between "Topic (limited scope)" and "Global (any topic can access)".',
          'In a Condition or Set Variable value box, click the "Formula" tab to write a Power Fx expression.',
        ],
        table: {
          headers: ['Scope Prefix', 'Lifetime & Visibility', 'Real Example'],
          rows: [
            ['Topic.*', 'Single Topic run only', 'Topic.RefundReason, Topic.OrderID'],
            ['Global.*', 'Entire user conversation across all Topics', 'Global.CustomerTier, Global.Language'],
            ['System.*', 'Read-only platform & auth metadata', 'System.User.DisplayName, System.Channel'],
            ['Env.*', 'Environment-level ALM configuration', 'Env.HelpdeskEmail, Env.MaxRefundLimit'],
          ],
        },
        snippet: {
          title: 'Real Power Fx Formulas You Use Daily in Copilot Studio',
          code: `// 1. Dynamic personalized greeting using System Variable
"నమస్కారం " & First(Split(System.User.DisplayName, " ")).Value & "! ఈరోజు మీకు ఎలా సహాయం చేయగలను?"

// 2. Check if an order is eligible for 14-day self-service refund
DateDiff(Topic.OrderDate, Today(), TimeUnit.Days) <= 14

// 3. Clean & uppercase an Order ID before calling Power Automate
Upper(Trim(Topic.OrderID))

// 4. Route VIP customers or high-value tickets (> Rs. 5000) to Priority Queue
If(Topic.OrderAmount > 5000 || Global.CustomerTier = "VIP", "Priority_Queue", "Standard_Queue")`,
        },
        callout: {
          type: 'important',
          title: 'Use Environment Variables for ALM!',
          te: 'SharePoint URLs లేదా Support Email ను Topic లో హార్డ్-కోడ్ చేయకండి — Environment Variables వాడితే Dev నుండి Prod కు మూవ్ చేసినప్పుడు ఒక్క లైన్ కూడా మార్చనక్కర్లేదు!',
          en: 'Never hard-code URLs or thresholds inside Topics — reference Environment Variables so Managed Solutions deploy smoothly from Dev to Prod.',
        },
        quiz: {
          qTe: 'యూజర్ లాగిన్ పేరును (Display Name) ఆటోమేటిక్‌గా పొందడానికి ఏ Variable Scope వాడతారు?',
          qEn: 'Which Variable Scope automatically exposes the signed-in user’s Display Name and Email?',
          options: [
            { te: 'System Variable (System.User.DisplayName)', en: 'System Variable (System.User.DisplayName)' },
            { te: 'Topic Variable', en: 'Topic Variable' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! System.User.* వేరియబుల్స్ Entra ID లాగిన్ వివరాలను నేరుగా అందిస్తాయి.',
          explainEn: 'Right! System.User.* automatically holds authenticated user metadata.',
        },
      },
    ],
  },
];
