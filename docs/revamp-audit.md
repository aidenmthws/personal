# Revamp audit: The Backwater Journey

Audited 2026-11-11 on `feature/living-river` at `c1601a7`. Nothing has been changed yet.

## How this was checked

- Walked the site in Chromium at 1440x900, 1024x700, and 390x844 (touch), plus spot checks at 1280x720 and 1920x1080. Covered every landing on the Ride, Cast off end to end, the stacked page, Dry Land, the Harbor, the 404, Tab-only navigation, and reduced motion.
- Lighthouse 12 against a production build (`next build`, `next start`), mobile and desktop presets.
- Read `content/landings.ts`, everything in `components/`, `lib/ride.ts`, `app/globals.css`, and compared the copy with `public/Aiden_Mathews_resume.pdf`.
- Not checked: real Safari or Firefox by hand (the existing e2e suite covers them and I have not run it yet), a real phone, a screen reader. Scroll feel was judged from code and timed captures, not from a trackpad.

Baseline: lint clean, 52 unit tests pass, build passes.

| Route | Preset | Performance | Accessibility | LCP | TBT | CLS | Transfer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ride | mobile | 98 | 100 | 1.4 s | 140 ms | 0 | 338 KB |
| Ride | desktop | 100 | 100 | 0.3 s | 0 ms | 0 | 341 KB |
| Dry Land | mobile | 100 | 100 | 0.9 s | 90 ms | 0 | 220 KB |
| Dry Land | desktop | 100 | 100 | 0.2 s | 0 ms | 0 | 220 KB |

The Ride's HTML is 648 KB raw and 121 KB gzipped. There is room to spend on richer art: the Ride has 8 points of headroom on mobile.

Severity: **High** hurts a 60-second visit or breaks a hard rule. **Medium** is a visible weakness. **Low** is polish.

## 1. Content presentation

| # | Finding | Severity | Proposed fix |
| --- | --- | --- | --- |
| C1 | The Spice market says skills were "used at" places the resume does not support. `skills` in `landings.ts` puts C++, C#, and Redis at Freddie Mac (the resume puts Redis in the Juume Langfuse stack and names no employer for C++ or C#), Docker at Juume, Tailwind at Bunchful, and AWS on Projects. | High | You confirm each one or I remove it. Skills with no landing would say "on my resume" instead of lighting a stop. Add a test that every mapped skill appears in that landing's bullets or stack. |
| C2 | The Ride hides most of the strongest facts. Each card shows one number, so a visitor who rides and never opens Dry Land sees 40% for Freddie Mac but not 50+ stakeholders, 30%, or 25%; Bunchful shows 1 of 4. Juume's other two sit behind "See the catch". | High | A row of up to three metrics per job card (value over label). The net stays at Broad water as the way those three arrive. |
| C3 | The email address is never visible. The Harbor and Dry Land show only a "Copy email" button; the address appears only if copying fails or scripts are off. | High | Show the address as a `mailto:` link with a copy button beside it. |
| C4 | The hero does not say what I am. The name and hero line are there, but no role, and "open to full-time roles and internships" waits until the last landing. | High | Add the role ("Software engineer", from the share description) above the name, and one line under the hero line naming the three employers and the ask. All from existing copy. |
| C5 | Dry Land bullets are noun fragments with numbers in brackets ("Angular chatbot UI (30% less review time per request)."). They read weaker than the resume, which leads with verbs, and the numbers do not stand out. | Medium | Rewrite each bullet from the resume's own sentence, first person, verb first, with the figure in a medium weight. No new facts. |
| C6 | Repeated or empty text. The Source card says "I study computer science at Virginia Tech" under the heading "Virginia Tech". The Skills summary restates the heading. The net's first story repeats the card summary word for word. The Projects summary restates the two project names below it. | Medium | Cut the redundant summaries; give each project one line on the Ride saying what it does. |
| C7 | The About text is 45 generic words. PLAN.md asks for 80 to 120 with a light line about Kerala, which is the reason the site looks like this. | Medium | Needs your words. I can draft from what the repo already states for you to edit. |
| C8 | Resume facts not on the site: 50% shorter deployment time and 20% shorter content load at Bunchful, Secret Manager and scoped IAM at Juume. | Low | Add to Dry Land bullets if you want them. |

