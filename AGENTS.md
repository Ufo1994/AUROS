# ÄUROS - Agent Rules

## RULES

### Security Baseline

- `service_role` key: only in Supabase Edge Functions and Server Actions. Never client-side.
- RLS must be enabled on every `public.*` table.
- Every Server Action must start with session check and input validation.
- Stripe webhooks must verify signature with `constructEvent()` before processing.
- Never use `dangerouslySetInnerHTML` without `DOMPurify.sanitize()`.
- `robots.txt` must allow `GPTBot`, `ClaudeBot`, `PerplexityBot`, and `Googlebot-AI`.
- Secrets belong in `.env.local` or hosting secrets, never in code.
- Middleware is not the only auth guard. Route handlers and Server Actions must verify session too.
- Supabase Edge Functions must rate-limit recursive fanout chains to max 5.
- `pnpm audit --audit-level=high` must return zero high or critical issues before deploy.

### Tenant Isolation

- All tenant data is isolated by `organization_id`.
- Use RLS policies based on `auth.uid() = user_id` or membership joins through `organization_members`.
- Plan limits for tokens, SKU count, and channels are enforced server-side.

### GEO Compliance

- GEO content must stay visible to end users. No cloaking via `display:none`, `opacity:0`, or hidden sections.
- JSON-LD must stay consistent with visible product content.
- Every LLM call must be traced in Langfuse with `traceId`, model, cost, and prompt version.
- Prompts belong in Langfuse, not hardcoded in the app.
- Content pipeline may retry quality gates only once, then return warning instead of crashing.

## SECURITY GATE TASK

TASK: `security-pre-deploy-check`
SCOPE: entire codebase
MODEL: `claude-opus-4-6`

CHECKLIST:

- [ ] `grep -r "service_role|anon.*key|secret|password" src/ app/ --include="*.ts"` shows no client-side secret exposure
- [ ] `grep -rn "dangerouslySetInnerHTML" src/ app/` shows every usage wrapped with `DOMPurify.sanitize()`
- [ ] `SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname='public'` returns `rowsecurity=true` for every table
- [ ] Every Server Action starts with session check before any database operation
- [ ] `next.config.ts` includes CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and HSTS
- [ ] `.gitignore` contains `.env*.local`, `*.key`, and `*.pem`
- [ ] `pnpm audit --audit-level=high` returns zero findings

Block deploy on any failing item. Fix and rerun the full gate.
