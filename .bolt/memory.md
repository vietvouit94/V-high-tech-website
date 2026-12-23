# Project memory

## Product intent & audience

- **V Hight Tech** corporate website (operating since 2016, 7 technicians) in Vietnamese; Apple device repair (B2C) + tech equipment supply to education/business (B2B).
- Goals: build trust instantly, convert to calls/Zalo/bookings, capture B2B quote requests.
- Current state: two pages live (home, Giải pháp công nghệ giáo dục); pre-publish audit completed at user request.

## Brand personality & voice

- Corporate Technology Premium: modern, elegant, trustworthy; Vietnamese content.
- CTAs: "Đặt lịch sửa chữa", "Nhận báo giá B2B", hotline/Zalo.
- User requires honest status reporting; no fake success messages.

## Visual design & UX direction

- Apple Premium-inspired light theme: off-white backgrounds, generous whitespace, rounded corners, soft shadows, scroll reveals, count-up stats.
- Colors: deep navy (#0A1628) header/footer/headings; electric blue (#0B6CFF/#0066CC) primary; silver grays; light teal accent.
- Modern sans-serif (Inter or Plus Jakarta Sans); fully responsive, ≥48px tap targets.

## Decisions, constraints & rationale

- Stack: Vite + React + TS + Tailwind; Lucide icons; `@/` alias; global instructions in `.bolt/prompt` (no extra UI/icon libraries).
- Supabase backend: `repair_requests` and `quote_requests` tables ready with hardened RLS — anonymous insert-only, no reads, no deletes, staff role via auth; security scan returned 0 warnings.
- Sensitive info (CEO name, MST) removed from site per earlier request.
- Pre-publish audit findings (user requires fix list before publish; publish only after user confirmation):
  - **Critical:** quote form only simulates success — not wired to Supabase; data lost.
  - **Critical:** Apple repair booking form not built; "Đặt lịch sửa chữa" buttons mid/bottom of homepage point to nonexistent anchor.
  - Missing: admin panel `/admin` (login, list, filter, status updates — planned next phase).
  - Footer links on Giải pháp page point to home-only anchors; no 404 page (silently renders home).
  - SEO gaps: favicon, Open Graph image, canonical, robots.txt, sitemap, structured business data (LocalBusiness).
  - Passed: build, page rendering, mobile review via code inspection, no serious security issues.
- Domain guidance given: custom domain requires paid Bolt plan and prior publish; DNS via CNAME `www` + ALIAS/A for `@` → per Bolt instructions; up to 24h propagation.

## Open questions & assumptions

- Awaiting user approval to fix audit items 1–6 (forms → Supabase, booking form, admin panel, footer links, SEO, 404).
- Clarify "Watermelon UI" (library vs style guide to emulate); light vs dark theme confirmation still pending.
- Real content pending: photos, client logos, testimonials, prices, hotline, address, hours, Zalo.
- No e-commerce checkout assumed (B2B is quote-based); admin scope/pricing visibility pending.
- Where user bought (or will buy) domain, if they want registrar-specific DNS steps.