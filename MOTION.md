# Motion system

This file records the motion added for the Tauro Painting marketing site so later edits stay consistent.

## Libraries

- **Motion** (`motion`, import from `motion/react`): scroll reveals, hover lift, mobile menu presence, reduced-motion config.
- **Magic UI**: Blur Fade pattern, Shimmer Button, Marquee. Copied and adapted for Tailwind 3, React Router links, and prerendered HTML.
- **React Bits**: Blur Text / Split Text headline treatment; Particles-style hero atmosphere.
- **NumberFlow**: not used. The site has no existing numeric stats, and counters must not invent business facts.

Tailwind and shadcn were already present. Components were copied instead of installing registry packages that assume Tailwind 4.

## Where it is used

| Surface | Motion |
| --- | --- |
| Home hero | Split headline, shimmer primary CTA, lazy desktop particle field in brand gold/ivory |
| Home services | Blur Fade on the header and cards; hover lift + image zoom |
| Home / Projects gallery | Blur Fade on heading and tiles; image zoom and caption lift |
| Home standard, process, about, contact | Blur Fade on section groups |
| Home CTA | Blur Fade + shimmer CTA |
| Services, About, Contact, Locations, Projects | Split headline on the page H1; shimmer on primary CTAs where a filled button already existed |
| Locations | Marquee of existing service-area names |
| Shared chrome | AnimatePresence on the mobile menu; AutoReveal shortened to ~520ms |
| Location city pages | Existing AutoReveal only, plus the shared layout |

## Rules

1. Keep copy, headings, and SEO markup intact. Prerendered HTML must stay visible without JavaScript.
2. Animate once. Do not loop section reveals.
3. Durations stay between 200ms and 600ms. No bounce.
4. Prefer `transform` and `opacity`. Hover scale stays small (`1.03` or less).
5. Honor `prefers-reduced-motion`: fade or no motion; hide shimmer, marquee, and particles.
6. One background and one or two signature effects per screen.
7. Hero particles render only from 768px up. Mobile keeps the still photograph.
8. Do not add counters unless a real statistic already exists on the page.
9. Mark custom motion wrappers with `data-no-reveal="true"` so AutoReveal does not double-animate them.
10. Paint Guide screens stay untouched.

## Reduced motion

`MotionConfig reducedMotion="user"` is set at the app root. Split headlines, Blur Fade, particles, shimmer, and marquee all fall back to a static, readable state.
