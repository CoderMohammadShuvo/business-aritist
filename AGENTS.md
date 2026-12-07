<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site content lives in src/data/site.ts; sections in src/components/site/. Why: one place to edit copy until a CMS is added.
- Visitor journey choice is kept in sessionStorage via JourneyProvider. Why: personalization without accounts.
- Animation uses framer-motion inside MotionConfig reducedMotion="user" in __root; scroll-pinned effects (horizontal scroll, road with car) run only via useCinematic() (desktop + motion allowed) and fall back to stacked layouts. Why: one motion system that respects reduced-motion and phones.
- Homepage sections live one per file in src/components/site/home/; shared section pieces used by other pages stay in Home.tsx. Why: the redesign is large and other routes reuse Method/Experience/FinalCTA.
- 3D is limited to the hero sculpture (three + @react-three/fiber), lazy-loaded behind ClientOnly and skipped on phones. Why: keep first load fast and SSR-safe.
- Software screens on the site are code-drawn mocks in src/components/site/mocks/ with no real client data or metrics. Why: honesty rule — never invent achievements.
