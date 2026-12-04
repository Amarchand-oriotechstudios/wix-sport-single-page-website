# Athlete Australia — Wix Landing Page Implementation Guide

This guide recreates the landing page inside Wix (Wix Studio recommended; the classic Wix Editor works too — equivalents are noted). It contains the full copy deck, design system, section-by-section build instructions, form setup, SEO settings and the pre-launch test checklist.

**Reference build:** the finished React version in `app/` of this workspace — use it as the visual spec (open it side-by-side while building).
**Images:** all photography is in `app/public/assets/` (8 JPEG files). Upload them to the Wix Media Manager before starting.

---

## 1. Design System

Apply these first in **Site Design** (Wix Studio) or **Site Design → Colour & Text Theme** (classic editor) so every element inherits them.

### Colours

| Token | Hex | Usage |
|---|---|---|
| Ink (dark navy) | `#0D1522` | Nav, dark sections, footer, headings on light backgrounds |
| Ink Soft | `#131D2E` | Cards on dark backgrounds |
| Ink Line | `#233252` | Borders on dark sections |
| Paper | `#F4F6F2` | Light alternating section background |
| Brand Green | `#129A5A` | Primary buttons, accents, links, icon highlights |
| Brand Green Dark | `#0C7A45` | Button hover state |
| Brand Green Soft | `#E3F4EB` | Privacy note / success message background |
| Gold | `#E2A63C` | Announcement badge, sparing highlights |
| Body text on light | `#0D1522` at 70–85% opacity | Paragraphs |
| White | `#FFFFFF` | Text on dark sections |

### Typography

Both fonts are Google Fonts — upload them via **Site Design → Text Theme → Upload Fonts** (or pick the closest Wix-native equivalent).

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / headings | **Archivo** | 700–900 (ExtraBold/Black) | Headlines use tight line height (~1.05) |
| Body / UI | **Manrope** | 400–700 | Body 16px minimum, line height 1.5–1.75 |

Heading scale (desktop): H1 56–72px, H2 36–48px, H3 18–20px. Mobile: H1 ~40px, H2 ~30px.

### Components

- **Primary button:** Brand Green fill, white Manrope Bold text, hover → Green Dark, height ~48px, border radius 6–8px.
- **Secondary button:** transparent, 1.5px white border, white text; on light sections use Ink border/text.
- **Cards:** white background, 1px `#0D1522` border at 10% opacity, radius 8–10px, subtle shadow; image on top at 4:3 ratio.
- **Section spacing:** ~80px top/bottom on desktop, ~56px on mobile.
- **Max content width:** 1280px centred.

---

## 2. Page Setup

1. Create a new page: **Landing / Register Interest** (or rebuild the existing homepage — keep the URL `/` if it holds existing SEO value; otherwise use a slug like `/register`).
2. Add **anchors** to these sections so nav links and buttons can jump to them: `programs`, `why`, `coaching`, `philosophy`, `register`, `faq`.
3. Keep the existing header if it has SEO/tracking value; otherwise build the header below.

---

## 3. Header / Navigation (sticky)

**Wix:** Add a sticky header (Wix Studio: *Header* container set to sticky; classic: a strip pinned to top).

- Background: Ink `#0D1522` at 95% opacity; height 64px.
- **Logo (left):** text element — `ATHLETE` in white + ` AUSTRALIA` in Brand Green, Archivo Black ~18px. Optionally add the green slash accent (a small rotated rectangle `#129A5A`, 2×24px, skewed ~12°) beside it. Link logo to page top.
- **Menu (right, desktop):** text links in Manrope SemiBold 14px, white at 80% opacity, hover white:
  - Programs → anchor `programs`
  - Why Us → anchor `why`
  - Coaching → anchor `coaching`
  - Philosophy → anchor `philosophy`
  - FAQ → anchor `faq`
- **CTA button (right):** "Register Your Interest" — primary button → anchor `register`.
- **Mobile:** hide the text links; keep logo + CTA; use Wix's built-in mobile menu with the same five links.

---

## 4. Section 1 — Hero

**Wix:** full-width section/strip, height 100vh (min ~640px), background image `hero-tackle.jpg` scaled to fill, overlay: gradient or Ink at ~70% opacity over the whole image (heavier on the left).

