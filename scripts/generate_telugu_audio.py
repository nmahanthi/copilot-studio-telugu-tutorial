"""
Generates all 17 full-length Telugu Neural Voice MP3 lectures (u01.mp3 - u17.mp3)
AND exact millisecond SentenceBoundary timestamps + synchronized Copilot Studio
video screen cues into public/audio/timings.json!
"""
import asyncio
import json
import re
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
DATA_FILES = [
    ROOT / "src" / "data" / "detailedAudio1to8.js",
    ROOT / "src" / "data" / "detailedAudio9to17.js",
]
OUT_DIR = ROOT / "public" / "audio"
TIMINGS_PATH = OUT_DIR / "timings.json"
VOICE = "te-IN-MohanNeural"


def classify_cue(unit_id: str, sentence: str, idx: int, total: int):
    """
    Maps each exact Telugu/English sentence to the exact Copilot Studio UI screen,
    highlighted UI element, cursor target (x%, y%), and chapter label so the
    video screen transitions at the EXACT millisecond the narrator mentions it!
    """
    s = sentence.lower()

    # Unit-specific default screen
    defaults = {
        "u01": ("cs_home", "overview", 50, 48, "Copilot Studio Overview"),
        "u02": ("cs_environments", "env_pipeline", 50, 46, "Environments & Governance"),
        "u03": ("cs_create_agent", "new_agent", 52, 46, "Create Your First Agent"),
        "u04": ("cs_agent_types", "compare", 50, 48, "Declarative vs Custom"),
        "u05": ("cs_topics_list", "system_topics", 48, 44, "System & Custom Topics"),
        "u06": ("cs_canvas", "canvas_flow", 50, 44, "Authoring Canvas Nodes"),
        "u07": ("cs_entities", "slot_fill", 50, 46, "Entities & Slot Filling"),
        "u08": ("cs_variables_fx", "scopes", 50, 46, "Variables & Power Fx"),
        "u09": ("cs_knowledge", "knowledge_list", 50, 46, "Enterprise Knowledge"),
        "u10": ("cs_orchestration", "gen_orch", 50, 46, "Generative Orchestration"),
        "u11": ("cs_moderation", "mod_levels", 50, 46, "Content Moderation"),
        "u12": ("cs_tools", "connectors", 50, 46, "Connectors & Adaptive Cards"),
        "u13": ("cs_flows", "agent_flow", 50, 46, "Power Automate Flows"),
        "u14": ("cs_triggers", "event_triggers", 50, 46, "Autonomous Triggers"),
        "u15": ("cs_activity_map", "test_pane", 50, 46, "Test Pane & Activity Map"),
        "u16": ("cs_publish", "auth_channels", 50, 46, "Auth & Multi-Channel Publish"),
        "u17": ("cs_analytics", "kpi_dashboard", 50, 46, "Analytics & Transcripts"),
    }
    scene, highlight, cx, cy, chapter = defaults.get(unit_id, ("cs_home", "overview", 50, 50, "Lesson"))

    # Fine-grained sentence-level UI focus & cursor coordinates (exact sync!)
    if unit_id == "u01":
        if "power virtual agents" in s or "pva" in s or "2019" in s:
            highlight, cx, cy, chapter = "pva_evolution", 32, 30, "PVA → Copilot Studio"
        elif "autonomous" in s or "conversational" in s:
            highlight, cx, cy, chapter = "agent_modes", 64, 30, "Conversational & Autonomous"
        elif "instructions" in s or "persona" in s:
            highlight, cx, cy, chapter = "pillar_instructions", 24, 58, "1. Instructions"
        elif "knowledge" in s or "sharepoint" in s or "citation" in s:
            highlight, cx, cy, chapter = "pillar_knowledge", 41, 58, "2. Knowledge"
        elif "topics" in s or "leave" in s:
            highlight, cx, cy, chapter = "pillar_topics", 58, 58, "3. Topics"
        elif "tools" in s or "connectors" in s or "1,400" in s:
            highlight, cx, cy, chapter = "pillar_tools", 75, 58, "4. Tools & Connectors"
        elif "triggers" in s or "channels" in s or "teams" in s:
            highlight, cx, cy, chapter = "pillar_channels", 88, 58, "5. Triggers & Channels"
        elif "copilotstudio.microsoft.com" in s or "environment" in s or "మెనూ" in s:
            highlight, cx, cy, chapter = "ui_nav", 14, 44, "Portal Navigation"
        elif "credits" in s or "trial" in s or "లైసెన్సింగ్" in s:
            highlight, cx, cy, chapter = "licensing", 78, 82, "Licensing & Credits"

    elif unit_id == "u02":
        if "default" in s:
            highlight, cx, cy, chapter = "default_warn", 78, 18, "Avoid Default Env"
        elif "development" in s or "dev" in s:
            highlight, cx, cy, chapter = "env_dev", 28, 44, "Dev Environment"
        elif "test" in s or "uat" in s:
            highlight, cx, cy, chapter = "env_uat", 52, 44, "Test / UAT Env"
        elif "production" in s or "managed" in s or "rollback" in s:
            highlight, cx, cy, chapter = "env_prod", 76, 44, "Production (Managed)"
        elif "connection reference" in s:
            highlight, cx, cy, chapter = "conn_ref", 62, 72, "Connection References"
        elif "solution" in s or "publisher" in s:
            highlight, cx, cy, chapter = "solutions", 32, 72, "Solutions & ALM"
        elif "dlp" in s or "data loss" in s or "blocked" in s or "gmail" in s:
            highlight, cx, cy, chapter = "dlp_policy", 72, 74, "DLP Policies"

    elif unit_id == "u03":
        if "describe" in s or "+ new agent" in s:
            highlight, cx, cy, chapter = "new_agent_btn", 26, 26, "+ New Agent"
        elif "skip to configure" in s:
            highlight, cx, cy, chapter = "skip_config", 76, 82, "Skip to Configure"
        elif "name" in s or "icon" in s:
            highlight, cx, cy, chapter = "field_name", 42, 32, "Name & Icon"
        elif "description" in s:
            highlight, cx, cy, chapter = "field_desc", 42, 45, "Description"
        elif "instructions" in s or "tone" in s or "language" in s or "guardrail" in s or "fallback" in s:
            highlight, cx, cy, chapter = "field_inst", 42, 62, "Instructions (4 Pillars)"
        elif "knowledge" in s or "sharepoint" in s:
            highlight, cx, cy, chapter = "field_know", 42, 78, "Add Knowledge"
        elif "create" in s or "overview" in s or "save" in s or "test" in s:
            highlight, cx, cy, chapter = "create_save", 82, 24, "Create, Save & Test"

    elif unit_id == "u04":
        if "declarative" in s or "m365" in s or "microsoft 365 copilot" in s or "సినారియో a" in s:
            highlight, cx, cy, chapter = "card_declarative", 32, 52, "Declarative Agent"
        elif "custom" in s or "standalone" in s or "website" in s or "whatsapp" in s or "సినారియో b" in s or "సినారియో c" in s:
            highlight, cx, cy, chapter = "card_custom", 70, 52, "Custom Standalone Agent"

    elif unit_id == "u05":
        if "conversation start" in s or "greeting" in s:
            highlight, cx, cy, chapter = "sys_greeting", 42, 32, "Greeting & Start"
        elif "conversational boosting" in s or "generative answers" in s:
            highlight, cx, cy, chapter = "sys_boosting", 42, 46, "Conversational Boosting"
        elif "fallback" in s:
            highlight, cx, cy, chapter = "sys_fallback", 42, 60, "Fallback System Topic"
        elif "escalate" in s or "end of conversation" in s or "on error" in s:
            highlight, cx, cy, chapter = "sys_escalate", 42, 74, "Escalate, End & Error"
        elif "custom" in s or "add a topic" in s or "trigger" in s or "toggle" in s:
            highlight, cx, cy, chapter = "custom_topics", 74, 42, "Custom Topics & Triggers"

    elif unit_id == "u06":
        if "send a message" in s or "adaptive card" in s or "quick replies" in s or "speech" in s:
            highlight, cx, cy, chapter = "node_message", 34, 30, "1. Send a Message"
        elif "ask a question" in s or "identify" in s or "reprompt" in s or "question behavior" in s:
            highlight, cx, cy, chapter = "node_question", 34, 46, "2. Ask a Question"
        elif "condition" in s or "branch" in s or "formula" in s:
            highlight, cx, cy, chapter = "node_condition", 34, 62, "3. Add a Condition"
        elif "variable management" in s or "parse value" in s or "clear variable" in s:
            highlight, cx, cy, chapter = "node_var", 68, 34, "4. Variable Management"
        elif "redirect" in s or "topic management" in s or "end current" in s:
            highlight, cx, cy, chapter = "node_redirect", 68, 52, "5. Topic Redirect"
        elif "add a tool" in s or "yaml" in s or "code editor" in s:
            highlight, cx, cy, chapter = "node_tool_yaml", 68, 72, "6. Tools & YAML Editor"

    elif unit_id == "u07":
        if "ord-4821" in s or "హైదరాబాద్" in s or "slot filling" in s or "skip" in s:
            highlight, cx, cy, chapter = "slot_demo", 50, 28, "Smart Slot Filling"
        elif "prebuilt" in s or "date and time" in s or "email" in s:
            highlight, cx, cy, chapter = "ent_prebuilt", 26, 66, "Prebuilt Entities"
        elif "closed list" in s or "synonyms" in s or "smart matching" in s:
            highlight, cx, cy, chapter = "ent_closed", 52, 66, "Closed List + Synonyms"
        elif "regex" in s or "regular expression" in s or "పిన్‌కోడ్" in s:
            highlight, cx, cy, chapter = "ent_regex", 78, 66, "Custom Regex Entity"

    elif unit_id == "u08":
        if "topic variable" in s or "topic." in s or "receive values" in s:
            highlight, cx, cy, chapter = "var_topic", 25, 36, "Topic Variables"
        elif "global variable" in s or "global." in s:
            highlight, cx, cy, chapter = "var_global", 50, 36, "Global Variables"
        elif "system variable" in s or "system." in s or "displayname" in s:
            highlight, cx, cy, chapter = "var_system", 75, 36, "System Variables"
        elif "environment variable" in s or "env." in s:
            highlight, cx, cy, chapter = "var_env", 50, 52, "Environment Variables"
        elif "power fx" in s or "datediff" in s or "upper" in s or "first(split" in s or "isblank" in s:
            highlight, cx, cy, chapter = "fx_editor", 52, 76, "Power Fx Formulas"

    elif unit_id == "u09":
        if "public website" in s or "bing" in s or "2 లెవల్స్" in s:
            highlight, cx, cy, chapter = "k_web", 26, 38, "Public Websites"
        elif "sharepoint" in s or "onedrive" in s or "security trimming" in s or "entra id" in s:
            highlight, cx, cy, chapter = "k_sharepoint", 52, 38, "SharePoint + Entra ACL"
        elif "upload" in s or "pdf" in s or "ready" in s:
            highlight, cx, cy, chapter = "k_files", 78, 38, "Uploaded PDF/DOCX"
        elif "dataverse" in s or "azure ai search" in s or "glossary" in s:
            highlight, cx, cy, chapter = "k_dataverse", 38, 68, "Dataverse & AI Search"
        elif "general knowledge" in s or "description" in s:
            highlight, cx, cy, chapter = "k_settings", 72, 68, "General Knowledge OFF"

    elif unit_id == "u10":
        if "classic" in s or "trigger phrases" in s:
            highlight, cx, cy, chapter = "orch_classic", 28, 46, "Classic Mode"
        elif "generative" in s or "plan" in s or "multi-step" in s or "స్టెప్" in s:
            highlight, cx, cy, chapter = "orch_gen", 72, 46, "Generative Orchestration"
        elif "description" in s or "overlapping" in s or "hybrid" in s or "activity map" in s:
            highlight, cx, cy, chapter = "orch_rules", 52, 78, "4 Golden Rules"

    elif unit_id == "u11":
        if "high" in s or "బ్యాంకింగ్" in s:
            highlight, cx, cy, chapter = "mod_high", 26, 40, "High Moderation"
        elif "medium" in s:
            highlight, cx, cy, chapter = "mod_med", 52, 40, "Medium Moderation"
        elif "low" in s:
            highlight, cx, cy, chapter = "mod_low", 78, 40, "Low Moderation"
        elif "shield" in s or "injection" in s or "jailbreak" in s or "xpia" in s:
            highlight, cx, cy, chapter = "mod_shield", 36, 72, "Prompt Shields"
        elif "ai builder" in s or "prompt" in s or "json" in s:
            highlight, cx, cy, chapter = "mod_prompt_tool", 72, 72, "AI Builder Prompt Tool"

    elif unit_id == "u12":
        if "prebuilt" in s or "1,400" in s or "outlook" in s or "servicenow" in s:
            highlight, cx, cy, chapter = "tool_prebuilt", 28, 36, "1,400+ Connectors"
        elif "custom connector" in s or "openapi" in s or "mcp" in s:
            highlight, cx, cy, chapter = "tool_mcp", 68, 36, "REST & MCP Servers"
        elif "authentication" in s or "end user" in s or "maker" in s or "dynamically fill" in s:
            highlight, cx, cy, chapter = "tool_auth", 34, 68, "Auth & AI Input Fill"
        elif "adaptive card" in s or "adaptivecards.io" in s:
            highlight, cx, cy, chapter = "tool_card", 72, 68, "Adaptive Cards UI"

    elif unit_id == "u13":
        if "when an agent calls" in s or "input" in s:
            highlight, cx, cy, chapter = "flow_trigger", 50, 26, "1. Agent Trigger"
        elif "middle" in s or "dataverse" in s or "approval" in s:
            highlight, cx, cy, chapter = "flow_middle", 50, 48, "2. Business Workflow"
        elif "respond to the agent" in s or "output" in s:
            highlight, cx, cy, chapter = "flow_respond", 50, 72, "3. Respond to Agent"
        elif "100" in s or "timeout" in s:
            highlight, cx, cy, chapter = "flow_timeout", 76, 48, "100s Timeout Pattern"
        elif "try" in s or "catch" in s or "scope" in s or "publish" in s:
            highlight, cx, cy, chapter = "flow_trycatch", 26, 68, "Try/Catch & Publish"

    elif unit_id == "u14":
        if "reactive" in s or "autonomous" in s or "prerequisite" in s:
            highlight, cx, cy, chapter = "trig_intro", 32, 32, "Autonomous Agents"
        elif "email" in s or "sharepoint" in s or "dataverse" in s or "recurrence" in s or "add trigger" in s:
            highlight, cx, cy, chapter = "trig_add", 32, 62, "+ Add Event Trigger"
        elif "instructions" in s or "urgent" in s or "servicenow" in s:
            highlight, cx, cy, chapter = "trig_plan", 68, 42, "Autonomous Reasoning"
        elif "activity" in s or "hitl" in s or "human" in s or "draft" in s:
            highlight, cx, cy, chapter = "trig_audit", 68, 72, "Activity Audit & HITL"

    elif unit_id == "u15":
        if "test" in s or "refresh" in s or "reset" in s:
            highlight, cx, cy, chapter = "dbg_testpane", 78, 48, "Test Your Agent Pane"
        elif "activity map" in s or "diagram" in s or "knowledge" in s:
            highlight, cx, cy, chapter = "dbg_map", 38, 46, "Live Activity Map"
        elif "variable" in s or "ord-4821" in s or "clear variable" in s:
            highlight, cx, cy, chapter = "dbg_vars", 42, 74, "Variable Watcher {x}"
        elif "బగ్" in s or "evaluation" in s or "golden" in s or "25" in s:
            highlight, cx, cy, chapter = "dbg_eval", 66, 74, "Debug & Golden Tests"

    elif unit_id == "u16":
        if "authenticate with microsoft" in s or "sso" in s or "entra" in s:
            highlight, cx, cy, chapter = "auth_ms", 28, 36, "Entra ID SSO"
        elif "no authentication" in s or "authenticate manually" in s or "oauth2" in s:
            highlight, cx, cy, chapter = "auth_other", 28, 64, "No Auth / Manual OAuth2"
        elif "publish" in s or "డ్రాఫ్ట్" in s:
            highlight, cx, cy, chapter = "pub_btn", 78, 22, "Publish Snapshot"
        elif "teams" in s or "availability" in s or "admin" in s:
            highlight, cx, cy, chapter = "ch_teams", 70, 48, "Microsoft Teams Channel"
        elif "website" in s or "iframe" in s or "demo" in s or "whatsapp" in s or "voice" in s:
            highlight, cx, cy, chapter = "ch_web", 70, 74, "Website & WhatsApp"

    elif unit_id == "u17":
        if "engagement" in s or "total sessions" in s:
            highlight, cx, cy, chapter = "kpi_eng", 24, 34, "Engagement Rate"
        elif "resolution" in s or "75%" in s:
            highlight, cx, cy, chapter = "kpi_res", 48, 34, "Resolution Rate (>75%)"
        elif "escalation" in s or "abandon" in s:
            highlight, cx, cy, chapter = "kpi_esc", 74, 34, "Escalation & Abandon"
        elif "csat" in s or "4.3" in s:
            highlight, cx, cy, chapter = "kpi_csat", 32, 66, "CSAT Score (4.3+★)"
        elif "transcript" in s or "dataverse" in s or "power bi" in s or "unanswered" in s or "practice lab" in s:
            highlight, cx, cy, chapter = "kpi_trans", 70, 66, "Transcripts & Optimization"

    return {
        "scene": scene,
        "highlight": highlight,
        "cx": cx,
        "cy": cy,
        "chapter": chapter,
    }


