# Project memory

## Product intent & audience

- **V Hight Tech** corporate website (operating since 2016, 7 skilled technicians) in Vietnamese.
- Dual business model:
  - **B2C service:** repair/replacement of Apple device components (iPhone, MacBook, iPad, etc.).
  - **B2B supply:** providing tech equipment to schools, educational institutions, and businesses.
- Website goals: build trust instantly (10 years' experience, 7 technicians are recurring trust signals), convert visits to calls/Zalo/bookings, and capture B2B quote requests.
- Audience: Vietnamese Apple device owners (B2C) and school/business decision-makers (B2B).

## Brand personality & voice

- Corporate Technology Premium: modern, elegant, professional, trustworthy.
- Vietnamese-language content; tone conveys transparency, craftsmanship, and reliability (clear warranty, authentic parts, no cheap components).
- CTAs emphasize action: "Đặt lịch sửa chữa", "Nhận báo giá B2B", hotline/Zalo.

## Visual design & UX direction

- Apple Premium-inspired light theme (preferred over a dark variant): off-white/very light gray backgrounds, generous whitespace, subtle rounded corners, soft shadows, scroll-in reveal animations, animated count-up stats.
- Color system:
  - Deep navy (#0A1628): header, footer, headings
  - Electric blue (#0B6CFF or #0066CC): primary actions
  - Silver/neutral grays: card backgrounds, dividers
  - Light teal as secondary accent; green for success states
- Typography: modern sans-serif (Inter or Plus Jakarta Sans), max 3 weights.
- Structure: pages for home, about, Apple repair services (by device type), B2B solutions (education, business), pricing, news/blog, contact.
- Homepage sections: hero with real repair imagery + dual CTAs → stats strip (2016, 7 technicians, repairs count, satisfaction %) → two large service cards → 4-step process (receive → diagnose/quote → repair → warranty) → warranty commitments → client logos → testimonials carousel → final CTA → footer with embedded Google Map.
- Menu: top thin bar (hotline, hours, address); main nav with dropdowns for Dịch vụ and Giải pháp B2B; prominent "Đặt lịch sửa chữa" button right; mobile: collapsed menu with always-visible call button.
- Repair service pages: by device line, with description, duration, reference price, booking button; repair booking form (name, phone, device, issue, time slot). B2B quote form includes quantity and organization name.
- Fully responsive; accessible readability prioritized.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind CSS (preinstalled); Lucide React icons; `@/` path alias per `.bolt/prompt` (global instructions live there).
- No extra UI theme/icon libraries unless requested; user mentioned "Watermelon UI" — flagged as not a known library; pending user clarification (link or confirm it as a style guide to emulate via Tailwind).
- Supabase for data: repair bookings, B2B quotes, pricing tables, testimonials; also used for admin authentication.
- Admin panel (later phase): manage booking statuses (new → received → completed), respond to B2B quotes, edit prices/services/B2B products, moderate testimonials before display; admin-only access.
- Phased plan approved flow: (1) foundation & layout, (2) home + static pages, (3) services & B2B pages, (4) forms + Supabase data, (5) admin panel. User must approve plan before any code changes.
- Trust signals (since 2016, 7 technicians) to be surfaced across the site.

## Open questions & assumptions

- Clarify "Watermelon UI" — is it a library the user has a link for, or a style guide to replicate with Tailwind?
- Light vs dark theme: light recommended, awaiting user confirmation.
- No real business content yet: photos, client logos, testimonials, exact service prices, hotline, address, hours, Zalo — to be provided or placeholder-driven.
- Assumed no e-commerce checkout needed (B2B is quote-based); confirm.
- Admin scope and whether pricing is public or "final price after inspection" note suffices — pending user feedback.