| Element | Copy | Settings |
|---|---|---|
| Announcement badge | `2027 SUMMER HOLIDAY PERFORMANCE SESSIONS — EXPRESSIONS OF INTEREST OPEN` | Gold text on dark pill (Ink 60% bg, 1px Gold border), uppercase, letter-spaced, ~12px. Small gold dot to the left. |
| H1 | `Australia's Next Generation Starts Here.` | Archivo Black, white; "Starts Here." in Brand Green; max width ~640px, left-aligned |
| Sub-copy | `Elite rugby league development programs for boys and girls aged 10–17, led by former NRL player and coach Josh Hodgson and a team of experienced rugby league and athletic development coaches. We build sporting ability, confidence and character — on and off the field.` | Manrope 18px, white at 85% |
| Primary button | `Register Your Interest` → anchor `register` | Primary button style |
| Secondary button | `Explore Our Programs` → anchor `programs` | Secondary (outline) style |
| Stats row | `AGES 10–17` · `STREAMS Male & Female` · `LED BY NRL Experience` | Three small label/value pairs, white; labels 11px uppercase at 50% opacity |

Mobile: stack everything left-aligned; buttons full width; reduce H1 to ~40px.

---

## 5. Section 2 — Introduction

**Wix:** light section, Paper `#F4F6F2` background, two-column grid (text left, image right; stacks on mobile). Add anchor target `about` here if you use an About link.

| Element | Copy | Settings |
|---|---|---|
| Eyebrow | `WHO WE ARE` | Brand Green, 14px uppercase, letter-spaced |
| H2 | `A dedicated rugby league academy for Australia's young athletes.` | Archivo Black, Ink |
| Body 1 | `Athlete Australia is an athlete development organisation with an initial focus on rugby league and a long-term vision of developing athletes across multiple sports. Our programs are built for boys and girls aged 10–17 — and for the parents, clubs and schools who support them.` | Manrope 18px, Ink 75% |
| Body 2 | `We believe success in sport begins with strong character. Every session is designed to develop more than sporting ability: we coach confidence, discipline and leadership so athletes grow on and off the field.` | same |
| Bullet list | `Programs designed for boys and girls aged 10–17` · `Coaching led by former NRL player and coach Josh Hodgson` · `Development across skill, athletic performance, wellbeing and leadership` | Manrope SemiBold 16px, green dot bullets |
| Image | `girls-game.jpg` — alt: *"Young athletes competing during a rugby league match"* | 4:3, rounded corners; optional green badge card overlapping bottom-left: `10–17 / AGE GROUPS SUPPORTED` |

---

## 6. Section 3 — Programs

**Wix:** white background section, anchor `programs`. Heading block + four cards in a 4-column grid (2×2 on tablet, stacked on mobile).

- Eyebrow: `OUR PROGRAMS`
- H2: `Dedicated rugby league training programs.`
- Intro: `Every Athlete Australia program is designed to develop more than sporting ability — skill, athletic performance and character, together.`

Cards (image top 4:3, tag pill top-left, title Archivo ExtraBold 18px, body Manrope 14px, link `Register your interest →` in Brand Green pointing to anchor `register`):

| # | Tag | Title | Description | Image / alt |
|---|---|---|---|---|
| 1 | `AGES 10–17` | Rugby League Development | `Structured rugby league training programs for male and female athletes aged 10–17, focused on core skills, game understanding and match-ready confidence.` | `scrum.jpg` — *"Rugby league players bound together in a scrum"* |
| 2 | `PERFORMANCE` | Athletic Development | `Speed, strength and conditioning delivered by experienced athletic development coaches, building the physical foundations every young rugby league athlete needs.` | `sprint.jpg` — *"An athlete driving out of starting blocks on a running track"* |
| 3 | `EOIs OPEN — SUMMER 2027` (gold pill) | School Holiday Clinics | `2027 Summer Holiday Rugby League Performance Sessions are now open for expressions of interest, with limited places across male and female streams.` | `kids-clinic.jpg` — *"Junior athletes training together on a grass field"* |
| 4 | `CHARACTER` | Mentoring & Leadership | `Positive mentoring that develops leadership, accountability and resilience — the qualities that carry athletes through sport and life beyond it.` | `coach-mentor.jpg` — *"A coach encouraging a group of young athletes"* |

**Do not add dates, prices or locations** beyond the confirmed 2027 summer EOI statement.

---

## 7. Section 4 — Why Athlete Australia (Values)

**Wix:** Ink background section, anchor `why`. Heading + 8 cards in a 4×2 grid (2 columns on mobile).

- Eyebrow: `WHY ATHLETE AUSTRALIA`
- H2: `We build more than athletes.` (white)
- Intro: `Success in sport begins with strong character. These eight values are coached into every session, every drill and every interaction.` (white 70%)

Cards: Ink Soft `#131D2E` background, 1px Ink Line border, green icon on top (use Wix icons or SVG uploads), title Archivo ExtraBold white, text white 65%.

