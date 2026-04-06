# Skill inventory

Source of truth for each managed Skill: id, purpose, triggers, inputs, outputs, and hard limits.

## Starter Skills (included in repo)

| Id | Purpose | Triggers (examples) | Required inputs | Default outputs | Hard limits |
|----|---------|---------------------|-----------------|-----------------|-------------|
| `research-brief` | Produce a cited research brief on a topic | "research", "literature", "what do we know about", "summarize sources" | Topic or question; depth (quick vs deep); preferred sources if any | `output/research-brief_<topic-slug>_<YYYYMMDD>.md` | Do not fabricate citations; if sources unavailable, state gaps explicitly |
| `security-topic-explainer` | Explain an AI/security concept for learning or stakeholders | "explain", "ELI5", "what is", "how does X work" | Concept or term; audience (technical vs executive) | `output/explainer_<slug>_<YYYYMMDD>.md` | No step-by-step exploit instructions; defensive/educational framing only |
| `career-next-move` | Turn goals into actionable next moves toward ~2036 horizon | "career", "next role", "skills to learn", "path to" | Current role/skills; constraints (time, geography); target direction | `output/career-next-move_<YYYYMMDD>.md` | No impersonation or false credentials; suggestions are options, not guarantees |

## Adding a new Skill

1. Add a row to this inventory table.
2. Add a row to [skill-registry.md](skill-registry.md).
3. Create `workflows/<id>.md` using the same skeleton as existing workflows (Goal → Prerequisites → Steps → Output format → Stop conditions).
4. Add or update a row in [routing-rules.md](../workflows/routing-rules.md) if the new Skill overlaps an existing one.