def extract_units():
    units = []
    pattern = re.compile(r"(u\d+):\s*`([^`]+)`", re.MULTILINE)
    for path in DATA_FILES:
        text = path.read_text(encoding="utf-8")
        for m in pattern.finditer(text):
            units.append((m.group(1), m.group(2).strip()))
    return units


async def synth_one(unit_id: str, text: str, sem: asyncio.Semaphore):
    out_mp3 = OUT_DIR / f"{unit_id}.mp3"
    cues = []
    async with sem:
        comm = edge_tts.Communicate(text=text, voice=VOICE, rate="+0%")
        audio_chunks = bytearray()
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                audio_chunks.extend(chunk["data"])
            elif chunk["type"] == "SentenceBoundary":
                start_s = round(chunk["offset"] / 10_000_000, 3)
                dur_s = round(chunk["duration"] / 10_000_000, 3)
                cues.append(
                    {
                        "start": start_s,
                        "end": round(start_s + dur_s, 3),
                        "text": chunk["text"],
                    }
                )
        out_mp3.write_bytes(audio_chunks)

    # Attach exact Copilot Studio screen cues to every millisecond sentence cue
    enriched = []
    total = max(1, len(cues))
    for i, c in enumerate(cues):
        meta = classify_cue(unit_id, c["text"], i, total)
        enriched.append({**c, **meta})

    # Build clean chapter markers (dedup consecutive chapters)
    chapters = []
    for c in enriched:
        if not chapters or chapters[-1]["label"] != c["chapter"]:
            chapters.append({"start": c["start"], "label": c["chapter"]})

    total_dur = enriched[-1]["end"] if enriched else 0
    print(f"[OK] {unit_id}.mp3 ({len(audio_chunks)/1024:.0f} KB • {int(total_dur//60)}m {int(total_dur%60):02d}s • {len(enriched)} synced cues)")
    return unit_id, {"duration": total_dur, "chapters": chapters, "cues": enriched}


async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    units = extract_units()
    print(f"Synthesizing {len(units)} millisecond-synced Copilot Studio Telugu videos with {VOICE}...")
    sem = asyncio.Semaphore(4)
    results = await asyncio.gather(*(synth_one(uid, txt, sem) for uid, txt in units))
    timings = {uid: data for uid, data in sorted(results)}
    TIMINGS_PATH.write_text(json.dumps(timings, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved exact millisecond timings to {TIMINGS_PATH}!")


if __name__ == "__main__":
    asyncio.run(main())
