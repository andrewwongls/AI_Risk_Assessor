# Skill registry

The master agent uses this file to **classify** user requests and **delegate** to the correct workflow. Paths are relative to `MyAgenticAI/`.

| Id | Summary | Workflow file |
|----|---------|---------------|
| `research-brief` | Cited research brief with explicit source gaps | [workflows/research-brief.md](../workflows/research-brief.md) |
| `security-topic-explainer` | Concept explainer (AI/cyber), audience-aware | [workflows/security-topic-explainer.md](../workflows/security-topic-explainer.md) |
| `career-next-move` | Career/skills next moves aligned to long-term goals | [workflows/career-next-move.md](../workflows/career-next-move.md) |

**Orchestration (not a domain Skill):** [workflows/master-agent.md](../workflows/master-agent.md) · **Routing:** [workflows/routing-rules.md](../workflows/routing-rules.md)

**Full field definitions** (inputs, outputs, limits): [skill-inventory.md](skill-inventory.md)
