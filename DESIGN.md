# Sunday Swirls — Design System

> Visual and interaction source of truth for the Sunday Swirls bakery website.

---

## 01 / Design Approach

**Project:** Sunday Swirls — an independent cinnamon-roll bakery based in Enschede, Netherlands, near the University of Twente.

**Target audience:** Students, young professionals, and food lovers in Enschede.

**Brand personality:** Warm, handmade, playful, tropical-meets-artisan, personal.

**Design philosophy:** Sunday Swirls has a distinctive bakery identity — this is NOT a generic e-commerce template. The logo's tropical motifs (hibiscus, coconut, cinnamon, teal swirls) anchor the entire visual identity. Cinnabell's pastel playfulness provides structural inspiration. Gabe's Cookies provides animation and flow principles. Toast's menu provides product grid structure.

### Reference Hierarchy

| Priority | Reference | What We Take |
|----------|-----------|--------------|
| 1 | **Gabe's Cookies** | Animation, scroll flow, storytelling, transitions |
| 2 | **Cinnabell** | Typography direction, decorative language, sticker elements, editorial layout |
| 3 | **Toast menu** | Product card grid, thin borders, category tabs, compact pricing |
| 4 | **Sunday Swirls Instagram + Homemade** | Actual brand identity, real products |

---

## 02 / Typography

### Font Stack

| Role | Family | Notes |
|------|--------|-------|
| **Display** | **Fraunces** (Variable, optical sizing) | Expressive serif with personality. Used for headings, brand moments, prices. Not generic like Playfair — the slight quirkiness matches the handmade bakery identity. |
| **Body** | **DM Sans** | Clean geometric sans-serif. Excellent readability, friendly without being childish. |
| **Accent** | **Caveat** | Handwritten cursive for small decorative messages, section accents, personal touches. |

### Type Scale

Fluid sizing via `clamp()`:

| Token | Value | Usage |
|-------|-------|-------|
| `display-2xl` | `clamp(3rem, 7vw, 6rem)` | Hero headline |
| `display-xl` | `clamp(2.25rem, 5vw, 4rem)` | Section headings |
| `display-lg` | `clamp(1.75rem, 4vw, 3rem)` | Subsection headings |
| `display-md` | `clamp(1.5rem, 3vw, 2.25rem)` | Card headings |
| `display-sm` | `clamp(1.25rem, 2.5vw, 1.75rem)` | Small headings |
| `body-lg` | `1.125rem` (18px) | Intro text |
| `body-md` | `1rem` (16px) | Body text |
| `body-sm` | `0.875rem` (14px) | Captions, metadata |
| `label` | `0.8125rem` (13px) | UI labels |

---

## 03 / Colour System

Palette anchored to the logo's existing colour DNA, harmonised with Cinnabell's softer pastels.

### Brand Palette

| Token | Hex | Role |
|-------|-----|------|
| `cream` | `#FFFBF0` | Page background, dominant warm white |
| `paper` | `#FFF3D0` | Section alternates, butter yellow |
| `teal` | `#1B7A8C` | Deep teal from logo — headers, links, active states |
| `teal-light` | `#3BA8BE` | Hover teal |
| `teal-pale` | `#D6EFF4` | Light teal backgrounds |
| `coral` | `#E8724A` | Primary CTA, warm coral accent |
| `coral-dark` | `#C45A35` | CTA hover |
| `coral-light` | `#FFD0A0` | Peach tint, secondary backgrounds |
| `cocoa` | `#3D2416` | Deep brown — primary text |
| `cocoa-soft` | `#7A4A30` | Secondary text |
| `sage` | `#A8C090` | Soft sage green — decorative |
| `sage-pale` | `#E4EDD9` | Pale sage backgrounds (combos section) |
| `lavender` | `#C8B8DC` | Soft lavender — decorative accents only |

### Semantic Palette

| Token | Hex | Role |
|-------|-----|------|
| `success` | `#5A8C5A` | Success states |
| `warning` | `#E8A030` | Warning states |
| `error` | `#CC3A2A` | Error states |

### Accessibility

All text colours meet **WCAG 2.1 AA** contrast against their intended backgrounds. `cocoa` (`#3D2416`) on `cream` (`#FFFBF0`) achieves approximately **14:1** contrast ratio.

---

## 04 / Shapes, Decorations & Visual Language

### Border Radius

| Element | Radius | Feel |
|---------|--------|------|
| Card | `20px` | Warm, organic |
| Badge | `14px` | Rounded but structured |
| Pill | `100px` | Fully rounded (tabs, tags) |
| Sticker | `24px` | Playful, irregular feel |

### Card Structure

- Thin `1px` borders at `cocoa` / 10% opacity
- White or cream fill
- Card shadow appears on hover

### Sticker Elements

- Rotated badges: `-2deg` to `2deg` rotation
- `border-2` outlines
- Fraunces text inside

### Swirl Motifs

- CSS-based wavy underlines on key headings
- Decorative SVG swirl dividers between sections

### Shadows

Subtle and warm — use `rgba` of cocoa brown, never black.

```css
/* Example */
box-shadow: 0 4px 20px rgba(61, 36, 22, 0.08);
```

### Image Treatments

- `overflow-hidden` with rounded corners
- Slight rotation on hero images
- Zoom on hover (`scale(1.03)`)

---

## 05 / Animation System

Inspired by Gabe's Cookies pacing — polished, not excessive.

