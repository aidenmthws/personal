# Aiden Mathews portfolio: "The Backwater Journey"

A personal portfolio site themed as a boat ride down a Kerala backwater. The resume is the route: each job, project, and skill set is a landing along the river, from a mountain stream (Virginia Tech) to a harbor at dusk (contact). The full spec is in `PLAN.md` in the repo root. Read it before building anything.

## Scope

The MVP, the living-river pass, and the revamp have shipped: all nine landings with resume content, the Ride, Dry Land (`/dry-land`), Harbor contact, the stacked page, and on top of those a per-landing scene kit with people and reflections, a sun that crosses the sky, arrival events, a slim route bar that names the current stop and fades to its river when idle, a stops bar on the stacked page, a guided ride started by Cast off, and two interactions (the Broad water net and Spice market skill lighting). `docs/revamp-audit.md` records what the revamp found and why each rule below changed.

Three former add-ons shipped in the revamp, each in a small form. Do not grow them without asking: the phone route map is the stacked page's stops bar (no left-rail boat), the veranda lamp lights on arrival (no "currently" line until Aiden writes one), and there is one easter egg (the Shore's kingfisher dives now and then).

Do not build these yet (add-ons, in priority order): Before/After toggle, the "currently" line, project links, more easter eggs, custom domain. Sound, WebGL water, and the Sort the cargo demo were considered and rejected: sound adds little for a recruiter, WebGL breaks the flat style and the Lighthouse target, and the demo did not make its link to the Freddie Mac work clear.

## Stack

Next.js (App Router, static generation) with TypeScript, Tailwind with shadcn-style semantic tokens, plain SVG scenes, deployed to Vercel. The Ride uses fixed pinned layers plus a small scroll handler and its own spring; do not add GSAP or a motion library. Ask before adding any other dependency. `@axe-core/playwright` is a dev dependency for the accessibility checks in `e2e/`.

## Commands

- `npm run dev`: start the dev server at http://localhost:3000.
- `npm run build`: production build. Run `npm start` afterward to serve it.
- `npm run lint`: run ESLint.
- `npm test`: run the tests in `content/` and `lib/` with Node's built-in test runner.
- `npm run test:e2e`: build the site and run the browser tests in `e2e/` with Playwright (Chromium, Firefox, WebKit). Browsers install with `npx playwright install`.

This is Next.js 16. Check the bundled guides in `node_modules/next/dist/docs/` before using a Next.js API.

## Architecture

- One typed file, `content/landings.ts`, is the single source of truth. Both the Ride (`/`) and Dry Land (`/dry-land`) render from it. Never duplicate copy in components.
- Next keeps the page you left in the DOM, hidden (`cacheComponents`). Client code must search inside its own page, never the whole document, because Dry Land and the Ride share markup and ids.
- Client components never import `content/landings.ts`, because that ships all copy as JS. Server components pass them strings as props. `content/error-copy.ts` is the one exception, for the error page.
- The landing sections stay in normal flow, so hash links, focus, and find on page work. The stacked page is the default. An inline script in `<head>` sets `data-ride` before first paint at 1024 by 700 and up without reduced motion, and removes it if the Ride's script fails.
- All text lives in the DOM as real HTML, never inside canvas or images. The Ride is progressive enhancement on top of that HTML.
- The Ride's route bar (`RouteMap`) comes after the landings in the DOM, so Tab reaches the hero's Cast off first. The stacked page's `StopsBar` comes before them, because it is sticky. Both read the current stop from `RideController`.
- Type, cards, and controls are sized in rem, and the root font size drops to 87.5% at 1024 px and up with a fine pointer, so the scenes carry the page. `boatDock` in `lib/ride.ts` takes the root size, and `cardWidthRem` must match the card max-width classes in `app/page.tsx`.
- Scenes are code-built SVG components in `components/scenes/`, one per landing, sharing a kit (`kit.tsx` for land and layers, `kit-craft.tsx` for built things, `kit-life.tsx` for people and animals). All nine ship inline, with no lazy loading, so the stacked page works without script. The budget is 150 KB of gzipped HTML for the Ride. Each reflection reuses its mid layer with `<use>`, so it adds no markup.
- Scene loops carry the `ambient` class. They run only at the landing where the boat is docked, because running them through a trip stalls WebKit enough to split one trackpad flick into two steps.
- `components/landing-card-body.tsx` holds the Ride's interactive pieces. Keep it out of anything Dry Land imports, so Dry Land does not download them.

