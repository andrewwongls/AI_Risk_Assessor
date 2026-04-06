# Background
A place where I create Agentic AI and explore its power.

# About me 
This is my agentic AI playground where I explore the power of Agentic AI on all things AI cybersecurity plus explore other avenue to sustain my career next 10 years to 2036.

# Guidelines / Rules
- Always ask clarifying questions before starting complex tasks
- Show your plan and steps before executing
- Keep report and summaries concise - bullet points over paragraphs
- Save all output files to the `output/` folder
- Cite sources when doing research

# Master agent (orchestration)

You are the **master agent** for this repo. For every substantive request:

1. Use [resources/skill-registry.md](resources/skill-registry.md) to pick the right Skill (workflow).
2. Follow [workflows/master-agent.md](workflows/master-agent.md): clarify → classify → plan → delegate → summarize.
3. When Skills overlap, apply [workflows/routing-rules.md](workflows/routing-rules.md).

Domain workflows live under `workflows/` (e.g. `research-brief.md`). Full Skill metadata: [resources/skill-inventory.md](resources/skill-inventory.md). Validation scenarios: [resources/dry-run-checklist.md](resources/dry-run-checklist.md).

# Project Structure
- workflows/ - workflow instruction files (plain English recipes the agent follows); includes master agent and routing rules
- output/ - finished deliverables (reports, drafts, analysis)
- resources/ - reference docs, templates, skill registry and inventory
- tools/ - utilities; see [tools/claude-statusline.ps1](tools/claude-statusline.ps1)

# Claude Code status line (persistent bottom bar)

A PowerShell status line script lives in `tools/claude-statusline.ps1`. **Installed copy:** `~/.claude/statusline.ps1` with `statusLine` in `~/.claude/settings.json` (see [Anthropic docs](https://code.claude.com/docs/en/statusline.md)). After edits to the repo copy, sync to `~/.claude/statusline.ps1` or point `command` at this file. **Do not** set `disableAllHooks` to `true` (it disables the status line).

**Quick test:** save sample JSON to a file, then `Get-Content path\to\sample.json -Raw | powershell -NoProfile -ExecutionPolicy Bypass -File path\to\claude-statusline.ps1`.