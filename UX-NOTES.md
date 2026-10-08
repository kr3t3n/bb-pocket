# Pocket — Sol 6.1

## Direction

Pocket should feel like a small, calm workspace you can confidently operate with one hand. This variant uses deep navy, the official mint Pocket mark, distinct rounded surfaces, restrained typography, and a persistent three-destination bottom navigation. Mint identifies primary actions and selection; amber and red communicate attention and allowance limits.

## What changed

- Redesigned Threads around readable cards: project and recency first, strong title, then human status and a recognizable provider mark. Unread cards have a subtle border and dot; pinned threads and saved drafts are visible in the list. Overflow remains a separate 44px target, with the existing long-press and scroll cancellation behavior.
- Added All, Unread, Working, and Needs input shortcuts. Unread combines with status; project and label rules remain active. All clears the quick status/read choices while preserving project and label rules. The filter button shows an active-rule count. Automation exclusion starts as a removable dashed chip. Search, saved views, sort, and the full combination form retain the existing API contract.
- Compact header usage shows **only provider icons and remaining percentages**. Claude's session stays above weekly in smaller type. Expanded details and accessible labels provide names, windows and resets. Remaining allowance colors match desktop: green above 40%, amber 16–40%, red at or below 15%.
- Reworked Tasks and Projects with clearer hierarchy, full tracker prefixes (including RESEARCH), comfortable cards, and explicit Tasks/Threads actions. Project cards become a single column at 320px so acronyms remain readable.
- Focused conversations have a stable top bar, grouped activity, clearer user/agent separation, and a single rounded bottom composer with attachment and send controls. The composer uses the existing visual viewport handling to follow the keyboard. Draft restore/save is now visible, and restored multiline drafts resize immediately.
- New thread is a full-height form with independent scrolling settings and an anchored first-message/start area. Workspace and agent controls are grouped and numbered. Project, existing workspace, provider, model, effort, permissions, tier, title, draft persistence and creation receipts remain supported.
- Logo menu retains Share to Pocket instructions and the text/URL receiving flow. Shared content appends to an existing draft for review.
- Refined loading, empty, offline, delivery and toast surfaces; retained reduced-motion support and visible keyboard focus. Inputs remain 16px to avoid iPhone focus zoom.

Official logo, provider marks, app icons and backend are unchanged. Vanilla JS, esbuild, existing routes, attachment upload, receipt handling and local storage mechanisms are retained.

## Suggested five-minute iPhone route

1. **Threads (one minute):** inspect the icon-only allowance strip; expand for labels/resets. Remove Exclude: automation, search “keyboard,” clear search, then combine Unread with Working. Open Filters and add a project or label. Remove chips to broaden the view.
2. **Conversation (one minute):** open a thread, expand an activity, type a multiline draft, dismiss the keyboard, return to Threads, reopen and reload. Check that the draft and reading position persist. Tap ＋ to try an attachment against the synthetic demo API.
3. **Menus (30 seconds):** tap ⋮ on a thread; close and long-press the card. Scroll during a long press to check cancellation. Copy a link or rename a synthetic thread.
4. **Tasks and Projects (one minute):** browse a task and its linked conversation. Open Projects, inspect the full POCKET and RESEARCH acronyms, and use a Tasks action to enter the matching filtered list.
5. **New and Share (90 seconds):** tap New; choose project/workspace/provider/model; scroll to effort, permissions and tier. Type a first message, close and reopen to check restoration. Any submitted creation on the common preview is simulated. Finally open the logo menu → Share to Pocket setup and inspect the text/URL Shortcut recipe.

## Validation and evidence

- `npm run build:pwa` passes, including the generated public bundle, service-worker cache identity and embedded plugin assets.
- `npm test`: all 8 isolated domain/bridge tests pass. These use fake servers.
- `test/menu-browser.mjs`, `test/attachments-browser.mjs`, `test/new-thread-browser.mjs`: pass with every mutation mocked. Covers long press, scroll cancellation, current menu state, rename/delete confirmation, uploads/removal/attachment-only send, provider-dependent capabilities, persisted creation drafts and keyboard geometry.
- `node test/sol-ux-browser.mjs`: passes at **390×844 and 320×844** against the parent-supplied common synthetic demo preview. Covers search, removable automation exclusion, combined quick/project filters, allowance ordering/colors, task navigation, full acronyms, restored drafts, simulated keyboard geometry, all creation controls, Share setup and draft handoff. Rejects every non-GET API request. No JS errors, attempted mutations or page horizontal overflow.
- Screenshots are saved under `test-results/sol/`: threads, conversation, menu, projects, new thread and lower creation settings at both widths. These are local review artifacts, excluded from Git.

Re-run the UX checks using `POCKET_TEST_URL=http://127.0.0.1:8902 node test/sol-ux-browser.mjs`. Set `CHROMIUM_PATH` if the cached Chromium path differs. This test expects the shared comparison fixtures; it does not start a server.

## Known limits

Physical iPhone Safari keyboard animation, safe-area behavior, installation and real Apple Shortcut handoff still need device evaluation. Chromium checks simulate the keyboard viewport; they do not replace that evaluation. The parent disables service-worker caching for comparison, so offline shell installation/reload was not revalidated there. Existing cached-content and receipt logic are retained.

Tasks remain read-only. Full attachment display, approvals, changing an existing thread's model, and Open in split continue to depend on full BB. No push notifications were added. Long label combinations wrap instead of being silently truncated. Creation settings require scrolling on a phone while the message and start controls remain anchored.

Only this checkout was edited. No production app, plugins, BB settings, live messages or real threads were changed. No preview server or port share was started. Parent manages preview publication.