| Icon hint | Title | Text |
|---|---|---|
| Lightning | Confidence | `Backing your ability, your decisions and your potential.` |
| Target | Discipline | `Showing up prepared, focused and committed to the work.` |
| Clipboard | Accountability | `Owning your effort, your standards and your results.` |
| Flag | Leadership | `Setting the standard for your team, on and off the field.` |
| Handshake | Respect | `For teammates, coaches, officials and the game itself.` |
| Shield | Resilience | `Rising through setbacks and coming back stronger.` |
| Activity | Athletic Development | `Building speed, strength and skills the right way.` |
| Graduation cap | Positive Mentoring | `Guidance from coaches who invest in every athlete.` |

---

## 8. Section 5 — Leadership & Coaching

**Wix:** Paper background, two-column (image left, text right), anchor `coaching`.

- Image: `coach-team.jpg` — alt: *"A coach speaking with a junior sporting team"*; optional Ink badge card top-right: `NRL / PLAYING & COACHING EXPERIENCE`.
- Eyebrow: `LEADERSHIP & COACHING`
- H2: `Coached by people who have been there.`
- Body: `Athlete Australia programs are led by Josh Hodgson, a former NRL player and coach, alongside a team of experienced rugby league and athletic development coaches. That elite experience shapes every session — the standards, the detail and the care behind the coaching.`
- Checklist (green tick bullets):
  - `Programs led by Josh Hodgson — former NRL player and coach`
  - `A team of experienced rugby league and athletic development coaches`
  - `Coaching informed by elite-level playing and coaching experience`
  - `A genuine commitment to athlete wellbeing, not just performance`
- Button: `Train With Our Team` → anchor `register`.

**Content rule:** only verified credentials. Do not add team lists, specific NRL clubs, statistics or achievements unless the business owner confirms them.

---

## 9. Section 6 — Philosophy

**Wix:** full-width section, background `rugby-ball.jpg` with Ink overlay ~70%, centred text, anchor `philosophy`.

- Eyebrow: `OUR PHILOSOPHY` (Gold)
- H2 (centred, Archivo Black, white, large): `Develop the Athlete.` / `Build the Person.` — second line in Brand Green
- Body (centred, max ~640px, white 80%): `Excellence on and off the field. Our approach combines elite rugby league coaching with wellbeing, leadership and performance insight — empowering athletes to reach their full potential, fostering resilience and developing the leadership qualities essential for success in rugby league and beyond.`

---

## 10. Section 7 — Registration & Enquiries

**Wix:** white section, anchor `register`. Left column: reassurance copy; right column: form (use the **Wix Forms** app — this gives you email notifications, a submissions dashboard and spam protection natively).

### Left column

- Eyebrow: `REGISTRATION & ENQUIRIES`
- H2: `Register your interest.`
- Body: `Places in our programs — including the 2027 Summer Holiday Performance Sessions — are limited across male and female streams. Submit your expression of interest and our team will contact you with program details, schedules and next steps.`
- Checklist:
  - `For athletes under 18, a parent or guardian is the primary contact.`
  - `No payment is taken at this stage — this form registers your interest only.`
  - `You will receive a confirmation and a response from our team.`
- Privacy note (green-soft background box): `Privacy: the details you provide are used only to respond to your enquiry and manage program registrations, in line with the Australian Privacy Principles. We do not share your information with third parties, and you may request access or deletion of your details at any time.`

### Form fields (Wix Forms)

| Field | Type | Required | Notes |
|---|---|---|---|
| Athlete First Name | Short text | ✔ | |
| Athlete Last Name | Short text | ✔ | |
| Age Group | Dropdown | ✔ | Options: Under 11, Under 13, Under 15, Under 17 |
| Preferred Program | Dropdown | ✔ | Options: Rugby League Development Program / Athletic Development / 2027 Summer Holiday Performance Sessions / Mentoring & Leadership / Not sure yet — please advise |
| Parent / Guardian Name | Short text | ✔ | Helper text: "Required for all athletes — for athletes under 18, the parent or guardian is the primary contact." |
| Parent / Guardian Email | Email | ✔ | |
| Parent / Guardian Phone | Phone | ✔ | Placeholder: `e.g. 0412 345 678` |
| Additional Information | Long text | optional | Placeholder: "Current club or school, playing experience, questions…" |
| Consent | Checkbox | ✔ | Label: "I consent to Athlete Australia contacting me about this enquiry and program registrations, and I understand my details are handled in line with the Australian Privacy Principles." |

- Submit button: `Submit Expression of Interest` (primary style, full width).
- **Success message** (Wix Forms setting): `Thank you — we've received your expression of interest. Our team will be in touch using the parent or guardian contact details you provided, with program information and next steps.`
- **Notifications:** in the form's settings, set submission notifications to the business email and confirm delivery with a real test submission (Phase 7 requirement).
- Optional: enable an automatic confirmation email to the parent/guardian email via Wix Automations.

