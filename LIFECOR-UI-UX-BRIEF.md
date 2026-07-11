# Lifecor Consumer Portal — UI/UX Design Brief

**Version:** Phase 1 (Consumer Portal)  
**Audience:** UI/UX Designer  
**Scope:** Visual design, interaction design, and responsive layouts only — no engineering specs  
**Live prototype reference:** Functional demo exists with placeholder styling; treat this brief as the source of truth for a polished design pass.

---

## 1. Product overview

### What is Lifecor?
Lifecor is a **direct-to-consumer life insurance carrier portal**. Policyholders manage their entire relationship with the carrier in one place: view coverage, pay premiums, manage beneficiaries, apply for additional coverage, and get 24/7 support from an AI assistant named **Jessica**.

### Brand promise
> **Simple protection. Fast decisioning. Someone who picks up 24/7.**

### Target user
- **Primary persona:** Existing policyholder (e.g. John Doe, 35, Texas)
- **Mindset:** Wants clarity, not jargon. Values speed, transparency, and trust when dealing with money and family protection.
- **Emotional goals:** Feel secure, informed, and in control — never confused or trapped in paperwork.

### Design north star
The experience should feel like a **modern fintech app** (clear, fast, confident) wrapped in **insurance trust** (stable, professional, human when it matters). Avoid cold corporate insurance clichés and avoid overly playful startup aesthetics.

---

## 2. Design principles

| Principle | What it means in practice |
|-----------|---------------------------|
| **Clarity over density** | Lead with the one number or action that matters (coverage amount, next payment, decision outcome). |
| **Locked-rate confidence** | Repeatedly reinforce that premiums **lock at issue** and never increase — this is a core differentiator. |
| **Progressive disclosure** | Multi-step flows (quote, health questions, cancellation) reveal one decision at a time. |
| **Human backup** | Jessica is always one tap away — design should never feel like a dead end. |
| **Trust by default** | Security cues (encrypted, compliant), clear policy numbers, confirmation IDs, and plain-language summaries. |
| **Mobile-first, desktop-comfortable** | Most tasks should work on phone; dashboard and application flow benefit from desktop width. |

---

## 3. Brand & visual identity

### Existing brand assets (provided)
| Asset | Usage |
|-------|--------|
| `lifecor-icon.png` | App icon, favicon, sidebar, mobile header |
| `lifecor-logo-on-green.png` | Marketing lockup; icon + LIFECOR wordmark on dark green |

**Designer task:** Refine logo usage guidelines (clear space, min sizes, light/dark backgrounds). Icon may need transparent background treatment for web.

### Color palette (current — open to refinement)

| Token | Hex | Role |
|-------|-----|------|
| Navy | `#10203D` | Sidebar, secondary buttons, structural emphasis |
| Navy Light | `#1A3354` | Sidebar hover / nested surfaces |
| Navy Muted | `#243B5C` | Active nav item background |
| Green (brand dark) | `#002B1B` | Logo background / brand moments |
| Orange (primary CTA) | `#F73F07` | Primary actions, active accents, premium highlights |
| Orange Hover | `#E03806` | Button hover |
| Cream / Surface | `#F2EEE4` | Page background, soft panels |
| Success | `#1A7A4C` | Approved, passed checks, confirmations |
| Warning | `#D97706` | Referred, review states |
| Body text | `#1A1A1A` / `#374151` | Primary and secondary copy |

### Typography (current — open to refinement)

| Role | Font | Usage |
|------|------|--------|
| **Display / headlines / metrics** | Source Serif 4 | Page titles, dollar amounts, policy hero numbers |
| **UI / body** | Inter | Navigation, forms, labels, body copy |

**Hierarchy reference:**
- Page title: ~30px mobile → 36px desktop, semibold serif
- Metric values (large): 32–36px serif bold; accent color for premiums
- Section labels: 12px uppercase, tracked, gray
- Form labels: 14px medium
- Body / lead: 15px, relaxed line height

### Iconography
- Line icons (Lucide-style): 16–20px in nav, 20–24px in cards
- Active nav: orange icon + orange left bar indicator
- Product/feature icons sit in soft orange-tinted rounded squares (`orange-50` background)

### Motion & feedback
- Subtle fade-in on page enter (~400ms)
- Slide-in for mobile nav drawer
- Loading: spinner on primary buttons; skeleton shimmer for future async states
- Toast notifications: success (green), error (red), info (neutral) — top or bottom corner, auto-dismiss

---

## 4. Layout system

