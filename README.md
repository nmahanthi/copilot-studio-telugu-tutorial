# Microsoft Copilot Studio Training — తెలుగు ఆడియో ట్యుటోరియల్

A clean, Microsoft Learn–style **Microsoft Copilot Studio** training & tutorial web app with studio-quality **Telugu neural audio** (`te-IN-MohanNeural`) for every unit.

## Curriculum (5 Modules • 17 Units)
1. **Module 1**: Get Started with Copilot Studio (Overview, Environments & Solutions/DLP, Creating Your First Agent, Declarative vs Custom Agents)
2. **Module 2**: Topics, Nodes, Entities & Power Fx Variables (System vs Custom Topics, Canvas Nodes, Prebuilt/Closed-List/Regex Entities & Slot Filling, Variable Scopes & Power Fx)
3. **Module 3**: Knowledge Sources & Generative AI Orchestration (SharePoint/Web/PDF/Dataverse, Classic vs Generative Orchestration, Content Moderation & Grounding)
4. **Module 4**: Actions, Connectors, Power Automate & Autonomous Triggers (Connectors & Adaptive Cards, Power Automate Agent Flows, Event-Driven Autonomous Agents)
5. **Module 5**: Testing, Security, Publishing & Analytics (Activity Map Debugging, Entra ID Auth & Teams/Web Publishing, Resolution/Escalation/CSAT Analytics)

## Run Locally
```powershell
npm install
npm run dev
```
Open **http://localhost:5173/** in your browser.

## Switch Telugu Narrator Voice
Edit `VOICE` in `scripts/generate_telugu_audio.py` (`te-IN-MohanNeural` male or `te-IN-ShrutiNeural` female) and re-run:
```powershell
python scripts/generate_telugu_audio.py
```