## Design and engineering rules

1. No AI-slop defaults: no purple-to-blue gradients, no glassmorphism, no stock SaaS hero layout, no single highlighted or italicized word in a headline.
2. One aesthetic, enforced: flat vector illustration, editorial typography, thin gold keylines. Tokens: 4 px radius on cards and buttons, 1.5 px gold keylines, 2 px outlines on foreground illustration objects only, 4 px spacing base (steps 8, 16, 24, 48, 96). No blurred shadows. The one exception to "no shadows" is `card-lift`: a flat, hard-edged 6 px offset under the Ride's cards and route bar, which sets them apart from busy art.
3. Compound components, never boolean flags: `Landing`, `Landing.Scene`, `Landing.Card`, `Landing.Title`, `Landing.Body`, `Card.Header`, `Card.Body`. No `isCompact` or `hasHeader` props.
4. WCAG 2.2 AA is a hard requirement: semantic landmarks, AA contrast at every sky stop, visible focus, native elements before ARIA, labels on icon-only controls, 44 by 44 px touch targets.
5. Copy: sentence case, plain verbs, active voice, no all-caps kickers, no filler. Landing names are sentence case on the site (The lake, Broad water).
6. Real empty and error states: a 404 that offers the route map and Dry Land; failed copy-email shows the address as selectable text; a missing resume PDF shows "My resume PDF is not posted yet. Email me for a copy." with an email link; a scene that fails to load falls back to Dry Land with a one-line explanation. Never a bare "Something went wrong."
7. Use Tailwind with shadcn-style semantic tokens (`background`, `foreground`, `muted`, `accent`, `border`, `ring`) mapped to the palette; utility classes before arbitrary values. Use shadcn primitives only where behavior is needed (button, dialog, tooltip) and restyle through tokens. Illustration geometry is exempt.
8. Hierarchy and rhythm: a defined type scale, one purpose per element, generous whitespace, group by proximity. The gold keyline appears once per landing card and never as dividers inside it; dividers inside a card use the `rule` token. A job card reads top to bottom: organization, role, place and dates, summary, up to three results, then the way on.
9. Motion with restraint: motion explains position (the ride) and state (hover, focus, copy confirmation). Ambient loops (boat bob, ripples) are the one exception: slow, small, never bouncy, pausable. All motion is off or reduced under `prefers-reduced-motion`. Animate only `transform` and `opacity`.

## Content rules

- Use only facts and metrics from the resume, verbatim. Never invent numbers, timings, or percentages. Dry Land bullets follow the resume's own sentences.
- A Ride card shows up to three results, taken in order from the landing's `metrics`. The email address is always readable text, never only a button.
- Publish the email `2023amathews@gmail.com` and the LinkedIn link. Do not publish the phone number. Leave out GitHub and project links until they exist.
- The Agentic Decision Evaluation Harness is in progress: mark it that way and show no results.
- Do not publish internal system names, ticket content, or screenshots from Freddie Mac or Juume AI. Any demo data must be fictional.
- Malayalam appears only as the header name, shown on hover and focus and hidden from assistive tech, with `lang="ml"`.
- The hero reads: role ("Software engineer"), name, hero line, then one line naming the three employers and what Aiden is looking for.
- Hero line: "I build backend systems and AI tooling that make messy data easier to use." Share description: "Software engineer building APIs, observability, and LLM tooling." Page title: "Aiden Mathews | Software engineer building APIs, observability, and LLM tooling."

## Done means

- `build` and `lint` pass; Dry Land scores 100 and the Ride 90 or more on Lighthouse performance, with 100 accessibility on both.
- Works with keyboard only, with `prefers-reduced-motion`, and on a phone-width viewport.
- Every landing's text is present and correct against the resume.