## 2. UX

| # | Finding | Severity | Proposed fix |
| --- | --- | --- | --- |
| U1 | On a phone the first screen is the route strip, a scene, and the name. The hero line is cut off and both buttons are below the fold at 390x844. | High | Shorter scene band on the Shore, name on one line, buttons in the first screen. |
| U2 | The phone route map is nine unlabeled icons in two rows at the top of the page. It scrolls away at once, so there is no orientation or jump navigation for the other 7,900 px. Two of the icons (About and Bunchful) are near-identical houses. | High | A slim sticky bar under the header: current landing name, position (3 of 9), a thin progress river, and a button that opens the full labeled list. Replace the strip. |
| U3 | On desktop the route bar fades after 3 seconds to a thin line of dots with no labels. At rest nothing on screen says where you are or how many stops remain. | High | Keep the current landing's name and "n of 9" visible at rest; fade only the panel and controls. Label each stop with the card's heading (Freddie Mac) as well as the landing name, since "The lake" means nothing to a recruiter. |
| U4 | Keyboard order puts the whole route bar (11 stops) before the hero's Cast off, because the bar comes first in the DOM. | Medium | Move the bar after the landings in the DOM. It is fixed, so nothing moves on screen. |
| U5 | Tab skips About, Virginia Tech, and Bunchful on the Ride because their cards hold nothing focusable. Arrow keys reach them, but a Tab-only visitor jumps from the Shore to Juume. | Medium | A "Next" control on each card (also useful with a mouse), so every landing has a stop and an obvious way forward. |
| U6 | Cards cover the art they sit beside. At 1024 wide the Skills card hides three of the four stalls, the Freddie Mac card hides the second houseboat, and the Harbor card hides the figure on the jetty. | Medium | Recompose those scenes around the card side, and set per-landing focus for narrow Ride widths. |
| U7 | The only "how to move" cue is one small line on the first card. After that nothing invites the next step. | Medium | Covered by U5's Next control and U3's position readout. |
| U8 | The footer sits at a different left edge from the cards on the Ride and reads as an afterthought after the Harbor. | Low | Align it to the card gutter and give it the resume and email links again. |
| U9 | The Harbor's three buttons wrap to two uneven rows, and LinkedIn is the primary action rather than email or the resume. | Medium | One primary (email), two secondary, in a single row; see C3. |

## 3. Visual design

| # | Finding | Severity | Proposed fix |
| --- | --- | --- | --- |
| V1 | Type runs small on desktop. The root is cut to 87.5% at 1024 and up, so body is 14.9 px and every label and tag is 12.25 px. At 1920 the card stays 512 px wide with the same small type and looks lost in the scene. | High | Drop the flat cut for a fluid scale: body 16 px at 1024 rising to 18 px at 1920, labels never under 13 px, card width growing with the viewport. |
| V2 | Card hierarchy is flat. Role, place, and dates are three stacked lines of the same small brown text; the summary, tags, and hint all sit at similar weight; the metric label hangs off the number's baseline in 12 px. | High | Header with org, then role and dates on one line; summary; a metric row; tags last. One clear step between each level. |
| V3 | Scene quality is uneven. Canal, Market, Harbor, and Boatman are full. Broad water is nearly empty across its left two thirds and has no fishing nets, although PLAN.md specifies them and the card says "Throw the net". The Lake is two houseboats and a jetty on open water. | High | Add the cantilevered nets to Broad water, and a far shore with boats, stakes, and birds to the Lake. |
| V4 | Kit parts that look unfinished: the Source's stones are plain brown ovals, mist is drawn as hard-edged opaque bars that cross the boat, clouds are three stacked pills everywhere, the waterfall is a white rectangle. | Medium | Redraw the four parts once in the kit; every scene inherits them. |
| V5 | The sun lands behind things: behind a palm at the Boatman, behind the egret at the Shore, under birds at the Lake, half under a cloud at the Canal. | Medium | Tune `sunPose` x per landing, or move the objects. |
| V6 | The card has little separation from busy art. Mist on peach with a 1.5 px gold line is 1.35:1 against the dawn sky. | Medium | See deviation D4. |
| V7 | Land has no depth cue beyond two flat greens. Banks, hills, and roofs carry no light side or shade side, so midday scenes look flatter than the dusk one. | Medium | A second, lighter tone on the sun side of banks, roofs, and trunks, using each scene's existing tint. Still flat fills. |
| V8 | Dry Land prints metrics inline and gives the left column 25% of the width, so "Junior Fullstack Engineering Intern" wraps to three lines. | Low | Widen the left column and use the same metric treatment as the Ride. |
| V9 | The 404 is plain text with no art, though the copy talks about the river. | Low | Reuse the Dry Land horizon strip above it. |

