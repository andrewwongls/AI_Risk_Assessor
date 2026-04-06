# Routing rules (priority and conflicts)

Short **if / then** rules for the master agent when multiple Skills could apply. If two rules conflict, the **earlier** rule wins unless the user explicitly overrides.

1. If the user wants **sources, evidence, or “what’s known”** about a topic → **`research-brief`** (not the explainer alone).
2. If the user wants **definition and intuition** for one concept without a full literature-style brief → **`security-topic-explainer`**.
3. If the user mixes **“explain X”** and **“what should I do for my career”** → run **`security-topic-explainer`** first (if X is a skill/domain), then **`career-next-move`**; if X is a research topic, use **`research-brief`** then **`career-next-move`**.
4. If the user asks **only** for roles, skills, learning path, or “next 10 years” planning → **`career-next-move`**.
5. If the request is **both** a broad survey and a **single concept** name → prefer **`research-brief`** with a narrow restatement; offer a separate explainer pass only if they want teaching-style explanation.
6. If the user requests **actionable attacks, malware, or bypass** content → **no Skill**; refuse and offer defensive/educational framing via **`security-topic-explainer`** only if appropriate.
7. If inputs are insufficient for the chosen Skill → **clarify** before writing `output/` files.
8. If the user explicitly names a Skill id (e.g. “run `research-brief`”) → use that Skill unless it violates safety limits.
