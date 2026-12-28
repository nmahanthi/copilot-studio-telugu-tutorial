import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Check,
  Database,
  GitBranch,
  MessageSquare,
  Plus,
  Send,
  Settings,
  Trash2,
  Variable,
  Wrench,
} from 'lucide-react';

const DEFAULT_TOPICS = [
  {
    id: 't_leave',
    name: 'Apply Leave Request',
    kind: 'Custom Topic',
    description: 'Use this when an employee wants to check leave balance or apply for sick/casual leave.',
    triggers: ['leave', 'sick leave', 'vacation', 'holiday', 'సెలవు'],
    tool: 'Power Automate: Leave Approval Flow',
    reply:
      'మీ {LeaveType} అభ్యర్థన నమోదు చేయబడింది ✅ (Employee: {UserName}). Power Automate ద్వారా మేనేజర్‌కు Teams Approval పంపబడింది!',
  },
  {
    id: 't_order',
    name: 'Track & Update Order',
    kind: 'Custom Topic',
    description: 'Use this when a user asks to track, cancel, or update delivery address for an order ID like ORD-4821.',
    triggers: ['order', 'ORD-', 'track', 'cancel', 'delivery', 'ఆర్డర్'],
    tool: 'Connector: Dataverse Get Order Row',
    reply:
      'ఆర్డర్ {OrderID} స్టేటస్: Out for Delivery ({City}) ✅. ఇంకా ఏదైనా సహాయం కావాలా?',
  },
  {
    id: 't_escalate',
    name: 'Escalate',
    kind: 'System Topic',
    description: 'Transfers the conversation to a live human support agent with transcript.',
    triggers: ['human', 'agent', 'manager', 'live support', 'మేనేజర్'],
    tool: 'Omnichannel Live Handoff',
    reply:
      'తప్పకుండా! మీ పూర్తి చాట్ ట్రాన్స్‌క్రిప్ట్‌తో లైవ్ సపోర్ట్ ఇంజనీర్‌కు కనెక్ట్ చేస్తున్నాను (Ticket #CS-409).',
  },
];

const QUICK_PROMPTS = [
  'Naa order ORD-4821 Hyderabad delivery status check cheyandi',
  'I want to apply for sick leave tomorrow',
  'What is our 2026 refund policy from SharePoint?',
  'Connect me to a live support manager',
];

function extractCopilotVariables(text) {
  const vars = {};
  const ord = text.match(/(ORD-\d{3,6})/i);
  if (ord) vars['Topic.OrderID'] = ord[1].toUpperCase();

  const city = text.match(/\b(Hyderabad|Vijayawada|Vizag|Bengaluru|Chennai|Tirupati)\b/i);
  if (city) vars['Topic.City'] = city[1];

  const leave = text.match(/\b(sick leave|casual leave|medical|vacation|earned leave)\b/i);
  if (leave) vars['Topic.LeaveType'] = leave[1];

  const isTe = /[\u0C00-\u0C7F]/.test(text) || /\b(naa|cheyandi|ela|entha|selavu)\b/i.test(text);
  vars['Global.UserLanguage'] = isTe ? 'te-IN (Telugu / Tenglish)' : 'en-US';
  return vars;
}

