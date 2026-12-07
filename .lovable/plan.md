# Business Artist homepage redesign

Reimagine the homepage as one cinematic, scroll-driven experience in sky blue, white and deep navy. All existing pages, content, the journey choice, the Navigator and the contact page stay as they are. No made-up client results or numbers, and every product keeps its honest status label.

## Story, section by section

1. **Hero:** "We turn business into an art." Oversized type that splits and reassembles letter by letter. Beside it, a slowly turning 3D sculpture of glass and wire: connected nodes, rings and a glowing BA core that tilts toward the mouse. Under the headline, a moving strip shows the full capability range (Strategy, UX, SaaS, ERP, AI, Cloud, Automation).
2. **Technology advantage:** a pinned horizontal scroll through four panels: Design → Engineering → Intelligence → Transformation. Each panel shows a believable visual: a design canvas with frames, a code editor typing real-looking TypeScript, an AI panel with model output, and a live dashboard. These are drawn in code, not stock images.
3. **Problem explorer:** a full-width navy stage. Picking a challenge turns a tangled network into a clean flow diagram, with the matching fix beside it.
4. **Before and after:** a split screen you drag. The left side is a messy desktop of spreadsheets, emails and sticky notes; the right side is one connected dashboard. Scroll also moves the divider.
5. **Six capabilities:** large interactive rows instead of cards. Hovering a row expands it and shows a small animated diagram for that capability (wireframe, architecture boxes, neural nodes, cloud stack, workflow arrows, growth curve).
6. **Industries:** a horizontal strip of tall panels with a big number and a short story for each industry. The active panel widens.
7. **Products:** a product showcase for Magic Funnel, RMG Go and Porashona, each with its own colour accent and a mock interface in a device frame. Status labels stay visible.
8. **Work gallery:** an asymmetric editorial grid. Cards tilt and lift in 3D on hover, and the BA project / founder experience labels stay.
9. **Transformation road:** a winding road drawn as you scroll, with a small futuristic car that drives along it. Six stops (Strategy → Design → Engineering → AI & Automation → Deployment → Growth) each light up and reveal their stage card when the car arrives.
10. **Leadership, experience and ecosystem:** layered glass panels with an orbit diagram of the four ventures around the BA mark.
11. **Insights:** a magazine-style layout with one large lead article and a list that reveals on hover.
12. **Consultation call to action:** a full-screen navy finale with a magnetic button and a short "What do you want to build?" picker that sends the choice to the contact page.

Across the whole site: a custom cursor (a small dot with a ring that grows over links and pulls buttons slightly toward it), smooth section transitions where background colours blend into each other, and parallax shapes.

## Quality

- Phones get a simpler version: no custom cursor, the 3D sculpture becomes a still image drawn in code, and horizontal scroll becomes vertical stacking.
- Visitors who turned off motion get still layouts with no pinned scrolling, car animation or 3D movement.
- The 3D scene loads only after the page appears, so the first view stays fast.

## Technical details

- Add `three`, `@react-three/fiber`, `@react-three/drei` and `gsap` (ScrollTrigger). Keep framer-motion for UI motion. GSAP owns the pinned horizontal scroll and the car-on-path (MotionPath along an SVG road). Framer handles reveals, hover and the cursor.
- Hero 3D goes in `src/components/site/three/HeroSculpture.tsx`, lazy-loaded and client-only through `<ClientOnly>`, with dpr capped at 1.5 and frameloop "demand" when off-screen.
- New section components live under `src/components/site/home/` (one file per section). `Home.tsx` re-exports them so `src/routes/index.tsx` stays simple. The old ScrollStory and ChapterBand are replaced.
- Mock interfaces (editor, dashboard, AI panel, product screens) are SVG/JSX in `src/components/site/mocks/`, using palette tokens only. Add `--navy`, `--glass` and gradient tokens to `src/styles.css`.
- `Cursor.tsx` mounts in `__root` and is turned off on touch devices or with `prefers-reduced-motion`. GSAP checks `matchMedia` and skips pinning when motion is reduced.
- All copy stays in `src/data/site.ts`. Add arrays for the advantage panels and the road stops.
- Check: a Playwright run at desktop and phone sizes, scrolling through every section, with no console errors and reduced motion emulated.
