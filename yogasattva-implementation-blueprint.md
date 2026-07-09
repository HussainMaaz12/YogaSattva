# YogaSattva Homepage — Frontend Implementation Blueprint

**Purpose of this document:** a build-ready spec. Every section, component, interaction, animation timing, and responsive behavior needed to implement the homepage without further design clarification. Where a value isn't yet finalized (exact hex codes, font license, imagery), it's marked `[CONFIRM]` rather than guessed.

---

## 0. Global System (applies across all sections)

### 0.1 Typography
- Display/headline typeface: **Canela** (or licensed equivalent) — used for H1/H2 hero and section headlines only.
- Body/UI typeface: **Manrope** — used for body copy, nav, buttons, form fields, microcopy.
- Type scale (desktop → mobile):
  - H1: 64px / 40px, line-height 1.1
  - H2: 40px / 28px, line-height 1.2
  - H3: 28px / 22px, line-height 1.3
  - H4: 20px / 18px, line-height 1.4
  - Body: 17px / 16px, line-height 1.6
  - Microcopy/labels: 13px / 12px, letter-spacing 0.04em, uppercase where used as eyebrow text

### 0.2 Color tokens `[CONFIRM exact hex]`
- `--color-bg-primary`: warm off-white
- `--color-bg-dark`: near-black, used for hero/footer overlays
- `--color-text-primary`: near-black on light, off-white on dark
- `--color-accent-gold`: "Soft Gold" — used exclusively for: personalization highlight borders, primary CTA glow, active/selected states. Never used decoratively — its scarcity is what makes it read as premium.
- `--color-border-hairline`: 1px, low-opacity, used for card dividers

### 0.3 Spacing & Grid
- 8px base unit. Section vertical padding: 160px desktop / 96px tablet / 64px mobile.
- Max content width: 1440px, with 80px desktop side gutters / 40px tablet / 20px mobile.
- Section-to-section rhythm must stay consistent — no section gets less than 96px top/bottom padding on any breakpoint, to preserve the "considered whitespace" brand quality.

### 0.4 Breakpoints
- Mobile: 0–767px
- Tablet: 768–1279px
- Desktop: 1280px+
- Large desktop: 1600px+ (cap content width, don't stretch imagery/layout further)

### 0.5 Motion system defaults
- Standard ease: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-in-out) for all fades/scales
- Standard duration: 400ms for micro-interactions, 600–800ms for section transitions, 2000–3000ms for cinematic entrances (hero only)
- Respect `prefers-reduced-motion`: **every** animation in this document must have a reduced-motion fallback = instant appearance, no parallax, no autoplay video/cinemagraph (fall back to static first-frame image). This is a hard requirement, not optional polish.

### 0.6 Global accessibility rules
- Heading order must be strictly sequential (H1→H2→H3→H4) with **no skipped levels** in any section. This was a confirmed bug in the previous build (Teachers, Membership) — do not reintroduce it.
- All interactive elements (cards, hover-reveal panels, modal triggers) must be keyboard-operable: `Tab` to focus, `Enter`/`Space` to activate, visible focus ring (`--color-accent-gold`, 2px offset) on every focusable element.
- Minimum tap target: 44×44px on all breakpoints, including mobile.
- Color contrast: body text minimum 4.5:1, large text (24px+/bold 18.6px+) minimum 3:1 — verify explicitly against hero and Sanctuary overlay text, since both sit on photography.
- All icon-only buttons (social links, close buttons, arrows) require `aria-label`.

