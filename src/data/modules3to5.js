export const modules3to5 = [
  {
    id: 'mod3',
    number: 3,
    titleTe: 'Module 3: Knowledge Sources & Generative AI Orchestration',
    titleTeng: 'Module 3: Knowledge Sources & Generative AI Orchestration',
    titleEn: 'Module 3: Knowledge Grounding & Generative Orchestration',
    duration: '40 min • 3 Units',
    xp: 500,
    objectives: [
      'Ground your agent on Public Websites, SharePoint, OneDrive, Uploaded PDFs, Dataverse & Azure AI Search',
      'Compare Classic Intent Routing vs Generative AI Orchestration and enable Generative Orchestration properly',
      'Configure Content Moderation levels, Grounding Citations, and custom Prompt guardrails',
    ],
    units: [
      {
        id: 'u09',
        unitNumber: 9,
        readTime: '11 min',
        xp: 160,
        titleTe: 'Knowledge Sources (SharePoint, Websites, PDFs & Dataverse)',
        titleTeng: 'Knowledge Sources (SharePoint, Websites, PDFs & Dataverse)',
        titleEn: 'Adding & Managing Enterprise Knowledge Sources',
        audioTe:
          'మాడ్యూల్ 3 లోకి స్వాగతం! ఇక్కడ మనం మీ కంపెనీ డేటాను Copilot Studio కు ఎలా కనెక్ట్ చేయాలో చూద్దాం. Knowledge ట్యాబ్‌లో మీరు Public Websites, SharePoint సైట్స్, OneDrive ఫోల్డర్లు, డైరెక్ట్ PDF/Word ఫైల్స్, Dataverse టేబుల్స్, మరియు Azure AI Search ఇండెక్స్‌లను సులభంగా జత చేయవచ్చు! ఇందులో అతి గొప్ప భద్రతా ఫీచర్ ఏంటంటే — SharePoint కనెక్ట్ చేసినప్పుడు అది యూజర్ Microsoft Entra ID పర్మిషన్స్ ఫాలో అవుతుంది. అంటే HR మేనేజర్‌కు మాత్రమే కనిపించే ఫైల్ సాధారణ ఉద్యోగి సెర్చ్‌లో ఎప్పటికీ రాదు! అలాగే ప్రతి జవాబు చివర్లో ఆటోమేటిక్‌గా క్లిక్ చేయగల Citation లింక్ ఇస్తుంది.',
        audioTeng:
          'Module 3 loki swaagatham! Ikkada manam mee company data ni Copilot Studio ku ela connect cheyaalo chooddaam. Knowledge tab lo meeru Public Websites, SharePoint sites, OneDrive folders, direct PDF/Word files, Dataverse tables, mariyu Azure AI Search indexes ni easy ga add cheyavachhu! Best security feature entante — SharePoint connect chesinappudu adi user Microsoft Entra ID permissions follow avuthundi, mariyu prathi answer chivarlo automatic ga clickable Citation link isthundi.',
        audioEn:
          'Welcome to Module 3! Under the Knowledge tab, you can ground your agent on Public Websites, SharePoint sites, uploaded PDF/Word documents, Dataverse tables, and Azure AI Search. Crucially, SharePoint knowledge honors Microsoft Entra ID user permissions (security trimming) and automatically attaches clickable source citations to answers.',
        sections: [
          {
            headingTe: '1. ఏ Knowledge Source ఎప్పుడు వాడాలి?',
            headingEn: '1. Choosing the Right Knowledge Source',
            bodyTe:
              '• Public Websites: పబ్లిక్ హెల్ప్ సెంటర్ & FAQ పేజీలకు (గరిష్టంగా 2 లెవల్స్ డీప్ వరకు ఇండెక్స్ చేస్తుంది).\n• SharePoint & OneDrive: ఇంటర్నల్ HR/IT పాలసీలు, SOP డాక్యుమెంట్స్ (ఆటోమేటిక్ పర్మిషన్ సెక్యూరిటీ!).\n• Uploaded Files (PDF/DOCX): పబ్లిక్ కస్టమర్ బాట్ కోసం స్టాటిక్ ప్రొడక్ట్ బ్రోషర్లు & మాన్యువల్స్.\n• Dataverse / Azure AI Search: లక్షలాది రికార్డులు లేదా భారీ ఎంటర్‌ప్రైజ్ PDF లైబ్రరీలకు బెస్ట్!',
            bodyEn:
              'Use Public Websites for public FAQs, SharePoint for permission-trimmed internal docs, Uploaded Files for static manuals, and Dataverse or Azure AI Search for structured tables or massive document libraries.',
          },
        ],
        clickPath: [
          'Open your Agent → go to the Knowledge tab → click + Add knowledge.',
          'Select SharePoint, Public website, Upload file, or Dataverse.',
          'Write a crisp Description for EACH knowledge source (e.g., "Contains 2026 India HR Leave & Reimbursement Policies") so the AI knows when to search it!',
          'Check Status column until it changes from "In progress" to "Ready".',
        ],
        table: {
          headers: ['Knowledge Source', 'Supports External Public Users?', 'Honors User Permissions (ACL)?'],
          rows: [
            ['Public Website', 'Yes ✅', 'Public content'],
            ['Uploaded PDF / DOCX', 'Yes ✅', 'Shared across all agent users'],
            ['SharePoint / OneDrive', 'Internal Entra ID users only', 'Yes — full Entra ID trimming ✅'],
            ['Dataverse / Azure AI Search', 'Configurable', 'Yes — role-based security ✅'],
          ],
        },
        callout: {
          type: 'important',
          title: 'Disable General Web Knowledge for Strict Policies!',
          te: 'మీ ఏజెంట్ కేవలం మీ కంపెనీ ఫైల్స్ నుండే సమాధానం ఇవ్వాలనుకుంటే, Overview / Settings → Generative AI లో "Allow the AI to use its own general knowledge" ఆప్షన్‌ను OFF చేయండి!',
          en: 'Turn OFF "Allow the AI to use its own general knowledge" if your agent must strictly answer ONLY from your uploaded company documents.',
        },
        quiz: {
          qTe: 'SharePoint ని Knowledge Source గా యాడ్ చేస్తే, ఒక ఉద్యోగికి యాక్సెస్ లేని గోప్యమైన HR ఫైల్ గురించి ఏజెంట్ చెప్తుందా?',
          qEn: 'When SharePoint is added as a Knowledge source, can an employee view answers from a restricted HR file they lack permission to open?',
          options: [
            { te: 'లేదు — Copilot Studio యూజర్ Microsoft Entra ID పర్మిషన్స్‌ను గౌరవిస్తుంది', en: 'No — Copilot Studio enforces the signed-in user’s Entra ID SharePoint permissions' },
            { te: 'అవును — అందరికీ అన్ని ఫైల్స్ కనిపిస్తాయి', en: 'Yes — every user can see every SharePoint file' },
          ],
          correct: 0,
          explainTe: 'సూపర్! SharePoint grounding ఎప్పుడూ యూజర్ పర్మిషన్స్ (Security Trimming) ప్రకారమే పనిచేస్తుంది.',
          explainEn: 'Exact! SharePoint grounding strictly enforces user-level Microsoft Entra ID permissions.',
        },
      },
      {
        id: 'u10',
        unitNumber: 10,
        readTime: '11 min',
        xp: 170,
        titleTe: 'Classic Routing vs Generative AI Orchestration',
        titleTeng: 'Classic Routing vs Generative AI Orchestration',
        titleEn: 'Classic Routing vs. Generative AI Orchestration',
        audioTe:
          'యూనిట్ 10 చాలా కీలకమైన ఆధునిక కాన్సెప్ట్ — Generative Orchestration! పాత Classic మోడ్‌లో యూజర్ ఒక ప్రశ్న అడిగితే, Copilot Studio కేవలం ఒకే ఒక Topic ని మ్యాచ్ చేయగలదు. కానీ Generative Orchestration ఆన్ చేస్తే అద్భుతం జరుగుతుంది: యూజర్ ఒకే మెసేజ్‌లో "మా రిఫండ్ పాలసీ ఏంటి, అలాగే నా ఆర్డర్ ORD-4821 స్టేటస్ చెక్ చేసి టికెట్ క్రియేట్ చెయ్" అని మూడు పనులు అడిగినా — Orchestrator స్వయంగా ముందు Knowledge చదివి, తర్వాత Order API Tool కాల్ చేసి, తర్వాత Ticket Flow నడిపి, మూడింటినీ కలిపి ఒకే క్లీన్ సమాధానంగా ఇస్తుంది!',
        audioTeng:
          'Unit 10 chaalaa important modern concept — Generative Orchestration! Paatha Classic mode lo user oka question adigithe Copilot Studio kevalam oke oka Topic ni match cheyagaladu. Kaani Generative Orchestration ON chesthe: user oke message lo "Refund policy enti, alaage naa order ORD-4821 status check chesi ticket create chey" ani moodu panulu adiginaa — Orchestrator swayanga Knowledge + Tools + Topics kalipi oke clean answer isthundi!',
        audioEn:
          'Generative Orchestration is the heart of modern Copilot Studio. In Classic mode, each user turn matches a single Topic via trigger phrases. With Generative Orchestration enabled, the LLM dynamically plans and combines multiple Topics, Knowledge sources, and Connectors in a single turn to fulfill complex multi-part user requests!',
        sections: [
          {
            headingTe: '1. Generative Orchestration ఎలా ప్లాన్ చేస్తుంది?',
            headingEn: '1. How the Generative Orchestrator Decides',
            bodyTe:
              'Generative Orchestration ఆన్ చేసినప్పుడు Copilot Studio మీ Trigger Phrases కంటే ఎక్కువగా ప్రతి Topic, Knowledge Source, మరియు Tool యొక్క **Name + Description** చదువుతుంది! కాబట్టి "Topic 1" అని కాకుండా "Track and update customer delivery orders" అని స్పష్టంగా పేరు & Description రాయడం చాలా ముఖ్యం.',
            bodyEn:
              'When Generative Orchestration is ON, the agent reads the Name and Description of every Topic, Knowledge source, and Tool to build an execution plan dynamically. Clear, non-overlapping descriptions are essential!',
          },
        ],
        clickPath: [
          'Open your Agent → click Settings (top-right) → Generative AI.',
          'Select "Generative (orchestrate responses using generative AI)" instead of Classic.',
          'Review every Topic and Tool Description to make sure each clearly states WHEN the orchestrator should choose it.',
          'Click Save and test a multi-part question in the Test Pane while watching the Activity Map!',
        ],
        table: {
          headers: ['Behavior', 'Classic Mode', 'Generative Orchestration'],
          rows: [
            ['Multi-intent user message', 'Handles only 1 Topic per turn', 'Combines Topics + Knowledge + Tools automatically ✅'],
            ['How routing works', 'Trigger Phrases NLU matching', 'LLM reads Descriptions of Topics, Tools & Knowledge'],
            ['Auto-filling Tool inputs', 'Manual Question nodes required', 'Automatically asks follow-up for missing tool inputs ✅'],
            ['Strict compliance flow', '100% deterministic path', 'Pair with explicit Topics for regulated steps'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Write Descriptions Like You Are Instructing a New Employee',
          te: 'రెండు Topics కి ఒకేలాంటి Description ఇస్తే Orchestrator కన్ఫ్యూజ్ అవుతుంది. ప్రతి Topic/Tool Description లో "Use this tool when the user asks to..." అని స్పష్టంగా రాయండి!',
          en: 'Avoid overlapping descriptions across Topics or Tools. Start every description with "Use this when the user wants to..."',
        },
        quiz: {
          qTe: 'Generative Orchestration ఆన్ చేసినప్పుడు Copilot Studio ఏ Topic లేదా Tool ఎంచుకోవాలో దేని ఆధారంగా నిర్ణయిస్తుంది?',
          qEn: 'With Generative Orchestration enabled, what does the orchestrator primarily read to select Topics and Tools?',
          options: [
            { te: 'ప్రతి Topic, Tool & Knowledge యొక్క Name మరియు Description', en: 'The Name and Description of each Topic, Tool, and Knowledge source' },
            { te: 'కేవలం Topic సృష్టించిన తేదీ', en: 'Only the creation date of the Topic' },
          ],
          correct: 0,
          explainTe: 'పక్కా ఆన్సర్! స్పష్టమైన Descriptions రాయడమే Generative Orchestration లో విజయానికి రహస్యం.',
          explainEn: 'Exact! Clear, distinct Names and Descriptions drive accurate Generative Orchestration.',
        },
      },
      {
        id: 'u11',
        unitNumber: 11,
        readTime: '9 min',
        xp: 170,
        titleTe: 'Content Moderation, Grounding & Prompt Engineering',
        titleTeng: 'Content Moderation, Grounding & Prompt Engineering',
        titleEn: 'Content Moderation, Grounding & Custom Prompts',
        audioTe:
          'యూనిట్ 11 లో మీ ఏజెంట్ అబద్ధాలు చెప్పకుండా మరియు సురక్షితంగా ఉండేలా Content Moderation & Grounding సెట్టింగ్స్ చూద్దాం. Copilot Studio లో Content Moderation కు 3 స్థాయిలు ఉంటాయి: High (అత్యంత కఠినం — బ్యాంకింగ్, HR, హెల్త్‌కేర్ కోసం బెస్ట్, కచ్చితమైన ఆధారం లేకపోతే జవాబు ఇవ్వదు), Medium (బ్యాలెన్స్‌డ్ — చాలా బిజినెస్ బాట్స్‌కు సరిపోతుంది), మరియు Low (ఎక్కువ క్రియేటివ్ సమాధానాలు ఇస్తుంది). అంతేకాదు, AI Builder Prompt Tool ద్వారా మీరు కస్టమ్ సమ్మరైజేషన్ లేదా టెక్స్ట్ ఎక్స్‌ట్రాక్షన్ ప్రాంప్ట్‌లను కూడా ఏజెంట్‌లో జోడించవచ్చు!',
        audioTeng:
          'Unit 11 lo mee agent hallucinations cheyakundaa safe ga undelaa Content Moderation & Grounding settings chooddaam. Copilot Studio lo Content Moderation ku 3 levels untaayi: High (strictest — Banking, HR, Healthcare ku best), Medium (balanced — general business bots), mariyu Low (more creative). Anthekaadu, AI Builder Prompt tool dwaaraa custom summarization ledha data extraction prompts kooda add cheyavachhu!',
        audioEn:
          'Control hallucination risk and safety using Copilot Studio’s Content Moderation settings (High, Medium, Low), strict Knowledge-only grounding, and custom AI Builder Prompt tools for structured text extraction or summarization.',
        sections: [
          {
            headingTe: '1. High vs Medium vs Low Moderation',
            headingEn: '1. Choosing the Right Content Moderation Level',
            bodyTe:
              '• High Moderation: తక్కువ సమాధానాలు, అత్యధిక కచ్చితత్వం (Zero guesswork — HR, Finance, Legal).\n• Medium Moderation: సమాధానాల సంఖ్య మరియు కచ్చితత్వం మధ్య మంచి సమతుల్యత (Default).\n• Low Moderation: ఎక్కువ సమాధానాలు ఇస్తుంది కానీ తప్పుల అవకాశం కాస్త ఎక్కువ — అంతర్గత బ్రెయిన్‌స్టార్మింగ్‌కు మాత్రమే వాడండి.',
            bodyEn:
              'Set High moderation for regulated industries (HR, Finance, Healthcare) where precision beats coverage; use Medium for general FAQ bots; avoid Low for customer-facing policy bots.',
          },
        ],
        clickPath: [
          'Open Settings → Generative AI → scroll to "Content moderation".',
          'Choose High (strictest accuracy) for HR/Finance/Support bots, or Medium for general helpdesks.',
          'Optionally open Tools → + Add a tool → Prompt (AI Builder) to create a reusable structured prompt (e.g., extract Invoice JSON from text).',
        ],
        table: {
          headers: ['Moderation Level', 'Relevance / Accuracy', 'Answer Coverage', 'Recommended Scenario'],
          rows: [
            ['High (Strict)', 'Highest ✅', 'Fewer answers (safe fallback)', 'Banking, HR Policy, Healthcare, Legal'],
            ['Medium (Balanced)', 'High', 'Balanced', 'IT Helpdesk, Internal Knowledge Bots'],
            ['Low (Permissive)', 'Lower (riskier)', 'Most answers', 'Internal brainstorming only'],
          ],
        },
        callout: {
          type: 'note',
          title: 'Built-In Prompt Shield (Security)',
          te: 'Copilot Studio లో Microsoft Azure AI Content Safety & Prompt Shields బ్యాకెండ్‌లో ఆటోమేటిక్‌గా ఉండి, Prompt Injection మరియు హానికరమైన దాడులను అడ్డుకుంటాయి.',
          en: 'Copilot Studio automatically runs Azure AI Content Safety and Prompt Shields to block jailbreaks and cross-prompt injection attacks.',
        },
        quiz: {
          qTe: 'ఒక బ్యాంకింగ్ లేదా HR పాలసీ బాట్‌లో అబద్ధపు సమాధానాలు (Hallucinations) అస్సలు రాకుండా ఏ Content Moderation స్థాయి పెట్టాలి?',
          qEn: 'Which Content Moderation level is recommended for a strict Banking or HR Policy agent?',
          options: [
            { te: 'High', en: 'High' },
            { te: 'Low', en: 'Low' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! High moderation అత్యంత కచ్చితమైన, డాక్యుమెంట్ ఆధారిత జవాబులను మాత్రమే అనుమతిస్తుంది.',
          explainEn: 'Right! High moderation prioritizes strict factual accuracy over answer volume.',
        },
      },
    ],
  },

  {
    id: 'mod4',
    number: 4,
    titleTe: 'Module 4: Actions, Connectors, Power Automate & Triggers',
    titleTeng: 'Module 4: Actions, Connectors, Power Automate & Triggers',
    titleEn: 'Module 4: Tools, Connectors, Power Automate & Autonomous Triggers',
    duration: '45 min • 3 Units',
    xp: 550,
    objectives: [
      'Connect your agent to 1,400+ Power Platform Connectors, REST APIs, MCP Servers & Adaptive Cards',
      'Build and invoke Power Automate Agent Flows with clean Input & Output parameters',
      'Build Event-Driven Autonomous Agents triggered by New Emails, SharePoint uploads, or Dataverse updates',
    ],
    units: [
      {
        id: 'u12',
        unitNumber: 12,
        readTime: '12 min',
        xp: 180,
        titleTe: 'Connectors, Tools & Adaptive Cards (రియల్ యాక్షన్స్ చేయించడం)',
        titleTeng: 'Connectors, Tools & Adaptive Cards',
        titleEn: 'Connectors, Tools & Rich Adaptive Cards',
        audioTe:
          'మాడ్యూల్ 4 లో మీ ఏజెంట్‌కు చేతులు ఇద్దాం — అంటే Tools & Connectors! Copilot Studio లో 1,400 పైగా Power Platform Connectors ఉన్నాయి: Office 365 Outlook, Microsoft Teams, SharePoint, ServiceNow, Salesforce, SAP, SQL Server, Jira, ఇంకా మీ స్వంత Custom REST APIs మరియు MCP Servers! ఒక Tool యాడ్ చేసినప్పుడు, మీరు Input parameters ను "Dynamically fill with AI" అని సెట్ చేస్తే, యూజర్ చెప్పిన మాటల నుండే Copilot Studio స్వయంగా విలువలు నింపి API ని కాల్ చేస్తుంది! అలాగే సాధారణ టెక్స్ట్ బదులు Adaptive Cards వాడితే బటన్లు, టేబుల్స్ మరియు ఫారమ్స్‌తో సూపర్ ప్రొఫెషనల్ UI కనిపిస్తుంది.',
        audioTeng:
          'Module 4 lo mee agent ku hands iddaam — ante Tools & Connectors! Copilot Studio lo 1,400+ Power Platform Connectors unnayi: Outlook, Teams, SharePoint, ServiceNow, Salesforce, SQL Server, Jira, Custom REST APIs mariyu MCP Servers! Tool add chesinappudu Inputs ni "Dynamically fill with AI" ani set chesthe user message nunde Copilot Studio automatically values fill chesi API call chesthundi! Adaptive Cards tho rich forms & buttons choopinchavachhu.',
        audioEn:
          'In Module 4, give your agent real-world capabilities using 1,400+ Power Platform Connectors, Custom REST APIs, MCP Servers, and rich Adaptive Cards. Setting tool inputs to "Dynamically fill with AI" lets Generative Orchestration extract arguments automatically from the conversation and ask follow-up questions if anything is missing.',
        sections: [
          {
            headingTe: '1. End-User Authentication vs Maker-Provided Connection',
            headingEn: '1. Connector Authentication Modes',
            bodyTe:
              '• End-User Authentication (User Credentials): ఏజెంట్ ఆ యూజర్ పేరుతోనే ఈమెయిల్ పంపుతుంది లేదా Outlook క్యాలెండర్ చెక్ చేస్తుంది (అత్యంత సురక్షితం!).\n• Maker-Provided Credentials: పబ్లిక్ కస్టమర్ బాట్ కోసం సర్వీస్ అకౌంట్ ద్వారా పబ్లిక్ ఆర్డర్ స్టేటస్ API కాల్ చేయడానికి వాడతారు.',
            bodyEn:
              'Use End-User Authentication for internal M365 connectors (so actions run under the user’s own permissions); use Maker/Service Account connections only for shared non-sensitive lookups.',
          },
        ],
        clickPath: [
          'Open your Agent → go to Tools (or Actions) → click + Add a tool.',
          'Search for a connector (e.g., "Office 365 Outlook – Send an email" or "ServiceNow – Create Ticket" or "MCP").',
          'Choose Authentication (End-user vs Maker credentials) and review Inputs ("Dynamically fill with AI").',
          'To show a rich UI card: inside a Topic Message node → + Add → Adaptive card → paste your JSON from adaptivecards.io/designer.',
        ],
        snippet: {
          title: 'Production Adaptive Card JSON (Order Status Card in Copilot Studio)',
          code: `{
  "type": "AdaptiveCard",
  "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
  "version": "1.5",
  "body": [
    {
      "type": "TextBlock",
      "text": "📦 ఆర్డర్ స్టేటస్ (Order Status)",
      "weight": "Bolder",
      "size": "Medium"
    },
    {
      "type": "FactSet",
      "facts": [
        { "title": "Order ID:", "value": "ORD-4821" },
        { "title": "Status:", "value": "Out for Delivery ✅" },
        { "title": "City:", "value": "Hyderabad" }
      ]
    }
  ],
  "actions": [
    { "type": "Action.Submit", "title": "Request Refund" },
    { "type": "Action.Submit", "title": "Talk to Support" }
  ]
}`,
        },
        callout: {
          type: 'tip',
          title: 'MCP (Model Context Protocol) in Copilot Studio',
          te: 'కొత్త Copilot Studio లో మీరు MCP Servers ని నేరుగా Tools గా కనెక్ట్ చేయవచ్చు — ఒకేసారి డజన్ల కొద్దీ డెవలపర్ & ఎంటర్‌ప్రైజ్ టూల్స్ ఆటోమేటిక్‌గా ఏజెంట్‌కు అందుబాటులోకి వస్తాయి!',
          en: 'Copilot Studio natively supports adding MCP (Model Context Protocol) servers as Tools for standardized enterprise integrations.',
        },
        quiz: {
          qTe: 'చాట్ విండోలో సాధారణ టెక్స్ట్ బదులు బటన్లు, టేబుల్స్ మరియు ఫారమ్స్ చూపించడానికి Copilot Studio లో ఏది వాడతారు?',
          qEn: 'What do you use inside a Message or Question node to render rich buttons, fact tables, and forms?',
          options: [
            { te: 'Adaptive Cards', en: 'Adaptive Cards' },
            { te: 'Notepad TXT file', en: 'Notepad TXT file' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! Adaptive Cards Microsoft Teams మరియు Web Widget లో సూపర్ రిచ్ ఇంటరాక్టివ్ UI ఇస్తాయి.',
          explainEn: 'Right! Adaptive Cards render rich native UI across Microsoft Teams and Web chat.',
        },
      },
      {
        id: 'u13',
        unitNumber: 13,
        readTime: '12 min',
        xp: 180,
        titleTe: 'Power Automate Agent Flows కనెక్ట్ చేయడం (Multi-Step Automation)',
        titleTeng: 'Power Automate Agent Flows connect cheyadam',
        titleEn: 'Calling Power Automate Agent Flows',
        audioTe:
          'ఒకే API కాల్ సరిపోనప్పుడు — ఉదాహరణకు "ముందు SQL డేటాబేస్ చెక్ చేయి → మేనేజర్ నుండి Teams లో Approval అడుగు → ఆమోదించగానే Dataverse అప్‌డేట్ చేసి కస్టమర్‌కు ఈమెయిల్ పంపు" లాంటి మల్టీ-స్టెప్ బిజినెస్ ప్రాసెస్ కోసం Power Automate Agent Flows వాడతారు! Copilot Studio లో ఒక Agent Flow కు 3 భాగాలు ఉంటాయి: 1) Trigger: "When an agent calls the flow" (Inputs తీసుకుంటుంది), 2) మధ్యలో మీ బిజినెస్ స్టెప్స్ (Approvals, SharePoint, HTTP, Dataverse), 3) చివర్లో "Respond to the agent" (Output విలువలను తిరిగి ఏజెంట్‌కు పంపుతుంది)!',
        audioTeng:
          'Oke API call sariponappudu — multi-step business workflow (SQL check -> Teams Manager Approval -> Dataverse update -> Email) kosam Power Automate Agent Flows vaadathaaru! Copilot Studio Agent Flow lo 3 parts untaayi: Trigger ("When an agent calls the flow"), middle automation steps, mariyu "Respond to the agent" (Output values back to your agent)!',
        audioEn:
          'When a task requires multi-step orchestration — like querying SQL, requesting Manager Approval in Teams, updating Dataverse, and emailing a confirmation — build a Power Automate Agent Flow. Every Agent Flow starts with "When an agent calls the flow" (inputs) and finishes with "Respond to the agent" (outputs).',
        sections: [
          {
            headingTe: '1. Agent Flow బిల్డ్ చేసేటప్పుడు 3 ప్రో నియమాలు',
            headingEn: '1. Three Pro Rules for Reliable Agent Flows',
            bodyTe:
              '1) Timeout జాగ్రత్త: చాట్‌లో యూజర్ వెయిట్ చేస్తున్నప్పుడు Flow 100 సెకన్లలోపు పూర్తి కావాలి! ఒకవేళ Manager Approval కు గంటలు పట్టే పని అయితే, వెంటనే "Respond to the agent" ద్వారా "మీ రిక్వెస్ట్ మేనేజర్‌కు పంపబడింది ✅" అని రిప్లై ఇచ్చి, Approval ను బ్యాక్‌గ్రౌండ్‌లో నడిపించండి!\n2) Error Handling (Scope Try/Catch): API ఫెయిల్ అయితే క్రాష్ అవ్వకుండా friendly error message ని Output లో పంపండి.\n3) Solution లోపలే క్రియేట్ చేయండి: అప్పుడే ఏజెంట్‌తో పాటు ప్రొడక్షన్‌కు వెళ్తుంది!',
            bodyEn:
              'Watch the ~100-second synchronous chat timeout (respond early if waiting on long human approvals), wrap risky connectors in Try/Catch Scopes, and always store Agent Flows inside the same Power Platform Solution.',
          },
        ],
        clickPath: [
          'In Copilot Studio, go to Flows (or inside a Topic: + Add a tool → + New Agent flow).',
          'Configure Trigger "When an agent calls the flow" → add typed Inputs (e.g., Text: OrderID, Number: RefundAmount).',
          'Add your automation actions (e.g., Dataverse Get Row, Start and wait for an Approval, Office 365 Send Email).',
          'Configure "Respond to the agent" → add Outputs (e.g., Text: TicketNumber, Text: StatusMessage) → Publish the flow!',
        ],
        table: {
          headers: ['Requirement', 'Use Direct Connector Tool', 'Use Power Automate Agent Flow'],
          rows: [
            ['Single quick lookup (e.g., Get Weather)', 'Yes — fastest ✅', 'Unnecessary overhead'],
            ['Multi-step logic + Loops + Conditions', 'No', 'Yes — full workflow control ✅'],
            ['Human-in-the-Loop Teams Approval', 'No', 'Yes — Approvals connector ✅'],
          ],
        },
        callout: {
          type: 'important',
          title: 'Avoid the 100-Second Chat Timeout!',
          te: 'లాంగ్-రన్నింగ్ Approvals కోసం "Respond to the agent" యాక్షన్‌ను Approval కంటే ముందే పెట్టండి — అప్పుడు యూజర్‌కు వెంటనే కన్ఫర్మేషన్ వెళ్ళి, బ్యాక్‌గ్రౌండ్‌లో మేనేజర్ అప్రూవల్ పూర్తవుతుంది!',
          en: 'Place "Respond to the agent" BEFORE long human Approval waits so the chat returns an instant confirmation without timing out.',
        },
        quiz: {
          qTe: 'Power Automate Agent Flow నుండి ఫలితాన్ని తిరిగి Copilot Studio Agent కు పంపే ఫైనల్ యాక్షన్ పేరు ఏమిటి?',
          qEn: 'Which action sends calculated output variables back from a Power Automate Flow to your Copilot Studio Agent?',
          options: [
            { te: 'Respond to the agent', en: 'Respond to the agent' },
            { te: 'Terminate computer', en: 'Terminate computer' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! "Respond to the agent" ద్వారా Output Variables తిరిగి మీ ఏజెంట్‌కు అందుతాయి.',
          explainEn: 'Right! "Respond to the agent" returns typed output variables directly to your agent.',
        },
      },
      {
        id: 'u14',
        unitNumber: 14,
        readTime: '11 min',
        xp: 190,
        titleTe: 'Event Triggers & Autonomous Agents (యూజర్ లేకుండానే పనిచేసే Agent!)',
        titleTeng: 'Event Triggers & Autonomous Agents',
        titleEn: 'Event Triggers & Autonomous Agents',
        audioTe:
          'యూనిట్ 14 లో Microsoft Copilot Studio లోని అత్యంత శక్తివంతమైన ఫీచర్ చూద్దాం — Autonomous Agents! సాధారణంగా యూజర్ "హలో" అని టైప్ చేస్తేనే బాట్ మేల్కొంటుంది. కానీ Autonomous Agent లో మీరు Event Triggers సెట్ చేయవచ్చు: ఉదాహరణకు "support@company.com కు కొత్త కస్టమర్ ఈమెయిల్ రాగానే", లేదా "SharePoint ఫోల్డర్‌లో కొత్త ఇన్వాయిస్ PDF అప్‌లోడ్ అవ్వగానే", లేదా "Dataverse లో కొత్త లీడ్ క్రియేట్ అవ్వగానే" — ఏజెంట్ స్వయంగా మేల్కొని, ఆ డేటా చదివి, Knowledge చెక్ చేసి, ERP లో టికెట్ క్రియేట్ చేసి, మేనేజర్‌కు Teams లో సమ్మరీ పంపుతుంది!',
        audioTeng:
          'Unit 14 lo Microsoft Copilot Studio loni most powerful feature chooddaam — Autonomous Agents! Normal ga user "Hello" ani type chesthene bot wake up avuthundi. Kaani Autonomous Agent lo meeru Event Triggers set cheyavachhu: like "New Email received", "New PDF uploaded to SharePoint", ledha "New Dataverse Lead created" — agent swayanga wake up ayi, data chadivi, Tools call chesi, manager ku Teams summary pamputhundi!',
        audioEn:
          'Autonomous Agents don’t wait for a human to open a chat window! By attaching Event Triggers (such as "When a new email arrives", "When a file is created in SharePoint", or "When a Dataverse row is added"), your agent wakes up automatically, reasons over the event payload using Instructions + Knowledge + Tools, and takes action in the background.',
        sections: [
          {
            headingTe: '1. రియల్-వరల్డ్ Autonomous Agent ఉదాహరణ (Invoice Triage)',
            headingEn: '1. Real-World Autonomous Agent Pattern: Email Triage',
            bodyTe:
              '1) Trigger: Shared Inbox లో కొత్త కస్టమర్ ఈమెయిల్ రావడం.\n2) Instructions: "ఈమెయిల్ లోని ఆర్డర్ నంబర్ & సమస్యను చదువు. SharePoint Refund Policy చెక్ చెయ్. ఒకవేళ రీఫండ్ Rs. 2,000 లోపు ఉంటే ఆటోమేటిక్‌గా డ్రాఫ్ట్ రిప్లై సిద్ధం చేసి ServiceNow టికెట్ క్రియేట్ చెయ్; ఎక్కువైతే Teams లో మేనేజర్ అప్రూవల్ అడుగు."\n3) Audit: జరిగిన ప్రతి స్టెప్ Activity ట్యాబ్‌లో రికార్డ్ అవుతుంది!',
            bodyEn:
              'Combine an Email/SharePoint Trigger with clear decision Instructions, Knowledge lookup, and a Teams Approval escalation rule for high-value exceptions — and audit every autonomous run inside the Activity tab.',
          },
        ],
        clickPath: [
          'Ensure Generative Orchestration is ON under Settings → Generative AI.',
          'Open your Agent → Overview → scroll to Triggers → click + Add trigger.',
          'Choose an event trigger (e.g., "When a new email arrives (V3)" or "When a row is added in Dataverse").',
          'Update Agent Instructions explaining exactly what steps to take when that trigger fires.',
          'Monitor every autonomous execution under the Activity tab!',
        ],
        table: {
          headers: ['Trigger Example', 'Autonomous Agent Action', 'Human Safety Gate'],
          rows: [
            ['New Support Email (Outlook)', 'Classify urgency, check Knowledge, draft reply & log ticket', 'Human reviews draft before send'],
            ['New Resume PDF (SharePoint)', 'Extract skills, match job description, post score to Teams', 'Recruiter approves interview'],
            ['New Lead (Dynamics 365)', 'Research account, summarize history, assign sales rep', 'Sales rep confirms outreach'],
          ],
        },
        callout: {
          type: 'important',
          title: 'Always Monitor Autonomous Runs in Activity Tab',
          te: 'Autonomous Agent ను లైవ్‌లో పెట్టే ముందు ఎప్పుడూ డ్రాఫ్ట్/అప్రూవల్ మోడ్‌లో టెస్ట్ చేసి, Activity Map లో ప్రతి నిర్ణయాన్ని చెక్ చేయండి!',
          en: 'Always test Autonomous Triggers with draft-only or Teams-approval actions first, verifying every decision inside the Activity tab.',
        },
        quiz: {
          qTe: 'యూజర్ చాట్ చేయకుండానే, కొత్త ఈమెయిల్ లేదా కొత్త SharePoint ఫైల్ రాగానే Agent ను స్వయంగా స్టార్ట్ చేసే ఫీచర్ ఏది?',
          qEn: 'Which Copilot Studio feature automatically wakes up an agent when a new email or SharePoint file arrives?',
          options: [
            { te: 'Event Triggers (Autonomous Agents)', en: 'Event Triggers (Autonomous Agents)' },
            { te: 'Greeting System Topic', en: 'Greeting System Topic' },
          ],
          correct: 0,
          explainTe: 'సూపర్! Event Triggers ద్వారానే ఏజెంట్స్ 24×7 స్వయంగా బ్యాక్‌గ్రౌండ్‌లో పనిచేస్తాయి.',
          explainEn: 'Nailed it! Event Triggers power 24×7 background autonomous agents.',
        },
      },
    ],
  },

  {
    id: 'mod5',
    number: 5,
    titleTe: 'Module 5: Testing, Security, Publishing & Analytics',
    titleTeng: 'Module 5: Testing, Security, Publishing & Analytics',
    titleEn: 'Module 5: Testing, Authentication, Publishing & Analytics',
    duration: '40 min • 3 Units',
    xp: 550,
    objectives: [
      'Debug topics, variables, and Generative Orchestration plans using the Test Pane & Activity Map',
      'Configure Microsoft Entra ID SSO vs Manual OAuth2 authentication and publish to Teams, Web & WhatsApp',
      'Analyze live Telemetry KPIs (Engagement, Resolution Rate, Escalation Rate, Abandon Rate, CSAT) & Transcripts',
    ],
    units: [
      {
        id: 'u15',
        unitNumber: 15,
        readTime: '10 min',
        xp: 170,
        titleTe: 'Test Your Agent Pane & Activity Map Debugging',
        titleTeng: 'Test Your Agent Pane & Activity Map Debugging',
        titleEn: 'Testing & Debugging with the Activity Map',
        audioTe:
          'మాడ్యూల్ 5 లో మీ ఏజెంట్‌ను ప్రొడక్షన్‌కు సిద్ధం చేసే చివరి 3 కీలక దశలు నేర్చుకుందాం! మొదట టెస్టింగ్ & డీబగ్గింగ్. Copilot Studio లో కుడివైపు ఉండే "Test your agent" ప్యానెల్‌లో మీరు లైవ్‌గా చాట్ చేసి టెస్ట్ చేయవచ్చు. ప్రో డెవలపర్లు ఎప్పుడూ పైన ఉన్న "Activity Map" ఐకాన్‌ను ఆన్ చేసి టెస్ట్ చేస్తారు! Activity Map లో ఏజెంట్ ఏ Knowledge చదివింది, ఏ Topic లేదా Tool ఎంచుకుంది, ఏ Inputs పంపింది, ఏ Variables లో ఏ విలువ సేవ్ అయింది — ప్రతి ఒక్కటీ స్టెప్-బై-స్టెప్ డయాగ్రమ్‌లా స్పష్టంగా కనిపిస్తుంది!',
        audioTeng:
          'Module 5 lo mee agent ni production ku ready chese chivari 3 key steps nerchukundaam! Modata Testing & Debugging. Right side unde "Test your agent" panel lo live chat chesi test cheyavachhu. Pro developers eppudoo paina unna "Activity Map" icon ni ON chesi test chesthaaru — agent ye Knowledge chadivindi, ye Topic/Tool pick chesindi, Variables lo em save ayyindi antha clear ga kanipisthundi!',
        audioEn:
          'Before publishing, thoroughly test your agent using the built-in Test Pane with the Activity Map enabled. The Activity Map visually traces every Generative Orchestration decision — showing which Knowledge chunks, Topics, Tool inputs/outputs, and Variables fired on every single turn.',
        sections: [
          {
            headingTe: '1. Activity Map తో బగ్స్ 30 సెకన్లలో పట్టుకోవడం',
            headingEn: '1. Debugging Common Issues via the Activity Map',
            bodyTe:
              '• తప్పు Topic ఓపెన్ అయిందా? → Activity Map లో కారణం చూసి, రెండు Topics యొక్క Descriptions స్పష్టంగా వేరు చేయండి.\n• Knowledge నుండి ఆన్సర్ రాలేదా? → ఏ డాక్యుమెంట్స్ సెర్చ్ అయ్యాయో చూసి, Knowledge Status "Ready" ఉందో లేదో & Content Moderation చెక్ చేయండి.\n• Tool/Flow ఫెయిల్ అయిందా? → Activity Map లోనే నేరుగా పంపిన JSON Inputs & Error Code కనిపిస్తుంది!',
            bodyEn:
              'Use the Activity Map to diagnose wrong topic routing (fix Descriptions), empty Knowledge hits (verify indexing status & moderation), and failed Flows (inspect exact input/output payloads).',
          },
        ],
        clickPath: [
          'Click "Test" at the top-right to open the Test your agent pane.',
          'Toggle ON the "Activity map" icon at the top of the Test pane.',
          'Send a realistic multi-part Telugu/English prompt and click each node in the Activity Map to inspect inputs, outputs, and citations.',
          'Click the Variables icon (x) to watch Topic and Global variables update live!',
        ],
        table: {
          headers: ['Test Tool', 'What It Shows You'],
          rows: [
            ['Activity Map', 'Visual step-by-step orchestration trace (Knowledge → Topic → Tool)'],
            ['Variable Watcher (x)', 'Live values of Topic, Global & System variables during chat'],
            ['Evaluation / Test Sets', 'Batch-run 50+ golden questions before every production release'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Build a 25-Question Golden Test List',
          te: 'ప్రొడక్షన్‌లో మార్పులు చేసిన ప్రతిసారి కనీసం 25 రియల్ యూజర్ ప్రశ్నలు (తెలుగు + Tenglish + Edge cases) టెస్ట్ చేసి, పాత ఫీచర్లు బ్రేక్ అవ్వలేదని నిర్ధారించుకోండి!',
          en: 'Maintain a 25+ question regression test set (including Telugu, Tenglish, and out-of-scope edge cases) before every Publish.',
        },
        quiz: {
          qTe: 'టెస్టింగ్ సమయంలో ఏజెంట్ ఏ Knowledge, Topic, లేదా Tool ఎంచుకుందో స్టెప్-బై-స్టెప్ చూపించే Copilot Studio ఫీచర్ ఏది?',
          qEn: 'Which built-in Copilot Studio debugging view visualizes which Knowledge, Topics, and Tools fired during a test chat?',
          options: [
            { te: 'Activity Map', en: 'Activity Map' },
            { te: 'Browser Bookmarks', en: 'Browser Bookmarks' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! Activity Map తో ఏజెంట్ లోపల జరిగే ప్రతి నిర్ణయాన్ని లైవ్‌లో డీబగ్ చేయవచ్చు.',
          explainEn: 'Right! The Activity Map shows every orchestration step, tool call, and citation.',
        },
      },
      {
        id: 'u16',
        unitNumber: 16,
        readTime: '11 min',
        xp: 190,
        titleTe: 'Security, Authentication & Publishing to Teams, Web & WhatsApp',
        titleTeng: 'Security, Authentication & Publishing Channels',
        titleEn: 'Authentication & Publishing to Teams, Website & Channels',
        audioTe:
          'యూనిట్ 16 లో Authentication మరియు Channels Publishing చూద్దాం! పబ్లిష్ చేసే ముందు Settings → Security → Authentication చెక్ చేయడం తప్పనిసరి. 1) Authenticate with Microsoft — ఇది ఇంటర్నల్ Microsoft Teams ఉద్యోగుల కోసం బెస్ట్ (ఆటోమేటిక్ Entra ID Single Sign-On!). 2) No Authentication — పబ్లిక్ వెబ్‌సైట్ విజిటర్స్ కోసం. 3) Authenticate Manually — బయటి కస్టమర్లకు కస్టమ్ OAuth2 లాగిన్ కోసం! ఆ తర్వాత పైన "Publish" నొక్కి, Channels ట్యాబ్‌లో Microsoft Teams, Custom Website (Iframe/Web Chat), Facebook, WhatsApp (Omnichannel/Azure Communication Services), లేదా Mobile App లో లైవ్ చేయవచ్చు!',
        audioTeng:
          'Unit 16 lo Authentication mariyu Channels Publishing chooddaam! Publish chese mundu Settings -> Security -> Authentication check cheyadam must. Internal Microsoft Teams employees kosam "Authenticate with Microsoft" (Entra ID SSO), public websites kosam "No Authentication", mariyu external customer login kosam "Authenticate Manually" (OAuth2). Tharvaatha "Publish" nokki Channels lo Teams, Custom Website, ledha WhatsApp lo live cheyavachhu!',
        audioEn:
          'Configure Security & Authentication before publishing: "Authenticate with Microsoft" for seamless Teams Entra ID SSO, "No Authentication" for public websites, or "Authenticate Manually" for custom OAuth2 portals. Once published, deploy across Microsoft Teams, Custom Websites, Mobile Apps, or WhatsApp/Omnichannel from the Channels tab.',
        sections: [
          {
            headingTe: '1. Publish బటన్ గురించి ముఖ్యమైన విషయం!',
            headingEn: '1. Remember: Draft Changes Are NOT Live Until You Publish',
            bodyTe:
              'మీరు Topics లేదా Instructions ఎడిట్ చేసినప్పుడల్లా అవి Test Pane లో వెంటనే కనిపిస్తాయి — కానీ లైవ్ యూజర్లకు మాత్రం మీరు టాప్-రైట్ లో ఉన్న **Publish** బటన్ క్లిక్ చేసిన తర్వాతే అప్‌డేట్ అవుతాయి! ఇది చాలా సేఫ్ డిజైన్.',
            bodyEn:
              'Changes immediately appear in the Test Pane for makers, while live users continue seeing the last stable snapshot until you explicitly click Publish.',
          },
        ],
        clickPath: [
          'Go to Settings → Security → Authentication → pick Microsoft Entra ID (internal Teams) or No Authentication (public website).',
          'Click Publish (top-right) and wait for the green confirmation banner.',
          'Go to Channels → select "Microsoft Teams and Microsoft 365 Copilot" → Turn on Teams → Open agent in Teams!',
          'For a Website: Go to Channels → Custom website → copy the Embed Iframe HTML snippet onto your site.',
        ],
        table: {
          headers: ['Authentication Mode', 'Best Channel / Audience', 'SharePoint Knowledge Supported?'],
          rows: [
            ['Authenticate with Microsoft', 'Microsoft Teams & M365 Copilot (Employees)', 'Yes — automatic SSO ✅'],
            ['Authenticate Manually (OAuth2)', 'Custom Customer Portals & External Apps', 'Yes (with Graph scopes) ✅'],
            ['No Authentication', 'Public Websites & Open FAQs', 'No (use Public Web / Uploaded PDFs)'],
          ],
        },
        snippet: {
          title: 'Website Embed Snippet (Copilot Studio → Channels → Custom Website)',
          code: `<!-- Paste into your company website HTML -->
<iframe
  src="https://copilotstudio.microsoft.com/environments/YOUR-ENV-ID/bots/YOUR-AGENT-ID/webchat?__version__=2"
  frameborder="0"
  style="width: 400px; height: 600px; border-radius: 12px;"
  title="Contoso Telugu Support Agent"
></iframe>`,
        },
        callout: {
          type: 'important',
          title: 'Teams Admin Approval',
          te: 'మీరు ఏజెంట్‌ను మొత్తం కంపెనీకి Microsoft Teams లో "Show to everyone in my org" ద్వారా పబ్లిష్ చేసినప్పుడు, మీ Microsoft Teams Admin దాన్ని Teams Admin Center లో ఒకసారి Approve చేయాలి.',
          en: 'Submitting an agent to your entire organization in Teams requires a one-time approval by your Microsoft Teams Admin.',
        },
        quiz: {
          qTe: 'ఇంటర్నల్ ఉద్యోగుల కోసం Microsoft Teams లో SharePoint పర్మిషన్స్‌తో ఆటోమేటిక్ SSO లాగిన్ కావాలంటే ఏ Authentication ఎంచుకోవాలి?',
          qEn: 'Which Authentication option gives internal Microsoft Teams users seamless Entra ID SSO and SharePoint grounding?',
          options: [
            { te: 'Authenticate with Microsoft', en: 'Authenticate with Microsoft' },
            { te: 'No Authentication', en: 'No Authentication' },
          ],
          correct: 0,
          explainTe: 'కరెక్ట్! "Authenticate with Microsoft" Entra ID SSO ను ఆటోమేటిక్‌గా సెట్ చేస్తుంది.',
          explainEn: 'Right! "Authenticate with Microsoft" enables seamless Entra ID SSO in Teams.',
        },
      },
      {
        id: 'u17',
        unitNumber: 17,
        readTime: '11 min',
        xp: 190,
        titleTe: 'Analytics Dashboard, CSAT & Continuous Improvement',
        titleTeng: 'Analytics Dashboard, CSAT & Continuous Improvement',
        titleEn: 'Performance Analytics, Telemetry & Continuous Improvement',
        audioTe:
          'చివరి యూనిట్ 17 కు అభినందనలు! ఒక ఏజెంట్‌ను పబ్లిష్ చేయడం అసలు ప్రయాణానికి ఆరంభం మాత్రమే. Copilot Studio లోని Analytics ట్యాబ్‌లో ప్రొఫెషనల్ ఇంజనీర్లు ప్రతి వారం 5 ముఖ్యమైన KPIs ను పరిశీలిస్తారు: 1) Total Sessions & Engagement Rate, 2) Resolution Rate — హ్యూమన్ హెల్ప్ లేకుండా ఏజెంట్ స్వయంగా పరిష్కరించిన చాట్స్ (మంచి టార్గెట్ 75% పైన!), 3) Escalation Rate — లైవ్ ఏజెంట్‌కు వెళ్ళిన చాట్స్, 4) Abandon Rate — యూజర్ మధ్యలోనే ఆపేసిన చాట్స్, మరియు 5) CSAT (కస్టమర్ సంతృప్తి స్కోర్). ప్రతి వారం ఫెయిల్ అయిన Transcripts డౌన్‌లోడ్ చేసి, కొత్త Knowledge లేదా Topics యాడ్ చేస్తూ ఉంటే మీ ఏజెంట్ ప్రతి నెల మరింత స్మార్ట్ అవుతుంది! ఇప్పుడు పైన ఉన్న Practice Lab ట్యాబ్‌లో మీ నాలెడ్జ్‌ను ప్రాక్టీస్ చేయండి!',
        audioTeng:
          'Chivari Unit 17 ku congratulations! Agent ni publish cheyadam journey ki start maatrame. Copilot Studio loni Analytics tab lo pro engineers prathi vaaram 5 key KPIs check chesthaaru: Engagement Rate, Resolution Rate (target > 75%), Escalation Rate, Abandon Rate, mariyu CSAT Score. Prathi vaaram failed Transcripts download chesi, missing Knowledge ledha Topics add chesthe mee agent prathi nela inkaa smart avuthundi! Ippudu paina unna Practice Lab tab lo mee skills practice cheyandi!',
        audioEn:
          'Congratulations on reaching the final unit! Launching your agent is just Day 1. In Copilot Studio’s Analytics tab, monitor 5 key KPIs weekly: Engagement Rate, Resolution Rate (target >75%), Escalation Rate, Abandon Rate, and CSAT. Download Conversation Transcripts to uncover unanswered questions, add missing Knowledge or Topics, and improve your agent continuously!',
        sections: [
          {
            headingTe: '1. Weekly Pro Optimization Routine (రియల్ కంపెనీ ప్రాసెస్)',
            headingEn: '1. The Weekly Copilot Studio Optimization Loop',
            bodyTe:
              '1) Analytics → Summary లో Resolution Rate & Abandon Rate చెక్ చేయండి.\n2) Analytics → Topics లో ఏ Topic లో ఎక్కువ మంది మధ్యలోనే వదిలేస్తున్నారో గుర్తించి, అక్కడ అనవసరమైన Question nodes తగ్గించండి.\n3) Analytics → Knowledge లో ఏ ప్రశ్నలకు Citation దొరకలేదో చూసి, ఆ కొత్త PDF/FAQ ను Knowledge లో యాడ్ చేయండి.\n4) Dataverse ConversationTranscript టేబుల్ నుండి Transcripts విశ్లేషించి కొత్త Custom Topics జోడించండి!',
            bodyEn:
              'Every week: inspect Summary KPIs, shorten Topics with high Abandon rates, upload missing documents for unanswered Knowledge queries, and review Dataverse ConversationTranscripts to spot emerging customer intents.',
          },
        ],
        clickPath: [
          'Open your Agent → click Analytics in the top/left navigation.',
          'Review Summary KPIs: Total Sessions, Engagement Rate, Resolution Rate, Escalation Rate, Abandon Rate, and CSAT.',
          'Check the Knowledge & Actions tabs inside Analytics to see answer rates and connector error rates.',
          'Go to Sessions → download CSV transcripts of unresolved chats to plan next week’s improvements!',
        ],
        table: {
          headers: ['Analytics KPI', 'Healthy Enterprise Target', 'How to Improve If Low/High'],
          rows: [
            ['Resolution Rate', '> 75%', 'Add missing Knowledge docs & fix unclear Topic Descriptions'],
            ['Escalation Rate', '< 15%', 'Connect missing Power Automate Flows / self-service Tools'],
            ['Abandon Rate', '< 10%', 'Enable Slot Filling & shorten long Question flows'],
            ['CSAT (1–5 ★)', '> 4.3 ★', 'Improve Telugu/English clarity, citations & Adaptive Cards'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Course Complete — Try the Copilot Studio Practice Lab!',
          te: 'మీరు మొత్తం 5 మాడ్యూల్స్ & 17 యూనిట్స్ పూర్తి చేశారు! పైన ఉన్న "Copilot Studio Practice Lab" ట్యాబ్‌లో Topic Authoring, Live Test Pane & Activity Map ప్రాక్టీస్ చేయండి!',
          en: 'You completed all 5 Modules & 17 Units! Open the "Copilot Studio Practice Lab" tab at the top to test Topics, Variables, and the Activity Map hands-on.',
        },
        quiz: {
          qTe: 'హ్యూమన్ సపోర్ట్ అవసరం లేకుండా మీ Copilot Studio Agent స్వయంగా పరిష్కరించిన సంభాషణల శాతాన్ని ఏ KPI చూపిస్తుంది?',
          qEn: 'Which Analytics KPI measures the percentage of sessions resolved completely by the agent without human escalation?',
          options: [
            { te: 'Resolution Rate', en: 'Resolution Rate' },
            { te: 'Abandon Rate', en: 'Abandon Rate' },
          ],
          correct: 0,
          explainTe: 'పక్కా ఆన్సర్! Resolution Rate (> 75%) అనేది ఏ Copilot Studio ప్రాజెక్ట్‌కైనా అత్యంత ముఖ్యమైన ROI మెట్రిక్!',
          explainEn: 'Spot on! Resolution Rate (>75%) is the primary ROI metric for Copilot Studio agents.',
        },
      },
    ],
  },
];
