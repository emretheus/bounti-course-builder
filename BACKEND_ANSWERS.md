# Backend Answers

<p align="center">
  <img src="docs/backend-schema.png" alt="Backend schema: course versioning and progress tracking" width="820" />
</p>

Source: [`docs/backend-answers.excalidraw`](docs/backend-answers.excalidraw).

## The Design in One Line

Courses are versioned as **immutable content snapshots** behind a stable course identity, and learner progress is pinned to the **exact version** a person took. Editing never mutates published content — it creates a new version; reverting is a pointer move.

**Why this shape?** The content is AI-generated and slide types are polymorphic (quiz, checklist, callout…), so forcing it into rigid relational tables would mean a migration for every new slide type. Storing validated JSON keeps the schema flexible, while the fields you actually query (title, status, version, timestamps) are lifted into columns. The two hard requirements — *safe rollback* and *honest completion history* — both fall out naturally: rollback is cheap because old versions still exist, and history stays honest because progress points at a version that never changes underneath it.

## 2.1 Versioning Courses

**Core principle: published content is never edited in place.** I separate the stable course identity from immutable content versions — editing creates a new version, and reverting is just a pointer move.

```
courses
  id PK
  title
  created_by            FK users.id
  published_version_id  FK course_versions.id (nullable)
  latest_draft_version_id FK course_versions.id (nullable)
  created_at, updated_at

course_versions
  id PK
  course_id             FK courses.id
  version_number        int
  status                draft | published | archived
  content_json          immutable course content (slides, quizzes)
  based_on_version_id   FK course_versions.id (nullable, self-reference)
  created_by            FK users.id
  created_at, published_at (nullable)
  UNIQUE (course_id, version_number)

course_version_events
  id PK
  course_version_id     FK
  action                created | published | reverted | archived
  actor_user_id         FK users.id
  metadata_json, created_at
```

- **Revert** = point `courses.published_version_id` back to an older immutable version — no data is rewritten, and the event log records who reverted and when.
- **Content as JSON, metadata as columns**: slides are polymorphic (quiz, checklist, callout…), so the content lives in validated JSON — new slide types don't require migrations. Queryable fields (title, status, version number, timestamps) are extracted into columns.
- `based_on_version_id` gives edit lineage: you can always answer "what was this draft based on."

## 2.2 Tracking Course Progress

**Core principle: progress belongs to a `course_version_id`, not just a `course_id`.** If a learner completed version 2, that must still mean version 2 after version 3 ships — otherwise edits silently corrupt completion history and analytics.

```
course_enrollments
  id PK
  user_id               FK users.id
  course_id             FK courses.id
  course_version_id     FK course_versions.id
  status                not_started | in_progress | completed
  current_slide_id      (nullable)   -- resume point
  progress_percent
  assigned_by           FK users.id (nullable)  -- manager assignment
  started_at, last_seen_at, completed_at (nullable)
  UNIQUE (user_id, course_version_id)

slide_progress
  id PK
  enrollment_id         FK course_enrollments.id
  slide_id, slide_type
  status                viewed | answered | completed
  answer_json           (nullable)   -- quiz answers for accuracy analytics
  is_correct            (nullable)
  attempt_count
  first_seen_at, completed_at (nullable)
  UNIQUE (enrollment_id, slide_id)
```

- **Resume**: `current_slide_id` + `last_seen_at` restore the learner mid-course; `slide_progress` restores per-slide state (ticked checklists, answered quizzes).
- **`progress_percent` is derived, never authoritative** — it's a denormalized read-cache recomputed from `slide_progress` on every slide write (completed required slides ÷ `slide_count`). `slide_progress` is the source of truth, so the cache can't silently disagree with it.
- **Completion is explicit, not "reached the last slide"** — an enrollment flips to `completed` only when every *required* slide is done (checklists fully ticked, scored quizzes answered, passing threshold met). Merely viewing the final slide does not complete the course; this matters for compliance where "finished" must mean "actually passed."
- **Idempotent writes**: frontline users are on unstable mobile networks — `UNIQUE (enrollment_id, slide_id)` makes retried progress updates an upsert, never a duplicate.
- **Completion rates**: managers query `course_enrollments` by `course_version_id`, location, role, or assigned cohort; `answer_json`/`is_correct` enable per-slide quiz accuracy.
- **Mid-course edits**: a learner on version 1 finishes version 1; new learners get version 2. For compliance-critical updates, create fresh required enrollments on the new version instead of erasing old completions.

### Indexes

`course_versions(course_id, version_number)` · `course_versions(course_id, status)` · `course_enrollments(course_version_id, status)` · `course_enrollments(user_id, status)` · `slide_progress(enrollment_id, slide_id)`

### Considered alternatives

Full normalization of slides into relational tables (stronger constraints, but every new slide type is a migration) and event sourcing (excellent audit, overkill here). Versioned JSON snapshots with extracted metadata columns is the pragmatic middle: flexible for AI-generated content, cheap to roll back, safe for history.

## Likely Follow-ups

- **Won't JSON content bloat if every edit clones it?** Versions are cheap and dedupable; if size becomes real, snapshot deltas or move cold versions to object storage — the metadata columns stay in Postgres.
- **How do you validate the JSON?** The same Zod schema used on the frontend runs on write, so a malformed course version can never be persisted.
- **What about assigned/mandatory training when a new version ships?** Old completions stay valid; for compliance updates you issue *fresh required enrollments* on the new version rather than rewriting history.
- **Concurrent edits to the same draft?** Optimistic concurrency on `latest_draft_version_id` (compare-and-swap) — a stale editor creates a branch off `based_on_version_id` instead of clobbering.
- **Analytics at scale?** `answer_json` + `is_correct` per slide feeds accuracy dashboards; heavy reporting reads from a replica or a nightly rollup, never the write path.
- **Hard deletes / GDPR?** Learner rows are keyed by `user_id`, so erasure is a scoped delete; course content is separable and can be retained for others.