---

## 11. Section 8 — FAQ

**Wix:** Paper section, anchor `faq`, centred heading + accordion (Wix Studio accordion element or a repeater of collapsible boxes; classic editor: the FAQ app or stacked collapsible text).

- Eyebrow: `FREQUENTLY ASKED QUESTIONS`
- H2: `Everything parents and athletes ask us.`

| Question | Answer |
|---|---|
| Who can participate in Athlete Australia programs? | Our rugby league development programs are designed for boys and girls aged 10–17. Programs are offered across male and female streams, and places are limited to maintain coaching quality. |
| What age groups are supported? | We support junior athletes aged 10–17, typically grouped into Under 11, Under 13, Under 15 and Under 17 age groups. When you register your interest, tell us your athlete's age group and we'll advise the best fit. |
| What programs are available? | Programs include Rugby League Development, Athletic Development, School Holiday Clinics and Mentoring & Leadership. The 2027 Summer Holiday Rugby League Performance Sessions are currently open for expressions of interest, with limited places across male and female streams. |
| Who leads the coaching? | Programs are led by Josh Hodgson, a former NRL player and coach, together with a team of experienced rugby league and athletic development coaches. |
| How do parents register their interest? | Use the registration form on this page. For athletes under 18, a parent or guardian is the primary contact. Once submitted, our team will contact you with program details, schedules and next steps. |
| Where are sessions conducted? | Session locations are confirmed for each program intake and are shared with registered families before commencement, along with scheduling and what to bring. |

**Content rule:** don't invent answers beyond confirmed business information — flag gaps (e.g. exact venues) for the business owner.

---

## 12. Section 9 — Final CTA

**Wix:** Ink section, centred text.

- H2: `Your Athlete Development Journey Starts Here.` — "Starts Here." in Brand Green
- Sub-copy: `Limited places across male and female streams. Secure your athlete's opportunity today.`
- Button: `Register Your Interest Today` → anchor `register` (primary, larger — ~56px height).

---

## 13. Footer

**Wix:** Ink footer strip.

- Brand block: logo text mark + blurb: `An Australian athlete development organisation, beginning with rugby league — developing sporting ability, confidence and character in the next generation.`
- Explore links: About / Programs / Why Us / Coaching / Philosophy / Register / FAQ (anchor links).
- Contact block: `The fastest way to reach our team is through the registration and enquiry form.` (link to anchor `register`) + `www.athleteaustralia.com.au`.
- Bottom bar: `© 2026 Athlete Australia. All rights reserved.` + `Develop the Athlete. Build the Person.`

**Do not add** email addresses, social icons, Privacy Policy or Terms links until the business owner confirms them (see Outstanding Items).

---

## 14. SEO Settings (Page SEO panel)

- **Page title:** `Athlete Australia — Rugby League Development Academy`
- **Meta description:** `Elite rugby league development programs for boys and girls aged 10–17, led by former NRL player and coach Josh Hodgson. Register your interest today.`
- **URL:** keep the existing domain; use `/` or a clean slug (avoid changing any URL that already ranks without a redirect).
- **Headings:** exactly one H1 (hero); H2 for section titles; H3 for card titles.
- **Image alt text:** use the alt strings listed per section above.
- **Compression:** the provided JPEGs are already web-sized (1200–1920px, 150–460KB) — upload as-is.

---

## 15. Mobile Checklist (Wix mobile editor)

- Text readable without zoom; body ≥ 16px.
- Buttons ≥ 44px tall, full-width in hero and form.
- No horizontal scrolling anywhere.
- Hero overlay keeps text contrast on the photo (darken if needed).
- Form fields stack in one column; dropdowns usable with thumbs.
- Section spacing ~56px; badge cards overlapping images are hidden or repositioned on small screens.

---

## 16. Pre-Launch Test Checklist

- [ ] All nav links and CTAs jump to the right anchors
- [ ] Form validates required fields and shows the success message
- [ ] Test submission arrives at the business email
- [ ] Parent confirmation email (if enabled) sends correctly
- [ ] Mobile: menu opens, links work, no horizontal scroll
- [ ] Page title, meta description, alt texts set
- [ ] No placeholder copy remaining anywhere on the page
- [ ] Page loads quickly on mobile data

---

## 17. Outstanding Items for the Business Owner

1. **Business email address** for form notifications.
2. **Social media profiles** (links for the footer).
3. **Privacy Policy and Terms & Conditions** pages — required for collecting minors' data; the interim privacy notice in Section 7 is a stopgap, not a substitute.
4. **Confirmed program details** as they become available (dates, venues, pricing) — the page deliberately avoids inventing them.
5. **Approved photography of real sessions/Josh Hodgson** to replace Unsplash placeholders where available.