### App shell (authenticated)
```
┌─────────────────────────────────────────────────────┐
│ [Sidebar 260px]  │  Main content (max ~1152px)     │
│  Logo            │  Page header                     │
│  Nav (10 items)  │  Content cards / forms           │
│  Promo strip     │                                  │
│  User profile    │                    [Jessica FAB] │
└─────────────────────────────────────────────────────┘
```

- **Sidebar:** Fixed 260px, navy background, white text, orange active indicator
- **Main area:** Cream background, white cards, 24–32px padding
- **Content max-width:** ~1152px centered
- **Jessica FAB:** Fixed bottom-right, orange pill, hidden on Jessica page itself

### Mobile (< 768px)
- Sidebar becomes **overlay drawer** with dimmed backdrop
- Top header: hamburger | centered logo | spacer
- FAB label collapses to icon-only on very small screens
- Cards stack single-column; multi-column grids become 1–2 columns

### Login (unauthenticated)
- **Desktop:** 50/50 split — navy brand panel (left) + sign-in form (right)
- **Mobile:** Form only, logo in header area

---

## 5. Component library (design)

Designer should deliver specs for these reusable patterns:

### Buttons
| Variant | Appearance | Use |
|---------|------------|-----|
| Primary | Orange fill, white text | Main CTAs (Sign in, Continue, Pay) |
| Secondary | Navy fill | Secondary emphasis (Continue to Payment) |
| Outline | White + gray border | Tertiary actions |
| Ghost | Text only | Inline / low emphasis |
| Danger | Red fill | Destructive (cancel policy, remove beneficiary) |

States: default, hover, disabled, loading (spinner replaces or accompanies label)

### Cards
- White background, rounded corners (~8–12px), light shadow
- Optional **left accent bar** (4px navy) for policy/coverage cards
- Hover state on clickable cards: subtle shadow lift
- Inner stat grids on cream-tinted backgrounds

### Badges / status pills
| Status | Meaning |
|--------|---------|
| Active | Green-toned |
| Pending | Amber/warning |
| Cancelled | Gray/red |

### Form elements
- Text inputs: rounded, gray border, orange focus ring
- Toggle (Yes/No): segmented control for tobacco use, binary health answers
- Range slider: coverage amount ($100K–$1M)
- Steppers: horizontal step indicator for multi-page flows (4 steps)
- Modals: centered overlay, confirm/cancel patterns

### Data display
- **Metric block:** uppercase label + large serif value
- **Definition lists:** label/value rows with subtle dividers
- **Activity feed:** icon + title + description + relative timestamp

---

## 6. Screen inventory

### 6.1 Login (`/login`)
**Purpose:** Secure entry to the portal.

**Content:**
- Headline: *"Sign in to your portal"*
- Subcopy: Manage coverage, beneficiaries, payments
- Fields: Email, Password
- CTA: Sign in
- Trust footer: Encrypted · SOC 2 Compliant
- Brand panel copy: *"Your entire relationship with your life insurance carrier on one screen."*

**Design notes:** Warm but secure. No clutter. Brand panel is storytelling; form side is functional.

---

### 6.2 Home dashboard (`/`)
**Purpose:** At-a-glance command center after login.

