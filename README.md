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

The original projection field remains mounted. The timeline moves its marker between dated milestones. The degree seal branches into an illustrative decision tree. It represents neither an official seal nor the actual algorithm. Contact uses a mail link and local clipboard access with a manual fallback. No server receives messages.

## Content and privacy

- [Profile and education](src/content/profile.ts), [career](src/content/career.ts) and [skills](src/content/skills.ts) are separate from [the typed project archive](src/content/projects.ts). Keep employer names out of the archive.
- Edit confirmed project copy in `details`. Only include approved statements there. Draft text belongs in the development-only `samples` field. Once all details are approved, remove the samples and set `draft` to false. The production build keeps the title and approved facts and displays a neutral review notice for unconfirmed topics.
- All three professional projects are confidential. Their data type forbids media and demo fields. Only the personal branch mounts [the media viewer](src/views/PersonalMedia.tsx).
- To replace either personal illustration, put an approved, redacted image in `public/projects/`. On the corresponding personal record set `media` to an object with `src` such as `/projects/workout-journal.webp` and meaningful `alt` text. Configured media is public, so remove all personal data first. The viewer uses the file in place of the sample. Set `demo` only to a verified, public HTTPS URL. Omitting the field shows “Demo pending”. Neither demo is configured.
- The original record had no explicit ID. Its stable slug is now `workforce-operations-platform`. The archive accepts `#work` as an alias for `#projects`. Both `#work/workforce-operations-platform` and `#projects/workforce-operations-platform` resolve to the renamed project. Detail tabs use local state. Browser Back restores the selected archive link, and Forward reopens the project. Direct visits have a replace-in-place return to the archive.
- Phase 1 captures are retained for comparison. No deployment, publishing, résumé file or external project access is part of this phase.

## Verification

Run these with the local app available. On a fresh computer, install the matching browser with `npx playwright install chromium`.

```powershell
npm run typecheck
npm run lint
npm run build
npm test
npm run capture
```

Use `npm run start -- --port 3012` for a production preview. In a second terminal set `$env:HUD_URL='http://127.0.0.1:3012/'` and `$env:HUD_PRODUCTION='1'` before `npm test`. Run the capture script against development to include the labeled illustrative previews.

[Routing tests](tests/routes.mjs) cover legacy links, history, privacy, keyboard menu operation and clipboard success and failure. [Viewport tests](tests/check.mjs) exercise all six sections at 20 desktop, tablet and mobile sizes, including short landscape. They check content bounds, keyboard focus, overlays, motion, touch, rapid navigation and reflow. Normal layouts fit one viewport. Extreme zoom uses readable document flow. Testing uses Chromium emulation. Physical devices, other browser engines and delivery through an external mail client remain unverified.

## Phase 2 captures

[Silent tour](captures/phase-2/portfolio-tour.webm) · [All screenshots](captures/phase-2/)

| State | Desktop | Mobile |
| --- | --- | --- |
| Profile | [Open](captures/phase-2/desktop-profile.png) | [Open](captures/phase-2/mobile-profile.png) |
| Menu | [Open](captures/phase-2/desktop-menu.png) | [Open](captures/phase-2/mobile-menu.png) |
| Experience | [Open](captures/phase-2/desktop-experience.png) | [Open](captures/phase-2/mobile-experience.png) |
| Internship | [Open](captures/phase-2/desktop-internship.png) | [Open](captures/phase-2/mobile-internship.png) |
| Education | [Open](captures/phase-2/desktop-education.png) | [Open](captures/phase-2/mobile-education.png) |
| Capstone | [Open](captures/phase-2/desktop-capstone.png) | [Open](captures/phase-2/mobile-capstone.png) |
| Archive | [Open](captures/phase-2/desktop-archive.png) | [Open](captures/phase-2/mobile-archive.png) |
| Workforce Platform Operations | [Open](captures/phase-2/desktop-workforce-operations-platform.png) | [Open](captures/phase-2/mobile-workforce-operations-platform.png) |
| Dental Eligibility Forms | [Open](captures/phase-2/desktop-dental-eligibility-forms.png) | [Open](captures/phase-2/mobile-dental-eligibility-forms.png) |
| Reports Dashboard | [Open](captures/phase-2/desktop-reports-dashboard.png) | [Open](captures/phase-2/mobile-reports-dashboard.png) |
| Workout Journal | [Open](captures/phase-2/desktop-workout-journal.png) | [Open](captures/phase-2/mobile-workout-journal.png) |
| Workout Journal Preview | [Open](captures/phase-2/desktop-workout-journal-preview.png) | [Open](captures/phase-2/mobile-workout-journal-preview.png) |
| Red Tide | [Open](captures/phase-2/desktop-red-tide.png) | [Open](captures/phase-2/mobile-red-tide.png) |
| Red Tide Preview | [Open](captures/phase-2/desktop-red-tide-preview.png) | [Open](captures/phase-2/mobile-red-tide-preview.png) |
| Skills | [Open](captures/phase-2/desktop-skills.png) | [Open](captures/phase-2/mobile-skills.png) |
| Contact | [Open](captures/phase-2/desktop-contact.png) | [Open](captures/phase-2/mobile-contact.png) |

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