## 4. Performance and accessibility

| # | Finding | Severity | Proposed fix |
| --- | --- | --- | --- |
| A1 | The idle route bar fails non-text contrast. Dots are 1.39:1 on midday water and 2.08:1 at the Harbor; the river line is 2.90:1 at the Harbor. It is the page's main navigation. | High | Keep the panel behind the river at rest (see U3). |
| A2 | The copy-email status and the net results are announced, but the route position is not. A screen reader user moving with arrow keys hears nothing when the landing changes. | Medium | Announce the landing's heading through the existing status element on every arrival, not only during the guided ride. |
| A3 | Skill buttons use `onMouseEnter` state plus a `role="status"` line that changes on every hover, which is noisy for screen readers. | Low | Announce on focus and click only. |
| A4 | No automated accessibility check. PLAN.md lists axe-core; it is not installed. | Medium | See deviation D7. |
| A5 | Lighthouse flags 27 KB of unused JS and 14 KB of legacy polyfills on both routes. Dry Land ships React for one pause button and one copy button. | Low | Set a `browserslist` to drop the polyfills. Leave the rest. |
| A6 | Reduced motion, focus rings, skip links, touch targets, and layout shift all pass. Zero animations run under reduced motion. | None | Keep covered by tests. |

## 5. Code quality

| # | Finding | Severity | Proposed fix |
| --- | --- | --- | --- |
| Q1 | `ride-controller.tsx` is one 614-line effect holding the scroll loop, wheel and touch input, the guided ride, the idle bar, and focus handling in shared closure state. | Medium | Split the guided ride into a small state machine in `lib/` with unit tests. Leave the paint loop alone. |
| Q2 | `scenes.tsx` (589 lines) holds all nine scenes plus tints and shore math. | Low | One file per scene, as CLAUDE.md already describes. |
| Q3 | The project block is written twice (`landing-card-body.tsx` and `landing-details.tsx`), and the tooltip markup twice (`route-map.tsx` and `ambient-toggle.tsx`). | Low | Extract each once. |
| Q4 | Dead data: `site.labels.stack` and `Landing.links` are never read. The comment in `dry-land-horizon.tsx` says the strip is static, but it animates. | Low | Remove or use. |
| Q5 | No e2e tests for Dry Land content, the 404, copy-email (success and failure), the missing-resume state, or phone layout beyond two checks. | Medium | Add them with the changes they cover. |
| Q6 | The Ride reads its boat and card widths from constants in `lib/ride.ts` (512, 672) that must match Tailwind classes in `page.tsx` by hand. | Low | Measure the card once in `measure()`; needed anyway for V1. |

## Ranked plan

Each phase ends with lint, unit tests, and a build, then screenshots at the three sizes. The full e2e suite runs before phase 8.

