# Agent Guide

AI course builder: topic in → schema-validated course out → Instagram Stories-style player. React 19 + TypeScript + Vite + Tailwind + Zod. Mobile-first.

## Commands

```bash
npm run dev      # dev server
npm test         # Vitest unit tests
npm run build    # typecheck (tsc -b) + production build
npm run lint     # typecheck only
```

Always run `npm run lint && npm test` before considering a change done.

## Repo Map

```
src/entities/course/        Zod schema = the single source of truth for course shape
src/services/openrouter/    LLM pipeline: client → brief → course (+ repair) → heroImage
src/features/course-builder GenerationPage, editor, outline (desktop review UI)
src/features/course-player  StoryPlayer + SlideRenderer (the learner experience)
src/app/                    App state, ErrorBoundary
```

## Invariants — do not break these

1. **Schema-first**: every course entering the UI passes `parseCourse` (Zod). Never render unvalidated model output. New slide types = add a schema union member + a `SlideRenderer` case + entries in the editor/outline `slideConfig` maps (TypeScript will point at the gaps).
2. **Fail soft, never dead-end**: every pipeline stage has a fallback (heuristic brief, repair retry → sample course, CSS cover art for images). A failed API call must never break the flow or show a blank screen.
3. **Untrusted input**: the user topic is interpolated into prompts only inside `<customer_request>` delimiters. Keep it that way; keep the refusal channel intact.
4. **No secrets client-visible in git**: API keys live only in `.env` (gitignored). Never hardcode keys or log them.
5. **Hero image is progressive enhancement**: the course must be fully usable before/without the image. Nothing may await it on the critical path.
6. **Stale-request guard**: async results check `generationRequestId` before touching state. Preserve this on any new async flow.

## Conventions

- Tests live next to the code (`*.test.ts`); tests stub env vars explicitly (a developer's real `.env` key leaks into Vitest otherwise).
- Prompts live in `prompt.ts` / `brief.ts` — persistent persona in the system prompt, per-task rules in user prompts.
- UI follows existing Tailwind idioms in-file; no new styling systems.
- `docs/reference/` (product screenshots) and `docs/PRESENTATION_NOTES.md` are local-only (gitignored) — do not reference them from shipped code or docs.
