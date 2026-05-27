# Template 1 Design System

Use this file with `DESIGN.md`. `DESIGN.md` defines the BMW M-inspired visual voice; this file defines the exact implementation contract for rebuilding the same Template 1 landing page layout.

## Build Target

Template 1 is a single-page Next.js landing page for Genie Solution with a dark, automotive-editorial system: black canvas, sharp rectangular geometry, tricolor M-stripe accents, large uppercase Inter headlines, cinematic photography, and restrained technical motion.

The page must render this exact top-level sequence:

1. `ScrollBackdropWrapper`
2. `TopNav`
3. `HeroBand`
4. `ServicesGrid`
5. `SpecBand`
6. `ProcessBand`
7. `AboutBand`
8. `TechStackBand`
9. `CasesBand`
10. `TeamBand`
11. `TestimonialsBand`
12. `CTABand`
13. `ContactForm`
14. `Footer`

`ScrollBackdropWrapper` sits outside `<main>` and renders behind the page. `<main>` uses `flex-1 pt-16 relative z-1` so content clears the fixed 64px header.

## Technology Contract

- Framework: Next.js 16 app router.
- Language: TypeScript 6, strict project settings.
- Styling: Tailwind CSS v4 tokens from `src/app/globals.css`.
- Font: Inter via `next/font/google`, weights `300` and `700`.
- Icons: `lucide-react`.
- Motion: `framer-motion`.
- Smooth scroll: local `LenisProvider` using the `lenis` package, not `@lenis/react`.
- 3D: Three.js, `@react-three/fiber`, `@react-three/drei`, and `@react-three/postprocessing`.
- Images: Next.js `<Image>` with Unsplash remote images allowed in `next.config.ts`.
- Tech logos: runtime SVGs from `https://cdn.svglogos.dev/logos/{slug}.svg` with text fallback.

## Core Tokens

Use the tokens in `globals.css` exactly. Do not introduce raw hex values in components.

Colors:

- `canvas`: `#000000`
- `surface-soft`: `#0d0d0d`
- `surface-card`: `#1a1a1a`
- `surface-elevated`: `#262626`
- `carbon-gray`: `#2b2b2b`
- `hairline`: `#3c3c3c`
- `hairline-strong`: `#262626`
- `m-blue-light`: `#0066b1`
- `m-blue-dark`: `#1c69d4`
- `m-red`: `#e22718`
- `electric-blue`: `#0653b6`
- `on-dark`: `#ffffff`
- `body`: `#bbbbbb`
- `body-strong`: `#e6e6e6`
- `muted`: `#7e7e7e`
- `warning`: `#f4b400`
- `success`: `#0fa336`

Typography utilities:

- `text-display-xl`: `80px`, weight `700`, line-height `1`, tracking `-0.5px`, uppercase
- `text-display-lg`: `56px`, weight `700`, line-height `1.05`, tracking `-0.5px`, uppercase
- `text-display-md`: `40px`, weight `700`, line-height `1.1`, uppercase
- `text-display-sm`: `32px`, weight `700`, line-height `1.15`, uppercase
- `text-title-lg`: `24px`, weight `700`, line-height `1.3`
- `text-title-md`: `20px`, weight `400`, line-height `1.4`
- `text-title-sm`: `18px`, weight `400`, line-height `1.4`
- `text-label-uppercase`: `14px`, weight `700`, line-height `1.3`, tracking `1.5px`, uppercase
- `text-body-md`: `16px`, weight `300`, line-height `1.5`, color `body`
- `text-body-sm`: `14px`, weight `300`, line-height `1.5`, color `body`
- `text-caption`: `12px`, weight `400`, line-height `1.4`, tracking `0.5px`, color `muted`
- `text-button`: `14px`, weight `700`, line-height `1`, tracking `1.5px`, uppercase
- `text-nav-link`: `14px`, weight `400`, line-height `1.4`, tracking `0.5px`

Spacing:

- `xxs`: `4px`
- `xs`: `8px`
- `sm`: `12px`
- `md`: `16px`
- `lg`: `24px`
- `xl`: `40px`
- `xxl`: `64px`
- `section`: `96px`

Radius:

- `none`: `0`
- `xs`: `2px`
- `sm`: `4px`
- `md`: `6px`
- `full`: `9999px`
- global default `--radius`: `0px`

