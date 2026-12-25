# Project memory

## Product intent & audience

- Marketing/demo website for **SBC Solar**, a solar energy solutions business in Kotlanala, Solan, Himachal Pradesh 173212, India.
- Audience: the business owner (presentation demo) plus prospective residential and commercial solar customers in Solan, HP.
- Goal: content-rich, 17-section, single-site demo (not a landing page) that feels like an established renewable energy company; deployable to Vercel.

## Brand personality & voice

- Professional, trustworthy, premium renewable-energy tone; aspirational ("Powering a Brighter Tomorrow").
- Hindi/Hinglish acceptable in assistant communication, but site copy is English.

## Visual design & UX direction

- Color direction: deep green + solar yellow, strong contrast; green overlays on cinematic full-width CTAs with yellow buttons.
- Premium typography, large cinematic hero imagery, asymmetric/varied layouts (avoid repeating three-card grids), large section headings, modern iconography, generous spacing.
- Interactions: sticky nav, mobile hamburger menu, smooth scrolling, scroll-triggered animations, image hover effects, interactive FAQ accordion, mobile floating Call/WhatsApp buttons.
- Split-layout contact section with Google Maps iframe embed (exact embed code supplied in prompt).
- Responsive across desktop/tablet/mobile: stacked layouts, no horizontal overflow, easy-tap CTAs.

## Decisions, constraints & rationale

- Framework: Vite + React.
- **Image policy (strict)**: import supplied PNG/JPG/JPEG directly from `/src/assets/` in components; no JSON image files, no Unsplash/Pexels/external/random images, no format conversion. If images missing, use CSS placeholder layouts.
- **No fabrication**: never invent customer names, testimonials, review quotations, review counts, opening hours, establishment year, awards, or certifications. Supplied rating shown only as listing info with encouragement to view actual reviews.
- WhatsApp integration via `https://wa.me/918894903174` with distinct URL-encoded messages per context (3KW/5KW packages, residential, commercial, subsidy, products).
- Primary phone: +91 88949 03174 (click-to-call); three additional numbers listed in contact section.
- All CTAs must be functional: call, WhatsApp, Maps directions, social external links (two Instagram accounts, one Facebook).
- SEO: single H1, semantic HTML, LocalBusiness schema from verified info only, Open Graph, favicon, canonical URL placeholder, meta title/description as specified.
- Tooling note: npm install hit a peer-resolution/lockfile issue (project has Bun lockfile); resolved using `npm install --legacy-peer-deps`. Verify with `npm install`, `npm run dev`, `npm run build`.
- Site build and tests pass; production-ready as of this turn.

## Open questions & assumptions

- Final domain unknown — canonical URL is a placeholder.
- Brand availability (Luminous, Servotech, Livguard, Vikram Solar, Eastman, UTL, Usha Shriram) to be confirmed with the store; FAQ wording already hedged.
- Government subsidy eligibility phrased conditionally pending current guidelines; details unverified.
- Instagram has two handles (`sbc_solar`, `sbc_solar_`) — primary account unclear; both linked.
- Review rating value and GBP link (`kgmid=/g/11zz4r832d`) come from supplied prompt data; assumed accurate as provided.