export default function PracticeLab() {
  const [tab, setTab] = useState('test'); // topics | settings | test | analytics
  const [agentName, setAgentName] = useState('Contoso Telugu HR & Support Agent');
  const [orchestration, setOrchestration] = useState('generative');
  const [moderation, setModeration] = useState('High');
  const [knowledgeText, setKnowledgeText] = useState(
    '[SharePoint • HR_Policy_2026.pdf p.4] Employees get 12 Sick Leaves and 15 Earned Leaves per year.\n' +
      '[SharePoint • Refund_SOP.pdf p.2] Customers receive a 100% refund within 14 days of order delivery.\n' +
      '[Public Website • Support_FAQ] Live Telugu & English support runs 9 AM – 9 PM IST.'
  );

  const [topics, setTopics] = useState(DEFAULT_TOPICS);
  const [newName, setNewName] = useState('');
  const [newTriggers, setNewTriggers] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newReply, setNewReply] = useState('');

  // Live Test Pane + Activity Map state
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'నమస్కారం! నేను మీ Copilot Studio Practice Agent ని. క్రింద ఒక ప్రశ్న అడగండి — పక్కనే Live Activity Map & Variable Watcher చూడండి.',
      meta: 'System Topic: Conversation Start',
    },
  ]);
  const [variables, setVariables] = useState({
    'System.User.DisplayName': 'Ravi Kumar',
    'System.Channel': 'Copilot Studio Test Pane',
    'Global.UserLanguage': 'te-IN',
  });
  const [activityMap, setActivityMap] = useState([]);

  const addTopic = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newTriggers.trim()) return;
    setTopics((prev) => [
      ...prev,
      {
        id: `t_${Date.now()}`,
        name: newName.trim(),
        kind: 'Custom Topic',
        description: newDesc.trim() || `Handles requests related to ${newName.trim()}.`,
        triggers: newTriggers.split(',').map((s) => s.trim()).filter(Boolean),
        tool: 'Power Automate Flow',
        reply: newReply.trim() || 'మీ అభ్యర్థన విజయవంతంగా పూర్తయింది ✅',
      },
    ]);
    setNewName('');
    setNewTriggers('');
    setNewDesc('');
    setNewReply('');
  };

  const sendMessage = (override) => {
    const query = (override ?? input).trim();
    if (!query) return;
    setInput('');

    const extracted = extractCopilotVariables(query);
    const mergedVars = { ...variables, ...extracted, 'System.Activity.Text': query.slice(0, 48) };
    setVariables(mergedVars);

    const lower = query.toLowerCase();
    const matchedTopic = topics.find((t) => t.triggers.some((tr) => lower.includes(tr.toLowerCase())));
    const knowledgeLines = knowledgeText.split('\n').filter(Boolean);
    const kHit =
      knowledgeLines.find((line) =>
        lower.split(/\s+/).some((w) => w.length > 3 && line.toLowerCase().includes(w))
      ) || knowledgeLines[0];

    const trace = [
      {
        step: '1. Input & Content Safety',
        detail: `Azure Content Safety & Prompt Shield passed (Moderation: ${moderation}).`,
      },
      {
        step: orchestration === 'generative' ? '2. Generative Orchestrator' : '2. Classic NLU Trigger Match',
        detail: matchedTopic
          ? `Selected "${matchedTopic.name}" • Slot-filled: ${Object.keys(extracted).join(', ')}`
          : orchestration === 'generative'
          ? 'No exact Topic needed → Routing to Conversational Boosting (Knowledge Grounding).'
          : 'No Trigger Phrase matched → Routing to System Fallback Topic.',
      },
    ];

    let reply = '';
    let meta = '';
    if (matchedTopic) {
      trace.push({
        step: `3. Action / Tool Node → ${matchedTopic.tool}`,
        detail: `Invoked with variables ${JSON.stringify(extracted)} → 200 OK.`,
      });
      reply = matchedTopic.reply
        .replace('{OrderID}', extracted['Topic.OrderID'] || 'ORD-PENDING')
        .replace('{City}', extracted['Topic.City'] || 'Registered City')
        .replace('{LeaveType}', extracted['Topic.LeaveType'] || 'Leave')
        .replace('{UserName}', variables['System.User.DisplayName']);
      meta = `${matchedTopic.kind}: ${matchedTopic.name} • Tool: ${matchedTopic.tool}`;
    } else if (orchestration === 'generative' && kHit) {
      trace.push({
        step: '3. Knowledge Retrieval (Entra ID Trimmed)',
        detail: `Grounded citation found: ${kHit}`,
      });
      reply = `మీ Knowledge Source ప్రకారం సమాధానం:\n${kHit}\n\n(Citation verified ✅ • Content Moderation: ${moderation})`;
      meta = 'System Topic: Conversational Boosting • Citation Attached';
    } else {
      trace.push({
        step: '3. System Fallback Topic',
        detail: 'Asked user to rephrase or escalate to live agent.',
      });
      reply = 'క్షమించండి, నాకు స్పష్టంగా అర్థం కాలేదు. దయచేసి కొంచెం వివరంగా అడగండి లేదా "Manager" అని టైప్ చేయండి.';
      meta = 'System Topic: Fallback';
    }

    setActivityMap(trace);
    setMessages((prev) => [...prev, { role: 'user', text: query }, { role: 'bot', text: reply, meta }]);
  };

  return (
    <div className="lab-wrap">
      <div className="lab-header">
        <div>
          <span className="ms-kicker">HANDS-ON SANDBOX • COPILOT STUDIO SIMULATOR</span>
          <h2>Copilot Studio Practice Lab</h2>
          <p className="muted">
            Author Custom Topics, adjust Orchestration & Knowledge, and test live conversations with the Activity Map and Variable Watcher.
          </p>
        </div>

        <div className="lab-tabs">
          <button className={tab === 'test' ? 'active' : ''} onClick={() => setTab('test')}>
            <MessageSquare size={15} /> Test Pane & Activity Map
          </button>
          <button className={tab === 'topics' ? 'active' : ''} onClick={() => setTab('topics')}>
            <GitBranch size={15} /> Topics ({topics.length})
          </button>
          <button className={tab === 'settings' ? 'active' : ''} onClick={() => setTab('settings')}>
            <Settings size={15} /> Knowledge & GenAI
          </button>
          <button className={tab === 'analytics' ? 'active' : ''} onClick={() => setTab('analytics')}>
            <BarChart3 size={15} /> Analytics KPIs
          </button>
        </div>
      </div>

      {tab === 'test' && (
        <div className="lab-two-col">
          <div className="ms-card">
            <div className="card-head-row">
              <h3>
                <MessageSquare size={16} /> Test Your Agent ({agentName})
              </h3>
              <span className="status-tag">Orchestration: {orchestration === 'generative' ? 'Generative AI' : 'Classic'}</span>
            </div>

            <div className="quick-row">
              {QUICK_PROMPTS.map((q, i) => (
                <button key={i} className="quick-btn" onClick={() => sendMessage(q)}>
                  {q}
                </button>
              ))}
            </div>

            <div className="chat-box">
              {messages.map((m, idx) => (
                <div key={idx} className={`msg ${m.role}`}>
                  <div>{m.text}</div>
                  {m.meta && <small className="msg-meta">{m.meta}</small>}
                </div>
              ))}
            </div>

            <div className="chat-input-row">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a test message in Telugu, Tenglish, or English..."
              />
              <button className="ms-btn-primary" onClick={() => sendMessage()}>
                <Send size={15} /> Send
              </button>
            </div>
          </div>

          <div className="lab-stack">
            <div className="ms-card">
              <h3>
                <Activity size={16} /> Activity Map (Orchestration Trace)
              </h3>
              {activityMap.length === 0 ? (
                <p className="muted">Send a test message on the left to inspect every decision in the Activity Map.</p>
              ) : (
                <div className="trace-list">
                  {activityMap.map((item, idx) => (
                    <div key={idx} className="trace-card">
                      <strong>{item.step}</strong>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="ms-card">
              <h3>
                <Variable size={16} /> Variable Watcher (Topic / Global / System)
              </h3>
              <div className="var-list">
                {Object.entries(variables).map(([k, v]) => (
                  <div key={k} className="var-item">
                    <code>{k}</code>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'topics' && (
        <div className="lab-two-col">
          <div className="ms-card">
            <h3>
              <Plus size={16} /> + Add a Custom Topic
            </h3>
            <form onSubmit={addTopic} className="ms-form">
              <label>
                Topic Name
                <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g., IT Password Reset" />
              </label>
              <label>
                Description (read by Generative Orchestrator)
                <input
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Use this when user wants to reset laptop or email password"
                />
              </label>
              <label>
                Trigger Phrases (comma-separated)
                <input
                  value={newTriggers}
                  onChange={(e) => setNewTriggers(e.target.value)}
                  placeholder="password, reset, locked account, పాస్‌వర్డ్"
                />
              </label>
              <label>
                Response Message
                <textarea
                  rows={3}
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  placeholder="మీ పాస్‌వర్డ్ రీసెట్ లింక్ మీ ఈమెయిల్‌కు పంపబడింది ✅"
                />
              </label>
              <button type="submit" className="ms-btn-primary">
                <Plus size={15} /> Save Topic
              </button>
            </form>
          </div>

          <div className="ms-card">
            <h3>
              <GitBranch size={16} /> Authored Topics (Custom & System)
            </h3>
            <div className="topic-cards">
              {topics.map((t) => (
                <div key={t.id} className="topic-row-card">
                  <div className="card-head-row">
                    <div>
                      <span className="pill-small">{t.kind}</span> <strong>{t.name}</strong>
                    </div>
                    {t.kind !== 'System Topic' && (
                      <button
                        className="btn-del"
                        onClick={() => setTopics((prev) => prev.filter((x) => x.id !== t.id))}
                        title="Delete Topic"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <p className="muted">{t.description}</p>
                  <div className="trigger-row">
                    {t.triggers.map((tr, i) => (
                      <span key={i} className="trigger-tag">
                        {tr}
                      </span>
                    ))}
                  </div>
                  <small className="tool-line">
                    <Wrench size={12} /> Connected Tool: <strong>{t.tool}</strong>
                  </small>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="lab-two-col">
          <div className="ms-card">
            <h3>
              <Settings size={16} /> Generative AI & Moderation Settings
            </h3>
            <div className="ms-form">
              <label>
                Agent Name
                <input value={agentName} onChange={(e) => setAgentName(e.target.value)} />
              </label>
              <label>
                Orchestration Mode
                <select value={orchestration} onChange={(e) => setOrchestration(e.target.value)}>
                  <option value="generative">Generative (Recommended — dynamically picks Topics & Knowledge)</option>
                  <option value="classic">Classic (Strict Trigger Phrase matching only)</option>
                </select>
              </label>
              <label>
                Content Moderation Level
                <select value={moderation} onChange={(e) => setModeration(e.target.value)}>
                  <option value="High">High (Strictest accuracy — HR / Banking / Policy)</option>
                  <option value="Medium">Medium (Balanced default)</option>
                  <option value="Low">Low (More creative)</option>
                </select>
              </label>
            </div>
          </div>

          <div className="ms-card">
            <h3>
              <Database size={16} /> Knowledge Sources (SharePoint / Public Web)
            </h3>
            <p className="muted">Edit simulated SharePoint / Website knowledge chunks tested in Conversational Boosting:</p>
            <textarea
              rows={7}
              value={knowledgeText}
              onChange={(e) => setKnowledgeText(e.target.value)}
              className="mono-area"
            />
          </div>
        </div>
      )}

      {tab === 'analytics' && (
        <div className="kpi-row">
          <div className="ms-card kpi-box">
            <span>Engagement Rate</span>
            <strong className="blue">88.5%</strong>
            <small>Users who interacted with a Topic or Knowledge answer</small>
          </div>
          <div className="ms-card kpi-box">
            <span>Resolution Rate</span>
            <strong className="green">79.2%</strong>
            <small>Target &gt; 75% resolved without human escalation</small>
          </div>
          <div className="ms-card kpi-box">
            <span>Escalation Rate</span>
            <strong className="amber">12.4%</strong>
            <small>Transferred cleanly via Escalate System Topic</small>
          </div>
          <div className="ms-card kpi-box">
            <span>Abandon Rate</span>
            <strong className="slate">8.4%</strong>
            <small>Healthy (&lt; 10%) thanks to Slot Filling</small>
          </div>
          <div className="ms-card kpi-box">
            <span>CSAT Score</span>
            <strong className="green">4.6 / 5 ★</strong>
            <small>Collected via End of Conversation System Topic</small>
          </div>
        </div>
      )}
    </div>
  );
}