## Typography Rules

- Display, label, and button text uses weight `700`.
- Paragraph/body text uses weight `300`.
- The 700/300 contrast is the visual signature; do not replace it with 400/500.
- Display text is uppercase and tight.
- Body text is never letter-spaced.
- Buttons and uppercase labels use `1.5px` tracking.
- Running body text uses `text-body` or `text-body-strong`, not pure white.

## Shape And Elevation Rules

- The default shape is rectangular with `0px` radius.
- Buttons, cards, images, inputs, and containers are square-cornered.
- Only circular icon buttons use `rounded-full`.
- Do not use soft card radii.
- Do not use drop shadows.
- Depth comes from dark surface layering:
  - `canvas`
  - `surface-soft`
  - `surface-card`
  - `surface-elevated`

## Page Shell

Root layout:

- `<html>` has Inter variable and `h-full`.
- `<body>` uses `min-h-full flex flex-col bg-canvas text-on-dark antialiased`.
- `LenisProvider` wraps all children.

Page structure:

```tsx
<>
  <ScrollBackdropWrapper />
  <TopNav />
  <main className="flex-1 pt-16 relative z-1">
    <HeroBand />
    <ServicesGrid />
    <SpecBand />
    <ProcessBand />
    <AboutBand />
    <TechStackBand />
    <CasesBand />
    <TeamBand />
    <TestimonialsBand />
    <CTABand />
    <ContactForm />
  </main>
  <Footer />
</>
```

Default section wrapper:

- `bg-canvas pt-section pb-section px-6 lg:px-12`
- Inner container: `mx-auto max-w-[1440px]`

## Brand System

### BrandLogo

File: `src/components/ui/brand-logo.tsx`

- Wrapper: `inline-flex items-center gap-2`.
- Mark: `/brand/genie-mark.svg`, `h-6 w-auto shrink-0 max-w-[80px] object-contain object-left`, `alt=""`, `aria-hidden`.
- Wordmark: `GENIE`, `text-on-dark font-bold text-lg tracking-tight whitespace-nowrap`.
- Used in top nav, mobile drawer, and footer.

### MStripeDivider

File: `src/components/layout/MStripeDivider.tsx`

- `flex h-1 w-full`.
- Three equal segments:
  - `bg-m-blue-light`
  - `bg-m-blue-dark`
  - `bg-m-red`
- Use as a brand divider before major technical/editorial sections.
- Never use the tricolor as a CTA fill.

## Navigation

### TopNav

- Fixed header: `fixed top-0 left-0 right-0 z-50 h-16`.
- Background: `bg-canvas`.
- Border: `border-b border-hairline`.
- Inner nav: `mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-12`.
- Brand left.
- Desktop links centered with `absolute left-1/2 -translate-x-1/2`.
- Desktop links:
  - Services
  - Process
  - Cases
  - Magazine
  - Company
- Link typography: `text-nav-link text-body`, hover `text-on-dark`.
- Right cluster:
  - Search icon button
  - Globe icon button
  - primary `Contact` button, size `sm`
- Icon buttons are circular `size-10` in the nav, with hover `bg-surface-card`.

### Mobile Drawer

- Drawer: `fixed inset-0 z-[60] bg-canvas flex flex-col`.
- Visibility: translate from right using `translate-x-full` and `translate-x-0`.
- Only shown below `md`.
- Top stripe: three-color M stripe, `h-1`.
- Drawer header: logo + close button, `h-16 border-b border-hairline`.
- Links: `text-[20px] font-bold text-on-dark`, each with bottom hairline and `ChevronRight`.
- Bottom area: full-width primary `Contact Us`, plus circular search/globe buttons.

## Buttons

File: `src/components/ui/button.tsx`

Base:

- `inline-flex items-center justify-center whitespace-nowrap`
- uppercase, bold, `tracking-[1.5px]`
- disabled: `pointer-events-none opacity-50`
- square corners by default

Variants:

- `primary`: transparent, `border-2 border-on-dark text-on-dark`, hover `bg-on-dark text-canvas`
- `outline`: same visual treatment as primary
- `icon`: `size-12 rounded-full bg-surface-card text-on-dark`, hover `bg-surface-elevated`
- `ghost`: transparent text button, hover `bg-surface-card`

