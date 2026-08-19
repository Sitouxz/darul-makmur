# Ask an Ustaz — Moderated Public Q&A

Status: **spec only, not built.** Written 20 Aug 2026 for stakeholder approval before implementation.

## Goal

Turn `/ustaz` from a static prototype into a working, moderated public Q&A: a member submits a
question, an ustaz answers it, an admin approves it, and only then does it appear publicly on the
Answered Questions tab.

## What exists today

`src/pages/Ustaz.jsx` is frontend-only.

- **Ask a Question** — a controlled form whose submit handler only calls `setSubmitted(true)`.
  Nothing is persisted or transmitted. The confirmation promises an email reply in 3–5 working days
  that no system currently sends.
- **Answered Questions** — renders the hardcoded `ANSWERED_QA` array in `src/data.js`. Publishing a
  new answer today requires a code change and a deploy.
- **Find an Ustaz** — renders the hardcoded `ASATIZAH` array. "Request Appointment" is inert.

There is no database, no authentication, no admin surface, and no moderation queue anywhere in the
repository.

## Chosen model

**Moderated public Q&A.** Questions are submitted privately, answered by a qualified ustaz, and
published publicly only after an explicit approval step.

Explicitly **out of scope**: peer replies, member accounts, threads, voting, or any other forum
affordance. Allowing unqualified members to answer religious questions under the mosque's name is a
reputational risk that a moderation queue does not adequately contain. Every published answer must
be attributable to a named ustaz.

## Lifecycle

```
submitted ──▶ triaged ──▶ answered ──▶ published
    │            │            │
    └────────────┴────────────┴──▶ rejected  (never public)
```

| Status | Meaning | Publicly visible |
| --- | --- | --- |
| `submitted` | Received, not yet looked at | No |
| `triaged` | Accepted and assigned to an ustaz | No |
| `answered` | Ustaz has written an answer, awaiting approval | No |
| `published` | Approved by an admin | **Yes** |
| `rejected` | Out of scope, duplicate, abusive, or needs a private conversation | No |

Rules:

- A row becomes publicly readable **only** at `published`. There is no public draft-preview state.
- Rejection always records a `moderation_note`, and the asker is emailed a courteous reason.
- Publishing is a separate action from answering and may be performed by a different person. An
  ustaz writes; an admin publishes.
- Publishing strips the asker's identity. The public record shows the question, category, answer,
  answering ustaz, and publish date — never the asker's name or email.
- Publishing may edit the question text for clarity, spelling, and anonymisation. The original
  submission is retained unedited in `question_raw` for audit.

## Data model (Supabase / Postgres)

```sql
create type ustaz_question_status as enum
  ('submitted', 'triaged', 'answered', 'published', 'rejected');

create table public.ustaz_questions (
  id                uuid primary key default gen_random_uuid(),
  status            ustaz_question_status not null default 'submitted',

  -- private: asker identity, never exposed publicly
  asker_name        text not null,
  asker_email       text not null,
  keep_private      boolean not null default false,

  -- question
  topic             text not null,   -- fiqh | aqidah | family | zakat | ibadah | youth | other
  question_raw      text not null,   -- exactly as submitted, never edited
  question_public   text,            -- cleaned and anonymised text shown when published

  -- answer
  answer            text,
  answered_by       uuid references public.asatizah (id),
  answered_at       timestamptz,

  -- moderation
  published_at      timestamptz,
  published_by      uuid references auth.users (id),
  moderation_note   text,

  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index ustaz_questions_status_idx on public.ustaz_questions (status, published_at desc);

-- a published row must actually carry a complete public-safe payload
alter table public.ustaz_questions add constraint ustaz_questions_published_complete
  check (
    status <> 'published'
    or (question_public is not null and answer is not null
        and answered_by is not null and published_at is not null
        and keep_private = false)
  );
```

`asatizah` should be promoted from the hardcoded `ASATIZAH` array in `src/data.js` to its own table
at the same time, so `answered_by` is a real foreign key.

## Row-level security

RLS is mandatory. The public role must never read an unpublished row — it holds the asker's name,
email, and an unreviewed question.

