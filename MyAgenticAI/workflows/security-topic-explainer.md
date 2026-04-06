# Workflow: security-topic-explainer

## Goal

Explain an **AI or cybersecurity** concept so the reader can understand tradeoffs and defensive context, tuned to the audience.

## Prerequisites / inputs

- Concept or term (required).
- Audience: `technical` (practitioners) or `executive` (decision-makers) or `student`.

## Steps

1. Name the concept and one-line definition.
2. If audience is missing, default to `technical` for code-heavy repos; otherwise ask once.
3. Cover: **what it is** → **why it matters** → **common misconceptions** → **defensive or safe practices** (where relevant).
4. Keep tone educational; avoid enabling misuse.
5. Save to `output/` using the convention below.

## Output format

- Path: `output/explainer_<slug>_<YYYYMMDD>.md`
- Bullets for lists; short paragraphs for narrative.
- Optional **Further reading** with generic resource types (not required to be live links).

## Stop conditions

- **Stop and refuse** requests for actionable attack steps, malware development, or bypassing security controls.
- **Stop and ask** if the "concept" is actually a broad domain (e.g. "all of zero trust"); propose narrowing.
- **Do not** present speculation as established fact; label uncertainty.