**Sections (priority order):**
1. **Welcome header** — personalized greeting
2. **Coverage hero card** (primary) — face amount ($500,000), product name, "rate locked for life", status badge, 4-stat grid (premium, policy #, term, issued date). Tappable → My Coverage
3. **Three secondary cards:**
   - Next payment (amount, date, card on file, autopay status, "Pay now")
   - Beneficiaries summary (names, %, edit link)
   - Talk to Jessica promo card
4. **Recent activity feed** — payments, policy events, beneficiary changes (tap for detail modal)

**Design notes:** Coverage amount is the hero. Everything else supports it.

---

### 6.3 Products (`/products`)
**Purpose:** Browse available life insurance products.

**Cards (3 products):**
| Product | Status |
|---------|--------|
| Simplified Issue Life | Available — primary product |
| Final Expense | Coming soon |
| Mortgage Protection | Coming soon |

Each card: icon, name, description, coverage range, term, issue type, CTA or disabled state.

---

### 6.4 Quote (`/quote`)
**Purpose:** Quick premium estimate before applying.

**Layout:** 2/3 quote breakdown + 1/3 sticky summary sidebar

**Quote details:** Product, coverage, term, monthly premium (locked), applicant profile summary  
**CTA:** Start application → Add Coverage flow

---

### 6.5 Add Coverage — application flow (`/add-coverage`)
**Purpose:** End-to-end purchase flow. **Most complex screen — highest design priority.**

#### Step 1: Quote inputs
- About you: age, state
- Product selection (pre-selected Simplified Issue Life)
- Tobacco use toggle
- Coverage options: slider + preferred monthly payment (linked)
- Term length: 10 / 15 / 20 / 30 years
- Live premium estimate sidebar

#### Step 2: Personal info
- Pre-filled from profile: name, email, phone, DOB, address, gender, SSN (masked)
- Beneficiary option: use same beneficiaries or customize

#### Step 3: Health questionnaire
- One question at a time (8 yes/no questions)
- Progress indicator (question X of 8)
- Yes/No large tap targets
- Sensitive topics — tone should be calm and non-judgmental

#### Step 4: Review
- Summary of all inputs before submission
- CTA: Submit application

#### Post-submit screens (same route, different states)

**A. Underwriting progress ("Cor Intelligence")**
- Full-screen focused experience
- Progress bar 0–100%
- 5 animated steps: Identity → Risk Analysis → Medical Review → Pricing → Policy Generation
- Each step: icon (pending/active/complete), label, detail text
- Message: "Most applications receive a decision in under 60 seconds"

**B. Underwriting decision**
- Grid of automated check results (passed / review / flagged)
- Decision card with outcome-specific styling:
  - **Approved** — green headline, continue to payment
  - **Modified** — approved with adjusted premium/benefits
  - **Referred** — amber, manual review, link to Jessica
  - **Declined** — red, alternative product suggestion
- Side panel: coverage, premium (with strikethrough if modified), issue type, benefits

**C. Payment setup**
- Payment method on file (card visual)
- Billing agreement bullet list
- Order summary sidebar with "Due today" amount
- CTA: Confirm & activate coverage

**D. Success — "You're covered!"**
- Celebration moment (checkmark, centered)
- Policy summary card (coverage, premium, policy #, effective date, next payment)
- Actions: View policy, Download policy
- "What happens next" checklist
- CTA: Go to dashboard

---

### 6.6 Applications (`/applications`)
**Purpose:** Track submitted applications and policies.

- List of application cards (primary + additional coverage)
- Each: product, application ID, status badge, coverage, premium, submitted date
- Header CTA: New application

---

### 6.7 My Coverage (`/coverage`)
**Purpose:** Deep dive into active policy.

**Sections:**
- Policy header: number, product, status
- Stats grid: face amount, premium (locked), term, issued, term end
- What's covered / exclusions (expandable accordions)
- Documents: policy contract, coverage summary (download buttons)
- Additional policies list (if any)
- Cancel policy flow (multi-step modal: reason selection → confirmation → retention messaging)

---

### 6.8 Beneficiaries (`/beneficiaries`)
**Purpose:** Manage who receives the death benefit.

- Allocation total must equal 100% (visual indicator)
- Beneficiary cards: name, relationship, type (primary/contingent), allocation %, DOB
- Add / Edit modal: form fields + validation
- Remove with confirmation
- Help link to Jessica for guidance

---

### 6.9 Payments (`/payments`)
**Purpose:** Billing management.

**Sections:**
- Policy billing context bar
- Next payment card (amount, due date, card, autopay toggle)
- Payment method card (update card modal)
- Pay early action
- Payment history table (date, amount, method, status, receipt download)
- Trust/security footer copy

---

### 6.10 Jessica — 24/7 assistant (`/jessica`)
**Purpose:** Conversational support that can take actions.

**Modes:** Chat | Call (toggle)

**Chat UI:**
- Message bubbles: user (right) vs Jessica (left)
- Quick action chips: Update beneficiary, Payment failed?, What does my policy cover?, Thinking about cancelling
- Typing indicator
- Input + send
- When Jessica takes an action, show inline confirmation badge on her message

**Call UI:**
- Simplified voice-call placeholder (start/end call, status)

**Personality:** Warm, competent, concise. Not robotic. Represents the brand promise of "someone who picks up."

**Design deliverable:** Jessica avatar/visual identity, chat bubble styling, quick-action chip design.

---

### 6.11 Support (`/support`)
**Purpose:** Self-service help hub.

- Account snapshot (policyholder, policy #, payment method, autopay)
- FAQ accordion (5 questions)
- Contact options: Jessica chat, phone, email
- Quick links to Coverage, Payments, Jessica
- Hours / response time expectations

---

### 6.12 Profile / Settings (`/profile`)
**Purpose:** Account management.

**Sections:**
- Profile header with avatar initials
- Personal information (view/edit toggle): name, email, phone, address
- Notification preferences: email, SMS toggles
- Security: 2FA toggle, change password link
- Log out

---

## 7. Key user flows (for journey maps / wireflow)

### Flow A: New policyholder daily check-in
Login → Dashboard → glance at coverage + next payment → done

### Flow B: Add additional coverage
Dashboard or Products → Quote → Add Coverage (4 steps) → Underwriting → Decision → Payment → Success → Dashboard

### Flow C: Update beneficiary
Dashboard or Beneficiaries → Edit → Save  
*Alternative:* Jessica quick action → confirmed in chat

### Flow D: Payment issue
Dashboard → Pay now OR Payments → history/receipt  
*Alternative:* Jessica → "Why did my payment fail?"

### Flow E: Cancel policy (retention)
My Coverage → Cancel → select reason → confirm → cancelled state  
*Design opportunity:* retention messaging before final confirm

### Flow F: Get help
Any page → Jessica FAB OR Support → FAQ or chat

---

## 8. Content & tone of voice

### Voice
- **Plain language** — say "coverage amount" not "face amount" in consumer-facing copy (internal labels can stay technical)
- **Confident** — "Your rate is locked for life"
- **Reassuring** — especially health questions and decline/refer outcomes
- **Action-oriented** — buttons use verbs: "Start application", "Confirm & activate", "Pay now"

### Numbers & formatting
- Currency: `$500,000`, `$25.22/mo`
- Dates: readable format (e.g. August 1, 2026)
- Policy IDs: `POL-1001`
- Card masking: `Visa ••4242`

### Sensitive moments (need extra design care)
- Health questionnaire (yes/no to serious conditions)
- Underwriting declined
- Policy cancellation
- Payment failure

---

## 9. Responsive breakpoints

| Breakpoint | Behavior |
|------------|----------|
| Mobile | < 768px — drawer nav, stacked cards, full-width CTAs |
| Tablet | 768–1024px — 2-column grids where applicable |
| Desktop | > 1024px — sidebar visible, 3-column grids, side summary panels |

**Designer deliverable:** Mobile, tablet, and desktop comps for at minimum: Login, Dashboard, Add Coverage (step 1 + decision + success), Jessica chat, My Coverage.

---

## 10. Accessibility & inclusivity

- WCAG 2.1 AA contrast targets (especially orange on cream/white)
- Focus states visible on all interactive elements (orange ring exists today)
- Touch targets ≥ 44px on mobile (especially health Yes/No, toggles)
- Don't rely on color alone for status (use icon + text: Passed, Review, Flagged)
- Form errors: text + color, not color only
- Support screen reader labels for icon-only buttons (menu, FAB)

---

## 11. Deliverables requested from designer

### Required
1. **Design system** — colors, type scale, spacing, shadows, radii, component specs
2. **Logo usage guide** — clear space, backgrounds, favicon
3. **High-fidelity screens** — all 12 pages listed above (key states for Add Coverage)
4. **Component library in Figma** — buttons, cards, badges, forms, modals, stepper, chat bubbles
5. **Mobile + desktop** layouts for core flows
6. **Jessica identity** — avatar, chat UI, FAB, call mode

### Nice to have
7. Empty states (no policies, no payment history, no beneficiaries)
8. Error states (form validation, payment failed, session expired)
9. Loading / skeleton states for underwriting and payments
10. Light animation spec (page transitions, progress step completion)
11. Marketing illustration style for login brand panel

---

## 12. Out of scope (Phase 1)

- Agent/advisor portal
- Final Expense and Mortgage Protection product flows (shown as "Coming soon" only)
- Real payment processor UI (Stripe Elements, etc.) — use simplified card-on-file display
- Email/SMS notification templates
- Native mobile apps

---

## 13. Reference demo data

Use this persona consistently across comps:

| Field | Value |
|-------|-------|
| Name | John Doe |
| Age | 35 |
| Location | Austin, Texas |
| Policy | POL-1001 — $500,000 Simplified Issue Life |
| Premium | $25.22/mo (locked) |
| Term | 20 years |
| Beneficiary | Jane Doe (Wife), 100% |
| Payment | Visa ••4242, Autopay on, next due Aug 1, 2026 |

---

## 14. Questions for designer kickoff

1. Should Source Serif 4 + Inter stay, or propose an alternate pairing?
2. How should "Cor Intelligence" (underwriting engine) be visually distinct from "Jessica" (support)?
3. Illustration vs photography for login/marketing moments?
4. Dark mode — in scope or future phase?
5. Preferred handoff format (Figma dev mode, spacing tokens, export assets)?

---

*Document prepared from Lifecor Phase 1 consumer portal prototype. For design collaboration only.*
