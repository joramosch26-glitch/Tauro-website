# Motion system

This file records the motion on the Tauro Painting marketing site so later edits stay consistent.

## Libraries

- **Motion** (`motion`, import from `motion/react`): headline blur/stagger, scroll parallax, page transitions, hover, reduced-motion config.
- **Magic UI**: Blur Fade, Shimmer Button, Marquee, Border Beam. Copied and adapted for Tailwind 3, React Router, and prerendered HTML.
- **React Bits**: Blur Text / Split Text headline treatment; Silk/Aurora-style hero atmosphere; spotlight/tilt cards; magnetic buttons.
- **NumberFlow**: not used. The site has no existing numeric stats.

Tailwind and shadcn were already present. Components were copied instead of installing registry packages that assume Tailwind 4.

## Where it is used

| Surface | Motion |
| --- | --- |
| Home hero | Glass panel, gold Silk/Aurora canvas on desktop and mobile, image parallax, blur-stagger headline, gold gradient on “of the home.”, rotating Interior / Cabinetry / Exterior accent, magnetic shimmer CTA |
| Home services | Staggered Blur Fade, spotlight + tilt hover, border beam on the featured first card |
| Home / Projects gallery | Parallax images, border beam on the featured tile, caption lift |
| Home standard | Parallax ceiling image |
| Home process | Icon lift/rotate on hover |
| Home about | Gold gradient accent on the existing heading phrase |
| Home CTA | Magnetic shimmer CTA |
| Services, About, Contact, Locations, Projects | Blur-stagger H1; shimmer on existing filled CTAs |
| Locations | Marquee of existing service-area names |
| Shared chrome | Page fade/slide on route change, desktop custom cursor, mobile menu presence, AutoReveal |
| Location city pages | Shared layout motion plus AutoReveal |

## First pass vs second pass

The first pass kept motion quiet: small fades, desktop-only particles, and little change in a still screenshot. The second pass makes the hero atmosphere, glass panel, gradient headline, rotating service word, parallax, and card hover obvious at first glance.

## Rules

1. Keep the original H1 copy and SEO markup intact. Prerendered HTML must stay visible without JavaScript.
2. The rotating accent may only use service words that already exist on the site: Interior, Cabinetry, Exterior.
3. Do not invent before/after sliders unless matching before and after photos of the same room exist.
4. Honor `prefers-reduced-motion`: no parallax, cursor, rotating words, canvas waves, or page slide; keep a static gold wash on the hero.
5. Hero atmosphere runs on mobile with fewer, lighter waves.
6. Do not add counters unless a real statistic already exists on the page.
7. Mark custom motion wrappers with `data-no-reveal="true"` so AutoReveal does not double-animate them.
8. Paint Guide screens stay untouched.
9. No invented business facts.

## Reduced motion

`MotionConfig reducedMotion="user"` is set at the app root. Split headlines, Blur Fade, atmosphere, shimmer, marquee, parallax, cursor, and page transitions fall back to a static, readable state.
