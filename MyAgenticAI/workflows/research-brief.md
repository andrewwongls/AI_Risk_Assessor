# Workflow: research-brief

## Goal

Answer a research-style question with a **concise brief** and **cited sources**. If evidence is thin, say so clearly.

## Prerequisites / inputs

- Topic or question (required).
- Depth: `quick` (overview) or `deep` (more angles and caveats).
- Optional: domains to prefer (e.g. standards bodies, academic, vendor docs).

## Steps

1. Restate the question in one sentence.
2. If depth or sources are ambiguous, ask once; otherwise assume `quick` and general reputable sources.
3. Gather or reason from available information; **cite sources** for factual claims when possible (URLs or document titles).
4. Structure the brief: **Summary** → **Key points** (bullets) → **Open questions / risks** → **Sources**.
5. Save the file to `output/` using the naming convention below.

## Output format

- Path: `output/research-brief_<topic-slug>_<YYYYMMDD>.md`
- Use bullet points over long paragraphs where possible.
- End with a **Sources** section (or state "No external sources used; reasoning only" if applicable).

## Stop conditions

- **Stop and ask** if the topic is ambiguous across multiple unrelated domains.
- **Stop and escalate** (do not proceed with harmful instructions) if the user asks for illegal or purely offensive material framed as "research."
- **Do not** invent citations; mark unknowns explicitly.