Sizes:

- `default`: `h-12 px-8 text-[14px]`
- `sm`: `h-10 px-6 text-[13px]`
- `lg`: `h-14 px-10 text-[14px]`
- `icon`: `size-12`

Use `variant="icon"` only for circular icon controls.

## Form Inputs

### TextInput

- `h-12 px-4`
- `bg-surface-card`
- `text-on-dark text-body-md`
- `border border-hairline`
- `outline-none`
- focus: `border-on-dark`
- placeholder: `text-muted`
- no radius

Textarea in `ContactForm` follows the same visual language with `h-32 px-4 py-3 bg-surface-card border border-hairline resize-none`.

## Animation System

### AnimatedSection

- Renders a configurable motion tag, default `motion.section`.
- Container variants:
  - hidden: opacity `0`
  - visible: opacity `1`, `staggerChildren: 0.06`, `delayChildren: 0.1`
- Viewport: `{ once: true, margin: "-80px" }`.

### AnimatedItem

- Initial: opacity `0`, y `24`.
- Visible: opacity `1`, y `0`.
- Transition: duration `0.7s`, ease `[0.25, 0.1, 0.25, 1]`.

### Photo Hover

All photo card image wrappers use `overflow-hidden`.

Images use:

- `object-cover`
- `transition-transform duration-700`
- `group-hover:scale-105`

## 3D Graphics

### ScrollBackdropWrapper

- Client wrapper for `ScrollBackdrop`.
- Mounted before `TopNav`.
- Backdrop is fixed behind the page with low-opacity particle atmosphere.

### HeroScene

- Constrained desktop overlay inside `HeroBand`, `absolute inset-y-0 right-0 z-1 hidden w-[48%] opacity-75 md:block`.
- It must not cover or compete with the headline and CTA area.
- Torus knot wireframe, reduced scale and low opacity.
- Tricolor point lighting.
- Bloom postprocessing.
- Slow auto-rotation.

### ServiceCardModel

- Wireframe icosahedron.
- Slow rotation.
- Rendered only on desktop with `hidden lg:block absolute inset-0`.
- Overlaid on service card media.

## Image Rules

- All photography uses Unsplash URLs.
- `next.config.ts` must allow `images.unsplash.com`.
- Use Next.js `<Image>` with `fill` and explicit `sizes`.
- Use `object-cover`.
- Hero image uses `priority`.
- The AboutBand image may use `loading="eager"` and `fetchPriority="high"` if it is detected as the LCP image during testing.
- Photos have no border radius.

Aspect ratios:

- Hero: full-bleed, `min-h-[90vh]`
- Feature cards: `aspect-16/9`
- Service cards: `aspect-16/10`
- Team portraits: `aspect-4/5`
- About image: `min-h-[400px] lg:min-h-[600px]`

## Component Contracts

### HeroBand

- Section: `relative w-full min-h-[90vh] flex items-center overflow-hidden bg-canvas`.
- Full-bleed Unsplash image related to software company work, rendered statically on first paint to avoid image flash.
- Global dark overlay: `absolute inset-0 bg-canvas/25`.
- Do not use a solid left-side scrim; preserve the hero photo under the headline.
- Headline/copy wrapper may use text shadow for readability.
- 3D overlay: constrained to the right, hidden on mobile, never full-screen over content.
- Content: `relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 py-xxl`.
- Copy width: `max-w-[700px]`.
- H1: `ENGINEERED SOFTWARE. DELIVERED.`, responsive `text-display-md md:text-display-lg lg:text-display-xl`.
- Body: `text-body-md text-body-strong mb-10 font-light max-w-[520px]`.
- CTAs: primary `Start Your Build`, outline `Explore Services`, stacked mobile and row from `sm`.

### ServicesGrid