### 0.7 State/personalization architecture
- On Intention Prompt selection, store `sessionState.intent` (one of 8 enum values: `beginner`, `mind_meditation`, `weight_loss`, `strength_flexibility`, `healing_recovery`, `womens_wellness`, `retreat_immersion`, `advanced_practice`).
- `sessionState.intent` persists via `sessionStorage` for the duration of the visit (not `localStorage` — don't presume returning-visitor identity without an account system).
- Every section below that reads `sessionState.intent` must degrade gracefully to a sensible default order/copy if `intent` is unset (i.e., visitor skipped the prompt or arrived via deep link).

---

## 1. Header / Navigation

**Position:** Fixed, transparent over hero, transitions to solid `--color-bg-primary` with hairline bottom border after 80px scroll (`box-shadow` fades in over 200ms, not a hard cut).

### Components
- Logo (left) — links to `/`, always visible.
- Nav links (center or right, per final layout): Journeys, Teachers, Retreats, Journal
- Primary CTA button (right): **"Book a Class"** (replaces ambiguous "Inquire" from previous build — see rationale below)

### Interaction
- Nav links: underline-on-hover, animated left-to-right (200ms), not a hard color swap.
- Mobile: hamburger icon → full-screen nav overlay, fade + slight scale-in (300ms), links stagger in top-to-bottom (60ms delay each).
- CTA button click scrolls to Membership section by default, or opens booking modal `[CONFIRM which]`.

### Responsive
- Desktop: full horizontal nav.
- Tablet: same as desktop, condensed spacing.
- Mobile: logo + hamburger only, nav links move to overlay menu.

### Rationale note for engineering
Previous build's single CTA ("Inquire") was ambiguous. Spec requires the primary header CTA to always say **"Book a Class"** — this is a content requirement, not just a copy suggestion, because it's the difference between an actionable and a soft/vague action.

---

## 2. Hero — The Intention Prompt

### Components
- Background: cinematic looped video `[CONFIRM asset]` — 4K source, compressed to <8MB for web delivery, muted, `loop`, `playsinline`, no controls.
- Eyebrow text: "The Pursuit of Stillness" (13px, uppercase, letter-spaced)
- H1: "The Art of Ma."
- Intention Prompt: single-sentence interactive text — "What would you like to focus on today?"
- Scroll indicator (bottom center, animated chevron or line)

### Interaction
- **Single CTA only** — the prompt itself is the interactive element. No competing secondary link in the hero (previous build's dual-CTA pattern is explicitly removed).
- Click/tap on prompt → opens full-screen modal (see 2.1 below).
- Prompt has a slow breathing opacity pulse: 100%→85%→100%, 4s cycle, `ease-in-out`, infinite, paused on hover/focus (don't distract once user is engaging).

### Animation
- Page load: cinematic fade-in, 2500ms, content (eyebrow → H1 → prompt) staggers in with 400ms offset between each element.
- Reduced motion fallback: static hero image (first frame of video) with instant text appearance, no pulse animation on prompt (replace with subtle static underline to still signal interactivity).

### 2.1 Intention Modal (child component)
- Full-screen overlay, `--color-bg-dark` at 92% opacity, backdrop-blur 8px on underlying hero.
- Grid of 8 journey options in visitor-facing goal language (not yoga vocabulary):
  1. "I'm just starting out" → `beginner`
  2. "I need to quiet my mind" → `mind_meditation`
  3. "I want to lose weight" → `weight_loss`
  4. "I want to build strength & flexibility" → `strength_flexibility`
  5. "I'm recovering from something" → `healing_recovery`
  6. "I'm looking for women's wellness support" → `womens_wellness`
  7. "I want an immersive escape" → `retreat_immersion`
  8. "I'm an advanced practitioner" → `advanced_practice`
- Modal opens with scale-fade (from 96%→100% opacity+scale, 300ms).
- Selecting an option: soft radial ripple animation from click point (400ms), then modal closes (fade, 300ms) and page **smooth-scrolls** to the Curated Journeys section, with that journey's card pre-highlighted.
- Modal is dismissible via `Esc`, click outside, or explicit close (×) button — top-right, 44×44px tap target, `aria-label="Close"`.
- Focus trap required inside modal while open (keyboard focus cannot escape to background page).

### Responsive
- Desktop: modal grid = 4 columns × 2 rows.
- Tablet: 2 columns × 4 rows.
- Mobile: single column, vertical scroll within modal, sticky close button.
- Video background on mobile: replace with a static compressed image `[CONFIRM]` to protect load performance and data usage — do not autoplay heavy video on mobile connections.

---

## 3. Curated Wellness Journeys

### Components
- Section header: H2 "Curated Wellness Journeys" (or final copy `[CONFIRM]`)
- Horizontal card gallery, 8 cards (one per intent, matching modal taxonomy above)
- Each card: editorial photograph, journey title, one-line description, expand affordance (chevron or "+")

### Interaction
- **Desktop:** drag-to-scroll (grab cursor), also scrollable via trackpad horizontal gesture and arrow-key navigation when a card is focused.
- **Mobile/tablet:** native swipe/touch scroll, snap-to-card (`scroll-snap-type: x mandatory`).
- Clicking/tapping a card: **expands in place** (accordion-style, not navigation) to reveal top 3 recommended classes for that journey — class name, brief detail, "View Schedule" link per class. Card expansion pushes adjacent cards aside smoothly rather than overlaying.
- Only one card expanded at a time — opening a new one collapses the previous.

### Animation
- Hover (desktop only): non-hovered cards blur 2px + dim to 70% opacity (`backdrop-filter: blur(2px)`, 300ms transition); hovered card scales to 1.02x.
- Scroll-into-view: cards fade up (16px translate-Y → 0) + fade in, staggered left-to-right, 80ms delay between cards, 500ms duration each.
- Card expansion: height auto-animates open (400ms, ease-in-out), content inside fades in 150ms after expansion starts (avoid text popping in before space exists).

### Personalization
- On load, if `sessionState.intent` is set: matching card moves to position 1 in the gallery order and receives a persistent `--color-accent-gold` glow border (subtle box-shadow pulse, slower/quieter than the hero prompt pulse — 6s cycle, low amplitude) to signal "this was chosen for you."
- If `intent` unset: default card order (editorially chosen, not personalized) — `[CONFIRM default order with content team]`.

### Responsive
- Desktop: ~3.2 cards visible per viewport (partial card visible at edge signals scrollability).
- Tablet: ~2.2 cards visible.
- Mobile: 1.1 cards visible, snap scroll, expand-in-place still applies but takes full card width.

---

## 4. Find Your Guide (Teachers)

### Components
- Section header: H2 "Guides on your journey to presence" — **note:** next heading level in this section must be H3 (fixing the H2→H4 skip bug from the previous build), used for a section subheading if one exists, with individual teacher names as H4 nested correctly under it, or restructure to avoid the skip entirely if no H3-level content exists — confirm content hierarchy before build so heading levels aren't skipped.
- Teacher cards (3–6, per roster): portrait/cinemagraph, name, role/title, specialty tag(s) `[NEW — not in previous build]`

### Interaction
- **Desktop:** hover or click-and-hold on portrait triggers cinemagraph playback (see Animation) and reveals a flyout schedule panel (upcoming week, bookable time slots).
- **Mobile:** tap-to-reveal (no hover state available) — first tap plays cinemagraph + shows schedule panel inline (not a flyout, since flyouts require hover-adjacent space that doesn't exist on small screens); second tap on a time slot proceeds to booking.
- Schedule panel: list of class times this week, each with a "Book" micro-CTA. Booking action `[CONFIRM: opens booking modal / external booking system / adds to cart]`.

### Animation
- Portrait hover/hold: cross-fades from static image to a short (3–5s) silent looping video, 300ms cross-fade transition. On mouse-leave / tap-away, cross-fades back to static image.
- Scroll: subtle parallax — portrait image moves at 0.9x scroll speed relative to its frame, for depth. Cap parallax offset to avoid image clipping at frame edges.
- Flyout panel: slides in from the right edge of the card (desktop), 300ms, ease-out.

### Personalization
- Teacher list re-sorts based on `sessionState.intent` — e.g., `womens_wellness` intent bubbles prenatal/hormonal-specialist-tagged teachers to the front. Sort logic requires each teacher record to carry a `specialtyTags[]` array mapped to the same 8 intent enums.

### Accessibility
- Cinemagraph must not autoplay on page load — triggered only by explicit hover/hold/tap, and must respect `prefers-reduced-motion` (fallback: static portrait only, no video, schedule panel still fully functional via tap/click without requiring the video trigger).
- Flyout panel must be reachable and dismissible via keyboard (`Tab` into card → `Enter` opens flyout → `Esc` closes, focus returns to card).

### Responsive
- Desktop: grid of cards, 3–4 per row.
- Tablet: 2 per row.
- Mobile: single column, full-width cards, tap-to-reveal pattern as above.

---

## 5. The Sanctuary Experience *(new section — not in previous build)*

### Components
- Two-column layout: left = scrolling text content (3–5 short paragraphs describing the physical space in sequence — entrance, changing rooms, studio floor), right = sticky-positioned image container.
- Image set: high-resolution architectural photography `[CONFIRM assets]`, one image per "stop" in the scroll narrative (minimum 3: entrance, changing rooms, studio floor).

### Interaction
- Pure scroll-driven — no clicks. As the visitor scrolls through the left-column text, the right-column image cross-fades to match the current paragraph in view (using scroll-position or `IntersectionObserver` thresholds per paragraph block).
- If the visitor stops scrolling mid-transition, the cross-fade pauses at its current state rather than auto-completing — reinforces the "self-paced tour" feeling specified in strategy.

### Animation
- Cross-fade between images: 600–800ms, triggered by scroll threshold, not a hard cut.
- No parallax or motion beyond the cross-fade itself — this section is deliberately the quietest on the page (per design rationale: "at the point of visual proof, media is the message, not the animation").

### Personalization
- Overlay copy (small caption beneath or beside the image, not on top of it — legibility) adjusts by `sessionState.intent`:
  - `healing_recovery` → "A quiet, pristine space designed for your restoration."
  - `advanced_practice` → "A focused environment built for dedicated progression."
  - Default/unset → neutral copy `[CONFIRM]`

### Responsive
- Desktop/tablet: two-column sticky layout as described.
- **Mobile:** sticky scroll-sync layout does not translate well to narrow viewports — replace with a simpler pattern: full-width image carousel (swipeable) with caption below each image, sequential rather than scroll-synced. This is an explicit, intentional pattern change for mobile, not a degraded version of desktop — document this clearly so QA doesn't flag it as a bug.

---

## 6. Stories of Transformation

### Components
- Section header: H2, e.g. "Stories of Transformation"
- Story pagination: minimal dot/timeline indicator (3+ stories minimum)
- Per-story: black-and-white/muted editorial portrait, member first name + relevant detail (e.g., "Sarah, Member since 2023"), pull-quote, "Read Story" expand trigger

### Interaction
- Pagination dots: click/tap to jump to a specific story; also auto-rotate every 8s if the visitor hasn't interacted, pausing permanently on first manual interaction (don't fight the user once they've taken control).
- Clicking "Read Story" (or the story image itself) opens a magazine-style reading overlay: full narrative text, larger pull-quote treatment, close (×) to return to homepage scroll position (not a page navigation).

### Animation
- Story transition (via pagination): outgoing image blurs (4px) + fades out (400ms), incoming image fades in sharp (400ms, slight delay so they don't cross uncannily). Text (name, quote) cascades in 200ms after image transition begins — image leads, text follows.
- Reading overlay: fade + slight scale-in (300ms), matching the Intention Modal's motion language for consistency.

### Personalization
- First story shown on section load is selected by `sessionState.intent` match (each story record carries a `relevantIntent` tag). Falls back to editorial default order if unset.

### Responsive
- Desktop: large image + text side by side.
- Tablet: stacked, image above text.
- Mobile: stacked, reading overlay becomes full-screen (not a centered modal) for readability.

---

## 7. Membership

### Components
- Section header: H2 "Membership" → H3 subheading (e.g., "Elevate your daily practice") → **H4 per tier name, correctly nested** (fixing previous H2→H4 skip).
- Three tier cards: Foundation, Sanctuary (marked "Most Popular"), Immersion.
- Per card: tier name, price, billing cadence label (explicit — see fix below), feature list, commitment/cancellation microcopy line, CTA button.

### Critical content fix (blocking, not optional)
Previous build priced Foundation and Sanctuary monthly and Immersion **annually**, presented as one visual ladder — this reads as a price *drop* on the third card and actively confuses comparison. Implementation must do one of:
- **(a)** If Immersion is genuinely a different product (short-term visitor pass, not a recurring membership): visually separate it from the Foundation/Sanctuary pair — different card treatment, section subheading ("For Visiting Practitioners"), not presented as tier 3 of 3 in the same ladder.
- **(b)** If it's meant to be a true third tier: normalize the billing period display so all three show comparable cadence (e.g., show monthly-equivalent pricing for all three, with actual billing cadence as secondary microcopy).
`[CONFIRM which model with product/business before build — this is a business-logic decision, not a visual one]`

### Interaction
- Optional monthly/annual toggle at the top of the section if both cadences apply across tiers `[CONFIRM if needed per above]` — toggling re-renders prices with a brief number cross-fade/roll animation (200ms), not a hard swap.
- CTA button per tier: dynamic label based on `sessionState.intent`:
  - `beginner` → "Start Your Gentle Onboarding"
  - `advanced_practice` → "Book Your Next Masterclass"
  - `retreat_immersion` → "Inquire About Our Next Escape"
  - Default/unset → "Select" (or final generic default `[CONFIRM]`)

### Animation
- Cards fade/scale in on scroll, staggered left-to-right, matching Journeys section pattern for consistency (500ms, 100ms stagger).
- "Most Popular" badge: static, no animation — this element should read as confident, not attention-grabbing via motion.

### Accessibility
- Heading nesting fixed as above — verify with an automated heading-outline check before ship.
- Price text must not rely on color alone to indicate the popular/recommended tier — badge must include text label, not just a colored border.

### Responsive
- Desktop: 3 cards side by side, middle (Sanctuary) card slightly elevated/scaled per "Most Popular" treatment if that visual pattern is used.
- Tablet: 3 cards, tighter gutters, or 2+1 wrap depending on card min-width `[CONFIRM]`.
- Mobile: stacked single column, Sanctuary (Most Popular) card shown first regardless of source order, to lead with the recommended option where horizontal comparison isn't available.

---

## 8. Immersive Retreats

### Components
- Section header: H2 "Immersive Retreats"
- Retreat cards: **minimum 2–3 concrete upcoming retreats** (previous build had none) — each with location, date range, spots-remaining indicator, price `[CONFIRM if price shown publicly or "Inquire for pricing"]`, and a hero image.

### Interaction
- Card click opens a detail overlay (or navigates to a dedicated retreat page `[CONFIRM]`) with fuller itinerary/description.
- Spots-remaining indicator: if scarcity data is real and live, display as plain text ("3 spots remaining") — do not use urgency-manipulation patterns (flashing, countdown timers) inconsistent with the brand's calm register.

### Animation
- Standard scroll-fade-in for cards, consistent with Journeys/Membership pattern (reuse the same easing/timing tokens site-wide — don't introduce a new motion signature here).

### Personalization
- If `sessionState.intent === 'retreat_immersion'`, this section can be promoted earlier in scroll order or given a highlighted intro line `[CONFIRM if reordering sections dynamically is in scope — if not, static position with matched copy emphasis is sufficient]`.

### Responsive
- Desktop: 3-across card grid.
- Tablet: 2-across.
- Mobile: single column, full-width cards.

---

## 9. The Journal

### Components
- Section header: H2 "The Journal"
- Article cards (4+): category tag, title, **date, read-time, author** `[NEW — confirm these exist in CMS, previous build omitted them]`, thumbnail image.

### Interaction
- Card click navigates to full article (separate page/CMS-driven route, out of scope for homepage animation detail).
- Category tags: filterable `[CONFIRM if filtering is in scope for v1, or static display only]`.

### Animation
- Standard scroll-fade-in, consistent with other card grids site-wide.

### Responsive
- Desktop: 4-across.
- Tablet: 2-across.
- Mobile: single column, full-width cards.

---

## 10. Footer — The Next Step (Final CTA)

### Components
- Split-screen binary layout: **left = "Begin Your Journey"** (primary CTA, booking/membership path), **right = "Subscribe to the Journal"** (secondary, email capture — framed as content subscription, not a generic newsletter ask).
- Email input field + submit, under the Journal option (previous build had a bare "Join" with no visible field — this must include an actual functional input, label, and validation state).
- Studio locations list: Kyoto, Copenhagen, Malibu, London (with neighborhood-level detail) — **carry over unchanged**, this tested as one of the strongest details in the previous build.
- Social links (Instagram, Pinterest) — icon-only, require `aria-label` per global accessibility rules.
- Legal/utility links row (Privacy, Terms, Contact) — small, bottom-most.

### Interaction
- Hovering either half of the split CTA dims the other to ~60% opacity (300ms transition) — reinforces the binary choice without added copy.
- Email field: inline validation (valid email format) on blur, not on every keystroke — avoid premature error states while typing.
- Submit: success state replaces the form with a brief confirmation message in place (no page navigation, no modal — keep it quiet).

### Animation
- Primary CTA ("Begin Your Journey"): slow glow pulse using `--color-accent-gold`, ~60 BPM cadence (1000ms per pulse cycle), continuous, low-amplitude (this is the only other place besides the hero prompt and journey personalization border where the gold accent pulses — keep it exclusive to these three moments so it retains meaning).
- No imagery in this section — typography and negative space only, per design rationale. Do not introduce background photography here even if space feels "empty"; the emptiness is intentional.

### Responsive
- Desktop: true split-screen, 50/50.
- Tablet: same split, tighter padding.
- Mobile: stacks vertically — "Begin Your Journey" first (primary action leads), "Subscribe to the Journal" below it, locations and social links below that.

---

## Build Sequencing Recommendation (for engineering planning, not visitor-facing)

Suggested implementation order, front-loading the highest business-value and highest-risk items:

1. Global system (tokens, grid, motion defaults, accessibility scaffolding) — everything else depends on this.
2. Header/Nav + Hero/Intention Prompt (including modal + session state architecture) — this unlocks personalization for every later section, build it early even though visually it's "just" the hero.
3. Curated Journeys (consumes personalization state — good validation point for the session architecture).
4. Membership (resolve the pricing-model decision **before** front-end work starts here — this is a blocking business decision, not a dev task).
5. Teachers, Sanctuary, Stories, Retreats, Journal — can proceed in parallel once the above patterns (card grids, scroll-fade system, cross-fade image transitions) are established as reusable components.
6. Footer — last, but keep it simple; it's the lowest-complexity section on the page by design.

### Items marked `[CONFIRM]` — full list for the client/PM to resolve before or during build:
- Video/photography asset sourcing for hero, Sanctuary, and Teacher cinemagraphs.
- Exact color hex values and licensed font files.
- Whether Immersion is a distinct product from the membership ladder (blocks Membership section build).
- Booking flow destination (modal vs. external system vs. cart) — referenced from Header CTA, Teacher schedule panels, and Membership CTAs.
- Default (non-personalized) content ordering for Journeys and Stories sections.
- Whether dynamic section reordering (e.g., promoting Retreats for retreat-intent visitors) is in scope for v1 or a v2 enhancement.