### Catalogue

| Element | Animation | Details |
|---------|-----------|---------|
| Hero entrance | Fade-up with stagger | Framer Motion, `0.1s` between children |
| Section reveals | Scroll-triggered fade | NOT on every section — only key moments |
| Card hover | Lift + shadow | `-2px` to `-4px` translateY, shadow enhancement |
| Image hover | Zoom | `scale(1.03)` |
| Cart drawer | Spring slide from right | `damping: 30`, `stiffness: 300` |
| Combo builder | Slide-up from bottom | Spring easing |
| Progress bars | Spring width | Animated width changes |
| Cart badge | Pulse | On count change |

### Timing & Easing

- **Duration:** `0.3s`–`0.5s` for most transitions
- **Spring physics** for interactive elements
- **Spring feel:** `cubic-bezier(0.16, 1, 0.3, 1)`
- **Simple reveals:** `ease-out`

### Reduced Motion

**ALL** animations are disabled via `prefers-reduced-motion` media query. No exceptions.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 06 / Component Design Rules

### Navbar

- Sticky positioning
- Transparent background → `cream` on scroll
- Logo left, centred links, cart icon right
- Mobile: full-screen overlay menu
- Height: `72px` desktop, `64px` mobile

### Hero

- Full viewport, split layout: text left, images right
- Large Fraunces heading, `coral` CTA button
- Product photography with slight rotation
- Staggered entrance animation
- Mobile: stacked layout, image first

### Product Cards (Toast-Inspired)

- Thin `1px` borders
- `4:3` image aspect ratio
- Structured info area: name in Fraunces, quantity and description in DM Sans
- Price badge
- `coral` Add button
- Branded placeholder for products without photos

### Category Navigation

- Horizontal scrollable pill tabs
- **Active:** `teal` fill + white text
- **Inactive:** outlined, transparent fill

### Combo Builder

- Modal overlay
- Progress bar with roll counter
- Locked slots vs free-pick slots
- `+`/`-` counter buttons per flavour
- Price breakdown in footer
- Add button disabled until selection is valid

### Cart Drawer

- Slides in from the right with spring animation
- Three-zone layout: header / scrollable body / sticky footer
- Empty state with decorative Caveat text

### Cart Page

- Two-column layout: item list + summary sidebar
- Summary card on `paper` background with sticky positioning

### Footer

- `cocoa` dark background
- Three-column layout
- Caveat tagline
- `cream` text and links

---

## 07 / Responsive Design

### Breakpoints

| Token | Width | Tailwind |
|-------|-------|----------|
| `sm` | `640px` | `sm:` |
| `md` | `768px` | `md:` |
| `lg` | `1024px` | `lg:` |
| `xl` | `1280px` | `xl:` |

### Responsive Behaviour

| Element | Mobile | Desktop |
|---------|--------|---------|
| Product grid | 1 column | 2 col at `sm`, 3 col at `lg` |
| Hero | Stacked (image first) | Side-by-side |
| Navigation | Hamburger menu | Horizontal links |
| Cart drawer | Full-width | Fixed-width slide-in |

### Layout Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `section-wrap` | `1280px` max-width | Standard content width |
| `section-narrow` | `960px` max-width | Focused content areas |
| Section padding | `clamp(3rem, 8vw, 7rem)` | Vertical section spacing |

---

## 08 / Image Art Direction

### Photo Assignments

| File | Product | Description |
|------|---------|-------------|
| `original-rolls.jpeg` | Original Cinnamon Rolls | Cream-cheese iced in kraft box |
| `chocolate-rolls.jpeg` | Chocolate Rolls | Chocolate-topped in box |
| `caramel-mix.jpeg` | Biscoff Rolls | Mixed box, caramel + cream |
| `original-plate.jpeg` | Apple Cinnamon Rolls | Swirl visible on ceramic plate |
| `raw-swirls.jpeg` | Pecan Salted Caramel | Raw spiral on parchment |
| `original-pan.jpeg` | Strawberry Rolls | Gooey pan shot |
| `hero-main.jpeg` | Hero section (primary) | Cream-iced rolls |
| `hero-alt.jpeg` | Hero section (secondary) | Gooey pan |
| — | Monkey Bites | Branded placeholder with `sage` background |

### Treatment

- Colour-corrected as-is; no aggressive cutouts
- Professional product photography recommended as a future investment

---

## 09 / Frontend Architecture

| Concern | Choice |
|---------|--------|
| Framework | Next.js 15 App Router |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS with custom design tokens |
| Animation | Framer Motion |
| Icons | Lucide React |
| Testing | Vitest + React Testing Library |
| State | React Context for cart (localStorage persistence) |
| Structure | Feature-first (`src/features/`), shared layer (`src/shared/`) |
| Data | Centralised product catalogue in TypeScript, all prices in integer cents |

### Future-Ready

Architecture is designed to accommodate Stripe checkout, i18n, and an admin dashboard without structural rewrites.

---

## 10 / Future Development

- [ ] Customer information form (name, phone, campus building, delivery preference)
- [ ] Stripe Payment Links or Stripe Checkout integration
- [ ] Order submission and confirmation flow
- [ ] Backend order management
- [ ] Owner admin dashboard for products, prices, availability
- [ ] Dutch language support (i18n)
- [ ] Professional product photography
- [ ] Dynamic availability management
- [ ] Delivery zone configuration