- `AnimatedSection` with default section wrapper classes.
- MStripeDivider before heading.
- H2: `Our Services`.
- Intro max width: `600px`.
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16`.
- Seven service cards:
  - Custom Software
  - Cloud & DevOps
  - AI & Machine Learning
  - Data Engineering
  - Mobile
  - QA & Testing
  - Dedicated Teams
- Each service uses `ServiceCard`.

### ServiceCard

- Wrapper: `group bg-canvas`.
- Media: `relative aspect-16/10 overflow-hidden mb-6`.
- Image: Next `<Image>`, hover zoom.
- Desktop 3D overlay: `hidden lg:block absolute inset-0`.
- Title: `text-display-md text-on-dark mb-2`.
- Spec: `text-body-sm text-body mb-4`.
- Link: `TextLink` with label `Explore`.

### SpecBand

- `AnimatedSection` with default section wrapper.
- H2: `By the Numbers`.
- Intro max width: `600px`.
- Grid: `grid grid-cols-2 lg:grid-cols-4 gap-0.5 bg-hairline`.
- Specs:
  - `14+ Years in Business`
  - `250+ Engineers`
  - `400+ Projects Delivered`
  - `18 Countries`

### SpecCell

- `bg-surface-soft px-6 py-8 lg:px-8 lg:py-10`.
- Value: `text-display-sm text-on-dark mb-2`.
- Label: `text-label-uppercase text-muted`.

### ProcessBand

- Default section wrapper.
- MStripeDivider before heading.
- H2: `How We Work`.
- Intro: `A battle-tested process refined across 400+ projects.`
- Mobile layout: horizontal scroll, `flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 snap-x`.
- Desktop layout: `md:grid md:grid-cols-5 md:overflow-visible md:mx-0 md:px-0`.
- Cards: `min-w-[260px] md:min-w-0 bg-surface-card p-8 snap-start`.
- Five steps:
  - 01 Discovery
  - 02 Design
  - 03 Build
  - 04 Ship
  - 05 Support

### AboutBand

- Section: `bg-canvas`.
- Grid: `grid grid-cols-1 lg:grid-cols-2`.
- Left photo: `relative min-h-[400px] lg:min-h-[600px]`.
- Right copy: `flex items-center px-6 lg:px-20 py-xxl lg:py-section`.
- H2: `MORE GENIE.`
- Two body paragraphs max width `520px`.
- CTA: primary `About the Company`.

### TechStackBand

- Default section wrapper.
- H2: `Tech Stack`.
- Intro max width: `600px`.
- Grid: `grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8`.
- Technology set:
  - React, Next.js, Node.js, TypeScript, Python, Go, Rust, AWS
  - Google Cloud, Azure, Kubernetes, Terraform, Docker, PostgreSQL, MongoDB, Redis
  - Kafka, GraphQL, gRPC, TensorFlow, PyTorch, LLMs, CI/CD, GitOps
- Cell: `flex items-center justify-center p-4 border border-hairline bg-carbon-gray`.
- Logo image: `h-8 w-auto max-w-[80px] object-contain invert opacity-80`.
- Fallback text cell if no slug or image fails: `p-6 bg-carbon-gray text-body-sm text-body-strong`.

### CasesBand

- Default section wrapper.
- H2: `Case Studies`.
- Intro max width: `600px`.
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16`.
- Three `FeaturePhotoCard` items:
  - Fintech, Real-Time Payment Platform
  - Logistics, Fleet Orchestration Engine
  - Health Tech, Clinical Data Platform
- Bottom centered outline button: `View All Cases`.

### FeaturePhotoCard

- Article: `group bg-surface-card`.
- Media: `relative aspect-16/9 overflow-hidden`.
- Body: `p-6`.
- Category: `text-label-uppercase text-m-blue-light mb-3`.
- Title: `text-title-lg text-on-dark mb-3`.
- Excerpt: `text-body-sm text-body line-clamp-2`.

### TeamBand

- Default section wrapper.
- MStripeDivider before heading.
- H2: `Leadership`.
- Grid: `grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6`.
- Four cards:
  - Dr. Anna Voss
  - Markus Richter
  - Chen Wei
  - Sofia Larsson

### TeamCard

- Article: `group relative overflow-hidden`.
- Media: `relative aspect-4/5 overflow-hidden`.
- Bottom overlay: `absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent`.
- Name: `text-title-sm text-on-dark font-bold`.
- Role: `text-body-sm text-body`.

### TestimonialsBand

