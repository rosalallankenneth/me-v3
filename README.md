# Portfolio V3 · Phase 2

Allan Kenneth Rosal’s local portfolio includes [Profile](http://127.0.0.1:3001/#profile), [Projects](http://127.0.0.1:3001/#projects), [Experience](http://127.0.0.1:3001/#experience), [Education](http://127.0.0.1:3001/#education), [Skills](http://127.0.0.1:3001/#skills) and [Contact](http://127.0.0.1:3001/#contact).

Profile highlights Projects and Contact. The experience and honors readouts also open their respective sections. Projects has one row of professional covers and one row of personal covers. With a cover focused, use the arrow keys to move between covers and Enter to open details. Escape returns to the selected cover. Tab out of the grid to use the section shortcuts again.

## Local review

With Node 22 and npm, run in PowerShell

```powershell
Set-Location C:\Dev\portfolio-v2-2
npm ci
npm run dev
```

Skip installation if dependencies are already present. The development server binds to loopback on port 3001. Use the compact current-section control to open the six-destination menu. Arrow keys move between sections or links in the open menu. Tab, Enter and Escape support keyboard navigation. Small screens also have previous and next controls. Use the motion toggle or system reduced-motion setting to stop ambient movement.

The original projection field remains mounted. The timeline moves its marker between dated milestones. The degree seal branches into an illustrative decision tree. It represents neither an official seal nor the actual algorithm.

In Contact, **Email me** opens a form that sends the visitor’s name, email, subject and message directly to Formspree. The public form URL is `contactEndpoint` in `src/content/profile.ts`. Configure the destination inbox in Formspree. The address in the dialog opens a mail app, and **Copy email** offers manual selection if clipboard access fails. Browser tests intercept Formspree requests, so they exercise validation, retries and success without sending email.

## Content and privacy

- [Profile and education](src/content/profile.ts), [career](src/content/career.ts) and [skills](src/content/skills.ts) are separate from [the typed project archive](src/content/projects.ts). Keep employer names out of the archive.
- Edit confirmed project copy in `details`. Only include approved statements there. Draft text belongs in the development-only `samples` field. Once all details are approved, remove the samples and set `draft` to false. The production build hides sample content. Drafts show a review notice for unconfirmed topics. Finished projects show only the topics with approved content. The `caption` field supplies the work period or academic label on both the cover and the detail page.
- All three professional projects are confidential. Their data type forbids media and demo fields. Only the personal branch mounts [the media viewer](src/views/PersonalMedia.tsx).
- Cadence uses four pairs of desktop and mobile screenshots in `public/projects/cadence/`. Metierpick uses five pairs in `public/projects/metierpick/`. Each `gallery` entry defines both files, a title and alt text. The original `#projects/workout-journal` link still opens Cadence. For a single screenshot, set `media` to an object with `src` and `alt`. Only use images approved for public display and exclude private account details. Set `demo` only to a verified, public HTTPS URL. Omitting the field shows “Demo pending”. Metierpick shares its verified URL with the Education view.
- The original record had no explicit ID. Its stable slug is now `workforce-operations-platform`. The archive accepts `#work` as an alias for `#projects`. Both `#work/workforce-operations-platform` and `#projects/workforce-operations-platform` resolve to the renamed project. Detail tabs use local state. Browser Back restores the selected archive link, and Forward reopens the project. Direct visits have a replace-in-place return to the archive.
- No résumé file is included.

## GitHub Pages

In [Settings → Pages](https://github.com/rosalallankenneth/me-v3/settings/pages), choose **GitHub Actions** under **Build and deployment → Source**. The repository already includes a [publishing workflow](.github/workflows/pages.yml). Publishing the source branch directly displays the README because the repository root has no built `index.html`.

The workflow runs on pushes to `main` or manually from [Actions](https://github.com/rosalallankenneth/me-v3/actions/workflows/pages.yml). It reads the site path from GitHub Pages, builds the static portfolio, and publishes only `out/`. The project URL is [rosalallankenneth.github.io/me-v3/](https://rosalallankenneth.github.io/me-v3/).

To reproduce the Pages build locally in PowerShell, run `$env:NEXT_PUBLIC_PAGES_BASE_PATH='/me-v3'` followed by `npm run build`. Serve `out/` at `/me-v3/` on a static server. Set `HUD_URL` to that local URL including its trailing slash and `HUD_PRODUCTION` to `1` for the browser tests. Use a fresh terminal for normal development and server builds.

## Verification

Run these with the local app available. On a fresh computer, install the matching browser with `npx playwright install chromium`.

```powershell
npm run typecheck
npm run lint
npm run build
npm test
```

Use `npm run start -- --port 3012` for a production preview. In a second terminal set `$env:HUD_URL='http://127.0.0.1:3012/'` and `$env:HUD_PRODUCTION='1'` before `npm test`.

For optional local screenshots and a video tour, run `npm run capture` against the development server. The script writes to `qa-temp/portfolio/`, which Git ignores.

[Routing tests](tests/routes.mjs) cover legacy links, history, privacy, keyboard menu operation and clipboard success and failure. [Viewport tests](tests/check.mjs) exercise all six sections at 20 desktop, tablet and mobile sizes, including short landscape. They check content bounds, keyboard focus, overlays, motion, touch, rapid navigation and reflow. Normal layouts fit one viewport. Extreme zoom uses readable document flow. Testing uses Chromium emulation. Physical devices, other browser engines and delivery through an external mail client remain unverified.

## Implementation

The existing Next.js App Router, strict TypeScript, Tailwind, custom CSS, local fonts and inline SVG remain in place. [HUD](src/hud/) owns the persistent layer, navigation and motion preference. [Views](src/views/) own individual interactions. Project marker travel uses the native Web Animations API, cancels on replacement, and skips animation under reduced motion. The original Skills presentation and content are unchanged.

## Design guidance reviewed

The local design-taste-frontend and Objects guides informed the separated projection layers and iterative browser review. The HUD brief governs the three states and no-scroll layout.

| External reference | License and applicability |
| --- | --- |
| [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | [Apache 2.0](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/LICENSE.txt). Portable Markdown with no runtime dependency. Used subject-specific art direction and a single focal point. |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | [MIT](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/LICENSE). Includes Codex support and Python search tooling. Applied touch, contrast and reduced-motion guidance from the [skill text](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md). The Python tooling was unnecessary. |
| [Vercel React Best Practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) and [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | The React skill declares MIT. The Markdown recommendations can be applied in Codex without a runtime. Applied transient value handling, event cleanup and [interface checks](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) for focus and motion. |

These references were reviewed as guidance. No external skill installer or remote skill script was executed.