```sql
alter table public.ustaz_questions enable row level security;

-- anonymous visitors read published rows only
create policy "published questions are public"
  on public.ustaz_questions for select
  to anon, authenticated
  using (status = 'published');

-- staff carrying the moderator claim see and edit everything
create policy "moderators read all"
  on public.ustaz_questions for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('moderator', 'admin'));

create policy "moderators update all"
  on public.ustaz_questions for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('moderator', 'admin'));
```

Two deliberate omissions:

- **No anon insert policy on the base table.** A visitor who can insert can choose their own column
  values, including `status`. Submissions go through a `security definer` RPC that accepts only
  `asker_name`, `asker_email`, `topic`, `question_raw`, and `keep_private`, and hardcodes
  `status = 'submitted'`. Rate-limit it, and add a captcha alternative if abuse appears.
- **The public tab does not read the base table.** The select policy above still exposes
  `asker_name` and `asker_email` on published rows. Serve the public tab from a projecting view:

```sql
create view public.ustaz_answers_public
with (security_invoker = on) as
  select id, question_public as question, answer, topic as category,
         published_at, answered_by
  from public.ustaz_questions
  where status = 'published';
```

## Admin surface

A new authenticated route, `/admin/ustaz`, behind Supabase Auth. Not linked from the public
navigation or the footer.

**Queue view** — filterable by status, defaulting to `submitted`:

- Question text, topic, submitted date, and the asker's first name only.
- Row actions: **Assign to ustaz** → `triaged`; **Reject** (requires a note) → `rejected`.

**Answer view**:

- Full question, asker details, answer field, answering-ustaz selector.
- **Save answer** → `answered`. Saving does not publish.

**Approval view** (admin role only):

- Original question and cleaned `question_public` side by side, plus the answer.
- **Publish** → `published`, stamping `published_at` and `published_by`.
- **Send back** → `triaged`, with a note to the ustaz.

Roles: `moderator` may triage, reject, and answer. `admin` may additionally publish and unpublish.
Assign both through Supabase `app_metadata`, never a client-writable profile column.

## Frontend changes

| File | Change |
| --- | --- |
| `src/pages/Ustaz.jsx` | `AskForm` calls the submit RPC and handles pending / success / failure instead of an unconditional success. `QAAccordion` reads `ustaz_answers_public` instead of importing `ANSWERED_QA`. |
| `src/data.js` | Drop `ANSWERED_QA` once the tab reads live data; keep it as migration seed data. |
| `src/pages/admin/UstazQueue.jsx` | New. Queue, answer, and approval views. |
| `src/App.jsx` | Register `/admin/ustaz` behind an auth guard. |
| `src/lib/supabase.js` | New. Browser client using `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` only. |

The `service_role` key is server-only and must never enter this Vite bundle — every `VITE_`-prefixed
variable is shipped to the browser. Update `.env.example` with keys and placeholder values when these
land.

## Public-facing copy

Submissions now become public, so the form must say so plainly:

> Answers of general benefit may be published here for others to learn from. Your name and email are
> never shown. If you would rather your question stayed entirely between us, tick the box below.

The checkbox maps to `keep_private`, which the table constraint above makes unpublishable.

## Notifications

- Asker: acknowledgement on submit; the answer on publish; a courteous note on rejection.
- Ustaz: a digest of newly assigned questions.
- Admin: a nudge when a question has sat in `answered` for more than three days.

Delivered by a Supabase Edge Function on a database webhook. Nothing sends mail from the browser.

## Open questions for the mosque

1. Who holds the `admin` (publish) role — the senior imam, the corporate team, or both?
2. Is 3–5 working days still the right commitment once volume is real?
3. Should published answers carry the answering ustaz's name, or be attributed to the mosque?
4. Does MUIS have guidance on publishing religious rulings on a mosque website that this must follow?
5. Retention: how long are rejected and private submissions kept before deletion?

## Not in this scope

- The "Request Appointment" button on the asatizah directory (still inert).
- Search or pagination over published answers.
- Multilingual submission and answering.