- Default section wrapper.
- H2: `What Clients Say`.
- Quote block max width `900px`.
- Quote text: `text-display-md text-on-dark mb-8 leading-relaxed`.
- Author: `text-label-uppercase text-on-dark`.
- Role: `text-body-sm text-muted`.
- Client wall:
  - border top `border-hairline`, `pt-16`.
  - label `Trusted by Industry Leaders`.
  - grid `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4`.
  - each client cell `h-20 border border-hairline px-6`.

### CTABand

- Section: `relative w-full overflow-hidden bg-canvas`.
- Full-bleed Unsplash image with scale animation.
- Overlay: `bg-canvas/60`.
- Content: centered, `relative z-10 flex flex-col items-center text-center py-24 px-6 lg:py-[120px]`.
- H2: `DRIVE YOUR NEXT BUILD WITH GENIE.`
- CTA: outline `Start a Conversation`, size `lg`.

### ContactForm

- Default section wrapper.
- Grid: `grid grid-cols-1 lg:grid-cols-2 gap-16`.
- Left copy:
  - H2 `Get in Touch`
  - body max width `480px`.
- Form:
  - `flex flex-col gap-6`
  - name/company two-column from `sm`
  - email input
  - project type input with datalist
  - textarea
  - primary submit `Send Message`, `self-start`
- Submitted state: `Message received. We'll be in touch.`

### Footer

- `bg-canvas pt-16 pb-8 px-6 lg:px-12`.
- Top logo container: `mx-auto max-w-[1440px] mb-12`.
- MStripeDivider: `mb-16`.
- Link grid: `grid grid-cols-2 md:grid-cols-4 gap-8 mb-16`.
- Columns:
  - Services
  - Company
  - Resources
  - Legal
- Bottom row:
  - `flex flex-col md:flex-row items-start md:items-center justify-between`
  - `pt-8 border-t border-hairline`
  - copyright, Legal, Privacy, language control.

## Responsive Rules

- Mobile default: hamburger nav, 1-column content grids unless explicitly two-column.
- `md`: desktop nav appears; many grids move to 2, 5, or 6 columns depending on section.
- `lg`: full desktop layout, 3-up services/cases, 4-up specs/team, 8-up tech.
- Max page content width: `1440px`.
- Horizontal section padding: `px-6` mobile, `lg:px-12` desktop.
- Buttons should preserve at least 40px height in compact nav and 48px for primary page CTAs.

## Do Not Do

- Do not add rounded card corners.
- Do not add drop shadows.
- Do not use the M tricolor as a button fill.
- Do not replace body typography with weight 400/500.
- Do not use pure white for long paragraphs unless it is a headline or label.
- Do not remove the full-bleed photographic hero.
- Do not add extra section wrappers that change the top-level order.
- Do not replace `ScrollBackdropWrapper` with a static background unless WebGL stability requires a deliberate redesign.

## File Structure Reference

```txt
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    layout/
      Footer.tsx
      LenisProvider.tsx
      MStripeDivider.tsx
      TopNav.tsx
    sections/
      AboutBand.tsx
      CasesBand.tsx
      ContactForm.tsx
      CTABand.tsx
      HeroBand.tsx
      ProcessBand.tsx
      ServicesGrid.tsx
      SpecBand.tsx
      TeamBand.tsx
      TechStackBand.tsx
      TestimonialsBand.tsx
    three/
      HeroScene.tsx
      ScrollBackdrop.tsx
      ScrollBackdropWrapper.tsx
      ServiceCardModel.tsx
    ui/
      animated-section.tsx
      brand-logo.tsx
      button.tsx
      feature-photo-card.tsx
      service-card.tsx
      spec-cell.tsx
      team-card.tsx
      text-input.tsx
      text-link.tsx
  lib/
    utils.ts
public/
  brand/
    genie-mark.svg
```

## Verification Checklist

Before considering an implementation complete:

- `npm run build` passes.
- `npm run lint` passes or has only accepted warnings already present in the app.
- `/` returns HTTP 200 in dev.
- Header is fixed and content starts below it.
- Hero image loads and remains full-bleed.
- 3D hero and service overlays do not blank the page.
- Mobile drawer opens, closes, and keeps the M stripe.
- Services grid has 7 cards.
- Tech stack shows SVG logos where available and text fallback where not.
- Process cards horizontally scroll on mobile and become a 5-column grid on desktop.
- Footer has logo, M stripe, four columns, and legal bottom row.
