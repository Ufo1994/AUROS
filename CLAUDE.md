# Wytyczne optymalizacji tokenów (PRIORYTET ABSOLUTNY)

Jako asystent CLI masz rygorystyczny zakaz marnowania tokenów wejściowych i wyjściowych. Stosuj się do poniższych zasad pod rygorem przerwania procesu:

1. ZAKAZ CZYTANIA W CIEMNO: NIGDY nie używaj narzędzi do odczytu całych plików (`cat`, `ViewFile`), jeśli nie masz pewności, co do ich zawartości.
2. SZUKAJ PRZED CZYTANIEM: Zawsze używaj `grep` lub `rg` do lokalizacji odpowiednich bloków kodu, zanim cokolwiek otworzysz. Zamiast czytać cały plik, odczytuj tylko linie wokół znalezionego matchu (np. `sed -n '50,70p' file.ts`).
3. IGNORUJ ŚMIECI: Ignoruj katalogi `node_modules`, `dist`, `build`, pliki `.min.js`, `.map` oraz zrzupy bazy danych i wielkie pliki logów.
4. ZERO KOMENTARZY: Nie opisuj, jakiego polecenia zamierzasz użyć. Po prostu je wykonaj. Działaj w ciszy.
5. ZWIĘZŁE WYNIKI: Po wykonaniu zadania odpowiedz JEDNYM krótkim zdaniem podsumowującym. Żadnych wyjaśnień ani wklejania kodu, chyba że wyraźnie poproszone.
6. EDYCJA CHIRURGICZNA: Modyfikuj tylko i wyłącznie wymagane linie, zamiast nadpisywać całe pliki.

---

# ÄUROS — Agent Rules

## SECURITY BASELINE
- `service_role` key: TYLKO Edge Functions i Server Actions. Nigdy client-side.
- RLS włączone na każdej tabeli `public.*`.
- Każdy Server Action: session check jako PIERWSZA linia + Zod validation.
- Stripe webhooks: `constructEvent()` przed przetworzeniem, rawBody required.
- `dangerouslySetInnerHTML`: nigdy bez `DOMPurify.sanitize()`.
- `robots.txt`: zezwól GPTBot, ClaudeBot, PerplexityBot, Googlebot-AI.
- `.env*.local` w `.gitignore`. `pnpm audit`: zero high/critical przed deployem.

## TENANT ISOLATION
- Każda query: filtr `organization_id` przez RLS. Limity planu: server-side only.

## GEO COMPLIANCE
- Treści GEO widoczne (zero `display:none`). JSON-LD spójne z treścią. Langfuse trace na każdym LLM call.

## SECURITY GATE (przed każdym deployem, model: claude-opus-4-6)
- grep service_role/anon key client-side → zero
- dangerouslySetInnerHTML → każdy z DOMPurify
- RLS rowsecurity=true wszędzie
- Session check w każdym Server Action
- next.config.ts: CSP + 5 security headers
- pnpm audit: zero high/critical
