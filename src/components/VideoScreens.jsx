import React from 'react';

const hi = (current, ...ids) => (ids.includes(current) ? 'vs-hi' : '');

/**
 * Renders the authentic Microsoft Copilot Studio UI Screen corresponding to
 * the exact millisecond SentenceBoundary cue currently being spoken!
 */
export default function VideoScreens({ scene, highlight }) {
  switch (scene) {
    case 'cs_home':
      return (
        <div className="vs-page">
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'pva_evolution', 'overview')}`}>
              <span className="vs-tag">Evolution (2019 → 2026)</span>
              <h4>Power Virtual Agents → Copilot Studio</h4>
              <p>Flowchart Chatbots upgraded into Full Enterprise AI Agent Platform</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'agent_modes')}`}>
              <span className="vs-tag">2 Agent Modes</span>
              <h4>💬 Conversational + ⚡ Autonomous</h4>
              <p>Chat in Teams/Web/WhatsApp OR wake up automatically on Email/SharePoint events</p>
            </div>
          </div>

          <div className="vs-section-lbl">5 CORE PILLARS OF MICROSOFT COPILOT STUDIO</div>
          <div className="vs-pillars-5">
            <div className={`vs-mini ${hi(highlight, 'pillar_instructions')}`}>
              <strong>1. Instructions</strong>
              <small>Role, Tone & Guardrails</small>
            </div>
            <div className={`vs-mini ${hi(highlight, 'pillar_knowledge')}`}>
              <strong>2. Knowledge</strong>
              <small>SharePoint, Web, PDF, Dataverse</small>
            </div>
            <div className={`vs-mini ${hi(highlight, 'pillar_topics')}`}>
              <strong>3. Topics</strong>
              <small>Deterministic Flows</small>
            </div>
            <div className={`vs-mini ${hi(highlight, 'pillar_tools')}`}>
              <strong>4. Tools</strong>
              <small>1,400+ Connectors & Flows</small>
            </div>
            <div className={`vs-mini ${hi(highlight, 'pillar_channels')}`}>
              <strong>5. Channels</strong>
              <small>Teams, Web, WhatsApp</small>
            </div>
          </div>

          <div className="vs-bottom-strip">
            <div className={`vs-pill-box ${hi(highlight, 'ui_nav')}`}>
              🌐 copilotstudio.microsoft.com → Home • Agents • Flows • Tools • Solutions
            </div>
            <div className={`vs-pill-box ${hi(highlight, 'licensing')}`}>
              💳 Billing: Free Trial / Copilot Credits & Message Packs
            </div>
          </div>
        </div>
      );

    case 'cs_environments':
      return (
        <div className="vs-page">
          <div className={`vs-alert-bar ${hi(highlight, 'default_warn')}`}>
            ⚠️ Never build production agents in the <strong>Default Environment</strong> — isolate Dev / UAT / Prod!
          </div>
          <div className="vs-section-lbl">ENTERPRISE ALM DEPLOYMENT PIPELINE</div>
          <div className="vs-row-3">
            <div className={`vs-box ${hi(highlight, 'env_dev', 'env_pipeline')}`}>
              <span className="vs-tag blue">1. Development</span>
              <h4>Unmanaged Solution</h4>
              <p>Build Agents, Topics, Flows & Connection References</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'env_uat')}`}>
              <span className="vs-tag amber">2. Test / UAT</span>
              <h4>Managed Solution</h4>
              <p>QA Sign-off & Business Regression Testing</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'env_prod')}`}>
              <span className="vs-tag green">3. Production</span>
              <h4>Managed (Locked)</h4>
              <p>Live Users • Safe Rollback & Governance</p>
            </div>
          </div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'solutions', 'conn_ref')}`}>
              <span className="vs-tag">Power Platform Solution</span>
              <h4>📦 Solutions + Connection References</h4>
              <p>Swap Dev test accounts to Prod service accounts on import without editing Flows</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'dlp_policy')}`}>
              <span className="vs-tag red">Security Governance</span>
              <h4>🛡️ DLP Policies (Business vs Blocked)</h4>
              <p>Blocks SharePoint data from leaking to Gmail/Twitter connectors</p>
            </div>
          </div>
        </div>
      );

    case 'cs_create_agent':
      return (
        <div className="vs-page">
          <div className="vs-top-action-row">
            <div className={`vs-btn-sim ${hi(highlight, 'new_agent_btn', 'new_agent')}`}>+ New agent</div>
            <div className={`vs-btn-sim primary ${hi(highlight, 'create_save')}`}>Create & Save</div>
          </div>
          <div className="vs-form-sim">
            <div className={`vs-field ${hi(highlight, 'field_name')}`}>
              <label>Name & Icon</label>
              <div className="vs-val">Contoso HR & IT Support Agent</div>
            </div>
            <div className={`vs-field ${hi(highlight, 'field_desc')}`}>
              <label>Description (Read by Generative Orchestrator)</label>
              <div className="vs-val">Helps Contoso India employees with HR leave, IT tickets & policies in Telugu & English.</div>
            </div>
            <div className={`vs-field ${hi(highlight, 'field_inst')}`}>
              <label>Instructions (Role • Telugu/English Rule • Strict Grounding • Escalate)</label>
              <div className="vs-val">Match user language (Telugu/English). Cite documents. Never guess policies or salary.</div>
            </div>
            <div className="vs-row-2">
              <div className={`vs-field ${hi(highlight, 'field_know')}`}>
                <label>Knowledge Sources</label>
                <div className="vs-val">🔗 SharePoint HR Site + Public FAQ URL</div>
              </div>
              <div className={`vs-btn-sim outline ${hi(highlight, 'skip_config')}`}>
                ⚡ Skip to configure (Pro Choice)
              </div>
            </div>
          </div>
        </div>
      );

    case 'cs_agent_types':
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">ARCHITECTURE DECISION: WHICH AGENT TYPE?</div>
          <div className="vs-row-2 stretch">
            <div className={`vs-box tall ${hi(highlight, 'card_declarative', 'compare')}`}>
              <span className="vs-tag blue">Inside M365 Copilot</span>
              <h4>1. Declarative Agent</h4>
              <ul className="vs-list">
                <li>✓ Fast 10-minute setup inside M365 Copilot Chat</li>
                <li>✓ Scoped Instructions + SharePoint + Actions</li>
                <li>✓ Uses existing M365 Copilot license</li>
                <li>✕ No custom Topics / Power Fx / Public Website</li>
              </ul>
            </div>
            <div className={`vs-box tall ${hi(highlight, 'card_custom')}`}>
              <span className="vs-tag green">Full Platform Power</span>
              <h4>2. Custom Standalone Agent</h4>
              <ul className="vs-list">
                <li>✓ Full Authoring Canvas (Topics, Entities, Power Fx)</li>
                <li>✓ Publish to Website, Teams, WhatsApp & Voice</li>
                <li>✓ Autonomous Event Triggers (Email/SharePoint)</li>
                <li>✓ Custom OAuth2 or Public No-Auth support</li>
              </ul>
            </div>
          </div>
        </div>
      );

    case 'cs_topics_list':
      return (
        <div className="vs-page">
          <div className="vs-row-2 stretch">
            <div className="vs-col">
              <div className="vs-section-lbl">BUILT-IN SYSTEM TOPICS</div>
              <div className={`vs-list-row ${hi(highlight, 'sys_greeting', 'system_topics')}`}>
                <strong>Conversation Start / Greeting</strong> <span>Auto-welcome</span>
              </div>
              <div className={`vs-list-row ${hi(highlight, 'sys_boosting')}`}>
                <strong>Conversational Boosting</strong> <span>GenAI Knowledge</span>
              </div>
              <div className={`vs-list-row ${hi(highlight, 'sys_fallback')}`}>
                <strong>Fallback</strong> <span>Reprompt ×2 → Escalate</span>
              </div>
              <div className={`vs-list-row ${hi(highlight, 'sys_escalate')}`}>
                <strong>Escalate / End / On Error</strong> <span>Live Handoff & CSAT</span>
              </div>
            </div>
            <div className="vs-col">
              <div className="vs-section-lbl">YOUR CUSTOM TOPICS</div>
              <div className={`vs-box tall ${hi(highlight, 'custom_topics')}`}>
                <span className="vs-tag green">+ Add a topic → From blank</span>
                <h4>Apply Leave • Track Order • IT Ticket</h4>
                <p>✓ 5–10 Diverse Trigger Phrases (Telugu + English)</p>
                <p>✓ Clear Description for Generative Orchestrator</p>
                <p>✓ Status Toggle (On / Off without deleting)</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cs_canvas':
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">COPILOT STUDIO AUTHORING CANVAS — 6 CORE NODES</div>
          <div className="vs-row-2">
            <div className="vs-col">
              <div className={`vs-node ${hi(highlight, 'node_message', 'canvas_flow')}`}>
                <strong>1. Send a message</strong>
                <small>Text • Adaptive Cards • Quick Replies • Speech</small>
              </div>
              <div className={`vs-node ${hi(highlight, 'node_question')}`}>
                <strong>2. Ask a question</strong>
                <small>Identify Entity → Rename Var • Reprompt & Interruption</small>
              </div>
              <div className={`vs-node ${hi(highlight, 'node_condition')}`}>
                <strong>3. Add a condition</strong>
                <small>Branches + Power Fx Formula + All other conditions</small>
              </div>
            </div>
            <div className="vs-col">
              <div className={`vs-node ${hi(highlight, 'node_var')}`}>
                <strong>4. Variable management</strong>
                <small>Set value • Parse JSON value • Clear variables</small>
              </div>
              <div className={`vs-node ${hi(highlight, 'node_redirect')}`}>
                <strong>5. Topic management (Redirect)</strong>
                <small>Call modular sub-topics with Inputs & Outputs</small>
              </div>
              <div className={`vs-node ${hi(highlight, 'node_tool_yaml')}`}>
                <strong>6. Add a tool & YAML Code Editor</strong>
                <small>Flows / Connectors • (⋯) Open YAML code editor</small>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cs_entities':
      return (
        <div className="vs-page">
          <div className={`vs-box ${hi(highlight, 'slot_demo', 'slot_fill')}`}>
            <span className="vs-tag green">PROACTIVE SLOT FILLING DEMO</span>
            <h4>User: "నా ఆర్డర్ <mark>ORD-4821</mark> ని <mark>Hyderabad</mark> అడ్రస్‌కు మార్చండి"</h4>
            <p>Auto-filled → <code>Topic.OrderID = ORD-4821</code> • <code>Topic.City = Hyderabad</code> → Skips 2 Question Nodes!</p>
          </div>
          <div className="vs-section-lbl">SETTINGS → ENTITIES (3 TYPES)</div>
          <div className="vs-row-3">
            <div className={`vs-box ${hi(highlight, 'ent_prebuilt')}`}>
              <span className="vs-tag blue">25+ Built-In</span>
              <h4>Prebuilt Entities</h4>
              <p>DateTime, Email, City, Phone, Money, Person Name</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'ent_closed')}`}>
              <span className="vs-tag amber">Categories</span>
              <h4>Closed List + Synonyms</h4>
              <p>Sick Leave (fever, medical) + Smart Matching ON</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'ent_regex')}`}>
              <span className="vs-tag green">Strict IDs</span>
              <h4>Regex Entity</h4>
              <p><code>ORD-[0-9]{'{4,6}'}</code> • PIN Codes • Employee IDs</p>
            </div>
          </div>
        </div>
      );

    case 'cs_variables_fx':
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">4 VARIABLE SCOPES IN COPILOT STUDIO</div>
          <div className="vs-row-3">
            <div className={`vs-box ${hi(highlight, 'var_topic', 'scopes')}`}>
              <span className="vs-tag">Local</span>
              <h4>Topic.*</h4>
              <p>Single topic run + Input/Output sharing</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'var_global')}`}>
              <span className="vs-tag blue">Session-Wide</span>
              <h4>Global.*</h4>
              <p>PreferredLanguage, CustomerTier</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'var_system')}`}>
              <span className="vs-tag green">Auto Metadata</span>
              <h4>System.*</h4>
              <p>User.DisplayName, Channel, FallbackCount</p>
            </div>
          </div>
          <div className={`vs-box ${hi(highlight, 'var_env')}`}>
            <strong>Env.* (Environment Variables):</strong> Store Dev vs Prod URLs & Support Emails for zero-edit ALM!
          </div>
          <div className={`vs-code-sim ${hi(highlight, 'fx_editor')}`}>
            <span className="vs-tag amber">Power Fx Formula Bar</span>
            <code>Upper(Trim(Topic.OrderID))  |  DateDiff(Topic.OrderDate, Today(), TimeUnit.Days) &lt;= 14</code>
          </div>
        </div>
      );

    case 'cs_knowledge':
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">KNOWLEDGE TAB → + ADD KNOWLEDGE</div>
          <div className="vs-row-3">
            <div className={`vs-box ${hi(highlight, 'k_web', 'knowledge_list')}`}>
              <span className="vs-tag blue">Public</span>
              <h4>🌐 Public Website</h4>
              <p>Up to 2 levels deep via Bing index</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'k_sharepoint')}`}>
              <span className="vs-tag green">Entra ID ACL 🔐</span>
              <h4>📂 SharePoint / OneDrive</h4>
              <p>Enforces signed-in user permissions!</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'k_files')}`}>
              <span className="vs-tag amber">Status: Ready ✅</span>
              <h4>📄 Upload PDF / DOCX</h4>
              <p>Direct Dataverse vector indexing</p>
            </div>
          </div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'k_dataverse')}`}>
              <h4>🗄️ Dataverse Tables & Azure AI Search</h4>
              <p>Structured Accounts/Cases + Synonyms & Glossary</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'k_settings')}`}>
              <h4>⚙️ Allow General Knowledge: OFF</h4>
              <p>Write crisp Descriptions • Force strict company citations only</p>
            </div>
          </div>
        </div>
      );

    case 'cs_orchestration':
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">SETTINGS → GENERATIVE AI ORCHESTRATION</div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'orch_classic')}`}>
              <span className="vs-tag">Classic Mode</span>
              <h4>Single Topic Trigger Match</h4>
              <p>Matches 1 Topic per user turn using Trigger Phrases only</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'orch_gen', 'gen_orch')}`}>
              <span className="vs-tag green">Generative Orchestration ✅</span>
              <h4>Multi-Step Dynamic Planner</h4>
              <p>Combines HR Knowledge + Leave Flow + Auto-fills missing inputs in 1 turn!</p>
            </div>
          </div>
          <div className={`vs-box ${hi(highlight, 'orch_rules')}`}>
            <span className="vs-tag blue">4 Golden Rules</span>
            <h4>1. Clear Descriptions • 2. Zero Overlap • 3. Hybrid Topics for Compliance • 4. Debug with Activity Map</h4>
          </div>
        </div>
      );

    case 'cs_moderation':
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">CONTENT MODERATION LEVELS</div>
          <div className="vs-row-3">
            <div className={`vs-box ${hi(highlight, 'mod_high', 'mod_levels')}`}>
              <span className="vs-tag green">Strictest</span>
              <h4>High Moderation</h4>
              <p>Banking, HR, Legal, Healthcare — Zero guesswork!</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'mod_med')}`}>
              <span className="vs-tag blue">Balanced Default</span>
              <h4>Medium Moderation</h4>
              <p>IT Helpdesk & General Internal FAQs</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'mod_low')}`}>
              <span className="vs-tag amber">Creative</span>
              <h4>Low Moderation</h4>
              <p>Internal brainstorming only (avoid for policy bots)</p>
            </div>
          </div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'mod_shield')}`}>
              <h4>🛡️ Azure Prompt Shields (Built-In)</h4>
              <p>Blocks Direct Jailbreaks & Indirect PDF/Web Prompt Injections (XPIA)</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'mod_prompt_tool')}`}>
              <h4>✨ AI Builder Custom Prompt Tool</h4>
              <p>Structured JSON extraction, Sentiment & Telugu Summarization</p>
            </div>
          </div>
        </div>
      );

    case 'cs_tools':
      return (
        <div className="vs-page">
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'tool_prebuilt', 'connectors')}`}>
              <span className="vs-tag blue">1,400+ Connectors</span>
              <h4>🔌 Prebuilt Enterprise Tools</h4>
              <p>Outlook, Teams, SharePoint, ServiceNow, Salesforce, SAP, SQL, Jira</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'tool_mcp')}`}>
              <span className="vs-tag green">Extensible</span>
              <h4>🌐 Custom REST & MCP Servers</h4>
              <p>Upload OpenAPI spec or connect standardized MCP Tool Servers</p>
            </div>
          </div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'tool_auth')}`}>
              <span className="vs-tag amber">Configuration</span>
              <h4>🔐 End-User Auth + AI Input Fill</h4>
              <p>Runs under user’s M365 identity • Auto-extracts arguments from chat</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'tool_card')}`}>
              <span className="vs-tag">Rich UI</span>
              <h4>🃏 Adaptive Cards Designer</h4>
              <p>Fact tables, status badges & Submit buttons bound with Power Fx</p>
            </div>
          </div>
        </div>
      );

    case 'cs_flows':
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">POWER AUTOMATE AGENT FLOW ARCHITECTURE</div>
          <div className="vs-row-3">
            <div className={`vs-box ${hi(highlight, 'flow_trigger', 'agent_flow')}`}>
              <span className="vs-tag blue">Step 1 • Entry</span>
              <h4>When an agent calls the flow</h4>
              <p>Typed Inputs: OrderID, Email, Amount</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'flow_middle')}`}>
              <span className="vs-tag amber">Step 2 • Logic</span>
              <h4>Dataverse / SQL / Approvals</h4>
              <p>Conditions, Loops & Multi-system steps</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'flow_respond')}`}>
              <span className="vs-tag green">Step 3 • Exit</span>
              <h4>Respond to the agent</h4>
              <p>Returns TicketNumber & StatusMessage</p>
            </div>
          </div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'flow_trycatch')}`}>
              <h4>🛡️ Try / Catch Scope + Solution Publish</h4>
              <p>Configure Run After (Failed/Timed out) → return clean error JSON</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'flow_timeout')}`}>
              <h4>⏱️ Beat the 100-Second Timeout!</h4>
              <p>Respond to Agent BEFORE long Teams Manager Approvals</p>
            </div>
          </div>
        </div>
      );

    case 'cs_triggers':
      return (
        <div className="vs-page">
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'trig_intro', 'event_triggers')}`}>
              <span className="vs-tag blue">Prerequisite</span>
              <h4>⚡ Autonomous Agent Mode</h4>
              <p>Requires Generative Orchestration ON — wakes up 24×7 without chat!</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'trig_plan')}`}>
              <span className="vs-tag amber">Instructions + Tools</span>
              <h4>🧠 Autonomous Triage Plan</h4>
              <p>Classify Urgency → Check SharePoint SOP → Create ServiceNow Ticket</p>
            </div>
          </div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'trig_add')}`}>
              <span className="vs-tag green">Overview → + Add trigger</span>
              <h4>📧 Email • 📂 SharePoint • 🗄️ Dataverse</h4>
              <p>Event payload (Subject, Body, Attachment) feeds straight to Agent</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'trig_audit')}`}>
              <span className="vs-tag red">Governance</span>
              <h4>📊 Activity Tab + Human Approval Gate</h4>
              <p>Start in Draft/Teams-Approval HITL mode & audit every run!</p>
            </div>
          </div>
        </div>
      );

    case 'cs_activity_map':
      return (
        <div className="vs-page">
          <div className="vs-row-2 stretch">
            <div className="vs-col">
              <div className={`vs-box ${hi(highlight, 'dbg_map', 'test_pane')}`}>
                <span className="vs-tag blue">Live Trace View</span>
                <h4>🗺️ Activity Map</h4>
                <p>Knowledge Scanned → Topic/Tool Selected → JSON Inputs & Outputs</p>
              </div>
              <div className={`vs-box ${hi(highlight, 'dbg_vars')}`}>
                <span className="vs-tag amber">Variable Watcher {'{x}'}</span>
                <h4>Topic.OrderID = "ORD-4821"</h4>
                <p>Verify Slot Filling & Clear Variables cleanly</p>
              </div>
              <div className={`vs-box ${hi(highlight, 'dbg_eval')}`}>
                <span className="vs-tag green">Pro QA</span>
                <h4>✅ 25–50 Question Golden Test Set</h4>
                <p>Regression-test Telugu, Tenglish & Edge Cases before Publish</p>
              </div>
            </div>
            <div className={`vs-box tall ${hi(highlight, 'dbg_testpane')}`}>
              <span className="vs-tag">Right Panel</span>
              <h4>💬 Test Your Agent Pane</h4>
              <p>🔄 Refresh Reset Button → Clears variables & restarts Greeting</p>
              <p>🗺️ Activity Map Toggle ON</p>
              <p>🔍 Inspect citations & latency live</p>
            </div>
          </div>
        </div>
      );

    case 'cs_publish':
      return (
        <div className="vs-page">
          <div className="vs-top-action-row">
            <div className="vs-section-lbl">SECURITY → AUTHENTICATION & CHANNELS</div>
            <div className={`vs-btn-sim primary ${hi(highlight, 'pub_btn')}`}>🚀 Publish Live Snapshot</div>
          </div>
          <div className="vs-row-2">
            <div className="vs-col">
              <div className={`vs-box ${hi(highlight, 'auth_ms', 'auth_channels')}`}>
                <span className="vs-tag green">Internal Default</span>
                <h4>🔐 Authenticate with Microsoft</h4>
                <p>Automatic Entra ID SSO + SharePoint Security Trimming</p>
              </div>
              <div className={`vs-box ${hi(highlight, 'auth_other')}`}>
                <span className="vs-tag amber">External Customers</span>
                <h4>🌐 No Auth / Manual OAuth2</h4>
                <p>Public FAQs (No Auth) or Customer Portals (OAuth2)</p>
              </div>
            </div>
            <div className="vs-col">
              <div className={`vs-box ${hi(highlight, 'ch_teams')}`}>
                <span className="vs-tag blue">Teams & M365</span>
                <h4>👥 Turn on Microsoft Teams</h4>
                <p>Share link, teammates, or Org-wide (Teams Admin approval)</p>
              </div>
              <div className={`vs-box ${hi(highlight, 'ch_web')}`}>
                <span className="vs-tag">Multi-Channel</span>
                <h4>💻 Website Iframe • Demo URL • WhatsApp</h4>
                <p>Embed HTML snippet or connect Dynamics 365 Voice/WhatsApp</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cs_analytics':
    default:
      return (
        <div className="vs-page">
          <div className="vs-section-lbl">ANALYTICS TAB — 5 ENTERPRISE TELEMETRY KPIS</div>
          <div className="vs-row-3">
            <div className={`vs-kpi ${hi(highlight, 'kpi_eng', 'kpi_dashboard')}`}>
              <span>Engagement Rate</span>
              <strong>88.5%</strong>
              <small>Quick Replies boost engagement</small>
            </div>
            <div className={`vs-kpi green ${hi(highlight, 'kpi_res')}`}>
              <span>Resolution Rate</span>
              <strong>79.2%</strong>
              <small>Target &gt; 75% (Primary ROI)</small>
            </div>
            <div className={`vs-kpi amber ${hi(highlight, 'kpi_esc')}`}>
              <span>Escalation / Abandon</span>
              <strong>12% / 8%</strong>
              <small>Targets &lt;15% &amp; &lt;10%</small>
            </div>
          </div>
          <div className="vs-row-2">
            <div className={`vs-box ${hi(highlight, 'kpi_csat')}`}>
              <span className="vs-tag green">End of Conversation</span>
              <h4>⭐ CSAT Score: 4.6 / 5 (Target &gt; 4.3)</h4>
              <p>Track user satisfaction across Telugu & English chats</p>
            </div>
            <div className={`vs-box ${hi(highlight, 'kpi_trans')}`}>
              <span className="vs-tag blue">Weekly Optimization</span>
              <h4>📥 Dataverse Transcripts + Unanswered Knowledge</h4>
              <p>Download CSV weekly → add missing FAQs & Power BI dashboards</p>
            </div>
          </div>
        </div>
      );
  }
}