1. **Facts and broken things.** C1 (after your answers), C3, U4, A1, A2. Small, and everything after builds on it.
2. **Hero.** C4, U1, U9. Role, name, hero line, employers and the ask, Cast off as the primary with Dry Land and the resume beside it.
3. **Type and card layout.** V1, V2, C2, C5, C6, Q6. New scale, card structure, metric row, Dry Land bullets.
4. **Navigation.** U3, U5, U7, U2. Labeled route bar with a position readout, Next on every card, the phone bar.
5. **Scene art.** V3, V4, V5, V7, U6, Q2. Kit parts first, then Broad water and the Lake, then a pass over the other seven.
6. **Phone.** What is left of U1 and U2 after phases 2 and 4, plus spacing, scene band heights, and tap comfort on every card.
7. **Motion and delight.** Card entrance, arrival events for the landings that lack one, and the two touches in D2 and D3.
8. **Robustness and tests.** Q1, Q3, Q4, Q5, A3 to A5, V8, V9, U8, then CLAUDE.md and PLAN.md updated to match, and final Lighthouse.

## Proposed deviations from CLAUDE.md and PLAN.md

| # | Rule | Proposal | Why | Cost |
| --- | --- | --- | --- | --- |
| D1 | Do not build the phone route map yet. | Build the sticky phone bar from U2. Not the left-rail boat. | Phones have no orientation or jump navigation today. | About 1 KB of script on the stacked page, which currently needs none for navigation. Links still work without it. |
| D2 | Do not build the lamp and "currently" line yet. | The veranda lamp lights as the boat docks at About. The "currently" line ships only if you give me the sentence. | About is the one landing with no arrival event, and the lamp is already drawn. | Almost none. |
| D3 | Do not build easter eggs yet. | One: the Shore's kingfisher dives and returns after the visitor has been idle there a while. No snake-boat race. | A small reward that never blocks anything. | One keyframe. Off under reduced motion. |
| D4 | No drop shadows. | One flat, hard-edged offset under cards on the Ride only (no blur, ink at low opacity), like a printed card on a page. | Cards need separation from busy art (V6) and blur would break the flat style. | A token to maintain. If it looks wrong in screenshots I drop it and thicken the keyline instead. |
| D5 | PLAN.md: one number per card. | Up to three metrics per job card. | C2. The numbers are the resume's strongest content. | Cards get taller; I will check they still fit 1024x700. |
| D6 | Commit `076d75f`: type runs a step smaller on desktop. | Replace with the fluid scale in V1. | This reverses a recent choice of yours, so I am flagging it though it is not a CLAUDE.md rule. | Cards take more of the screen at 1024. |
| D7 | Ask before adding a dependency. | Add `@axe-core/playwright` as a dev dependency. | A hard accessibility requirement with no automated check. | Dev only. Nothing ships to visitors. |

Rules I looked at and propose to keep:

- **All nine scenes inline, no lazy loading.** Lazy loading would break the no-script stacked page and add a loading state for about 30 KB. I would rather set a budget: Ride HTML at or under 150 KB gzipped (121 KB today) and Lighthouse mobile at or above 95.
- **Animate only transform and opacity; loops only at the docked landing.** Everything I want to add fits inside both, and the WebKit flick bug they prevent is expensive to rediscover.
- **No motion library.** The spring in `lib/ride.ts` already does what one would.
- **Before/After toggle, project links, custom domain.** Not building. Links need real URLs from you.
- **4 px radius, 1.5 px keyline, spacing steps, no gold dividers inside cards.** Dividers in the new card layout will be the muted tone, not gold.

## Decisions needed from you

1. **Skill mapping (C1).** For each, confirm it is true or I remove it: C++ at Freddie Mac, C# at Freddie Mac, Redis at Freddie Mac, Docker at Juume, Tailwind at Bunchful, AWS on a project.
2. **Deviations D1 to D7.** Approve, reject, or change each.
3. **Hero copy (C4).** Proposed: role "Software engineer"; line under the hero line "Interned at Freddie Mac, Juume AI, and Bunchful Enterprise. Open to full-time roles and internships."
4. **About (C7).** Send 80 to 120 words, or say "draft it" and I will write one from facts already in the repo for you to correct. Also tell me whether "I am a computer science student at Virginia Tech" is still current.
5. **Dry Land bullets (C5, C8).** OK to rewrite them from the resume's own sentences, and should the three unused facts go in?
6. **"Currently" line (D2).** One sentence, or skip it.
7. **Links.** A GitHub profile or project URLs if they exist now.
