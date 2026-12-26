# Recruiter chatbot prototype

The [portfolio roadmap](../ROADMAP.md) tracks current priorities. This note preserves an earlier prototype design. The current [Express app](../server/src/app.ts) has no chat endpoint.

## Original design

A floating `ChatWidget.tsx` would send recruiter questions to `/api/chat`. The server would answer using resume and project details in `server/src/config/context.ts`. The design called for input validation and a limit of five requests per minute per IP address.

## Recovery notes

The original notes mention a Git stash named `Chatbot Implementation`. In the original checkout, use `git stash list` and inspect the matching entry with `git stash show -p 'stash@{N}'`. Replace `N` with the entry number. This workspace has no stash to verify.

The prototype specified `gemini-1.5-flash`, `@google/generative-ai`, `express-rate-limit`, and a server-side `GEMINI_API_KEY`. Check model and package availability before resuming work.
