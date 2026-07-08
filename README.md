# Bounti AI Course Builder

Type a topic. Get a playable, Instagram Stories-style training course — schema-validated, illustrated, and ready in seconds.

<p align="center">
  <img src="docs/demo.gif" alt="Demo: generating and playing an AI course" width="320" />
</p>

<p align="center">
  <em>Recorded on an iPhone — one real run: topic → live generation status → course with AI cover art → story player with checklists, quizzes, and guided gating.</em>
</p>

## Quick Start

```bash
npm install
cp .env.example .env   # add your OpenRouter key
npm run dev
```

```bash
# .env
VITE_OPENROUTER_API_KEY=sk-or-...
VITE_OPENROUTER_MODEL=openai/gpt-4.1                        # optional (default)
VITE_OPENROUTER_IMAGE_MODEL=google/gemini-2.5-flash-image   # optional (default)
```

No key? Generation loads a polished sample course so the full flow stays reviewable.

```bash
npm test         # unit tests (Vitest)
npm run build    # typecheck + production build
```

## How Generation Works

```
topic ──▶ 1. BRIEF        LLM expands the raw request into a production brief
                          ("simple" input still yields sharp, complete training)
              │
              ├─────────▶ 2. COURSE   generated from the brief, Zod-validated,
              │                       one repair retry feeding schema errors back
              │
              └─────────▶ 3. COVER    one hero image per course (~$0.03),
                                      in parallel — UI never waits for it
```

Every stage fails soft: bad brief → heuristic brief, invalid JSON → repair → sample course, failed image → built-in CSS cover art. The demo cannot dead-end.

## Course Schema

Courses are a Zod discriminated union — new slide types are additive changes, not redesigns. Supported types:

| Type | Purpose |
|---|---|
| `cover` | Title card with AI-generated hero art |
| `overview` | Numbered learning points |
| `image_text` | Practice step with visual |
| `callout` | Tip / warning / remember |
| `checklist` | Must tick every item to continue |
| `single_choice_quiz` | Scored, plausible distractors |
| `image_quiz` | Visual option cards (emoji tiles) — model picks it only for visual topics |
| `true_false` | Scored statement check |
| `completion` | Summary + score |

Validation is real: `correctOptionId` must match an option, option ids must be unique, all copy is length-capped.

## Reliability & Guardrails

- **Prompt injection**: the topic is delimited as untrusted data in every prompt; input capped at 300 chars.
- **Refusal channel**: non-training or manipulative topics return a typed refusal — surfaced as a friendly error, never a fake course.
- **Transient failures**: 429/5xx/network errors retried once at the client layer.
- **Render crashes**: a top-level error boundary shows a reload card instead of a white screen.
- **Stale requests**: regenerating can't paint the previous request's image or state.

## Architecture

<p align="center">
  <img src="docs/architecture-overview.png" alt="System overview: user flow, LLM pipeline, and fail-soft fallbacks" width="720" />
</p>

The system has three layers: the **user flow** (topic input → generation status → editor → story player → completion), the **LLM pipeline** (brief enrichment → course generation with Zod validation as source of truth → hero image in parallel), and a set of **fail-soft fallbacks** so no stage can dead-end (heuristic brief, sample course, CSS cover art, error boundary, retry).

```txt
src/
  app/                  top-level state, error boundary
  components/ui/        reusable UI primitives
  entities/course/      Zod schema, types, sample course
  features/course-builder/   generation page, editor, outline
  features/course-player/    story player, slide renderer
  services/openrouter/  client (retry/timeouts), brief, course + repair, hero image
```

## Product Decisions

- Client-side API calls are a take-home shortcut — production moves them behind a backend proxy (key safety + moderation layer).
- Courses live in React state; persistence wasn't required. The full storage design is in [BACKEND_ANSWERS.md](./BACKEND_ANSWERS.md).
- Images weren't required by the task — the hero image is a progressive enhancement that can't block or break the flow.
- The learner player guides instead of blocking: a gated Continue explains what's left ("2 items left — tick them to continue").

## Backend Questions (Part 2)

<p align="center">
  <img src="docs/backend-schema.png" alt="Backend schema: course versioning and progress tracking" width="720" />
</p>

See [BACKEND_ANSWERS.md](./BACKEND_ANSWERS.md) and [docs/backend-answers.excalidraw](./docs/backend-answers.excalidraw).
