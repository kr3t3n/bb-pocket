# Pocket · Astra

Design author: **6-Astra**. A working frontend prototype in this isolated checkout.

## Direction

Pocket should feel like a small, composed workspace: deep ink, soft mint, warm white type, clear cards, and a navigation dock within thumb reach. The official Pocket logo, app icons, and provider icons are preserved. No new framework, external fonts, or network assets were introduced.

## What changed

- A floating bottom dock keeps Threads, Tasks, Projects, and New available from every collection. New is a distinct mint action rather than another small control at the top of a long list.
- Thread cards separate project and recency, title, and working state. Unread threads receive both a dot and stronger treatment. Provider icons, pinned state, and locally saved draft indicators make the list useful before opening a conversation.
- Quick filters support All, Unread, Running, and Needs input; they combine with project and label rules. All clears the quick status/read constraints, retaining project and label filters. Default automation exclusion remains an explicit removable chip. The full filter sheet retains sorting, combined include/exclude labels, and saved views.
- Search and filter changes immediately show loading placeholders instead of leaving results from a previous query looking current.
- Compact usage contains **only provider icons and remaining percentages**. Claude's smaller session number is above weekly. Full provider/window names remain in accessible descriptions and the expandable detail. Colors remain green above 40%, amber at 16–40%, red at 15% or below.
- Tasks show their complete key and project acronym/name. Project cards display full acronyms without truncation and offer spacious Tasks/Threads navigation.
- Conversations use a restrained reading surface and a distinct bottom composer. Draft status is explicit, restored multiline drafts expand, and attachment controls retain upload progress, removal, and persistence. The existing visual-viewport keyboard handling is preserved.
- New thread groups project/workspace and agent configuration into two numbered sections. Provider, model, effort, permissions, and service tier remain live capability-driven controls. The first message and Start action stay in a bottom composer while settings scroll. Drafts and uncertain-creation receipts are preserved.
- Overflow and long-press menus, task details, Share to Pocket instructions, and receiving text/URLs remain functional. Search uses 16px type to avoid iPhone focus zoom.

## Five-minute test route

Use the parent's **synthetic demo preview** for this checkout.

1. **0:00–1:00 — Find work.** Search for “keyboard.” Clear search. Remove Exclude: automation and see the additional threads. Combine Unread with a project in Filters. Reset, then try Running. Tap usage to inspect full reset details.
2. **1:00–2:00 — Resume a conversation.** Open a thread, expand activity, type a multiline draft, and reload. Check the draft survives. Focus the composer with the iPhone keyboard. Try attaching and removing a file in the synthetic preview. Return and notice the Draft marker.
3. **2:00–3:00 — Organize.** Try the row overflow and long press. Open Tasks and a task detail. Visit Projects, inspect the complete acronyms, and use a project's Tasks/Threads buttons.
4. **3:00–4:00 — Start something.** Tap New. Change project, workspace, provider, model, effort, permissions, and service tier where supported. Enter a first message and title, close, and reopen to confirm persistence. Creation may be exercised in the synthetic preview; automated creation tests intercept the request entirely.
5. **4:00–5:00 — Share and stress.** Open the Pocket logo menu → Share to Pocket setup. Read the text/URL Shortcut steps. Try a narrow viewport, long titles, and scrolling while the dock remains available.

## Verification

- `npm run build:pwa` — passed; generated public assets and embedded asset bundle updated.
- `npm test` — all **8** isolated unit/bridge tests passed; upstreams are fake.
- `POCKET_TEST_URL=http://127.0.0.1:8903 node test/menu-browser.mjs` — passed; all APIs mocked, including pin/rename/delete, long press and scroll cancellation.
- `POCKET_TEST_URL=http://127.0.0.1:8903 node test/attachments-browser.mjs` — passed; upload, persisted attachments, removal and attachment-only send all mocked.
- `POCKET_TEST_URL=http://127.0.0.1:8903 node test/new-thread-browser.mjs` — passed; dependent configuration, retained draft, intercepted creation payload, and keyboard geometry.
- `node design/astra/verify.mjs` — passed against the parent's synthetic preview at **390×844 and 320×844**. Exercises search, exclusions, combined filters, menus, task detail, full project acronym, conversation/new-thread drafts, configuration, Share instructions and share-to-draft reception. Validates both composers with simulated visual viewport height/offset. **Zero JavaScript errors, zero document horizontal overflow, zero write requests.** Compact usage content and Claude ordering asserted.
- `git diff --check` — passed.

Screenshots are in `design/astra/`: Threads, Tasks, Projects, Conversation, and New thread at both widths, plus the thread menu and Share instructions at 390px. They contain only synthetic fixture data.

## Known limits

- Real iPhone Safari keyboard animation, native file picker, install flow, and the actual Apple Shortcuts handoff still need device evaluation. Chromium viewport simulation is not a replacement for that check.
- The shared preview deliberately disables service-worker caching; offline installation/reload was not revalidated here. Existing offline storage and service-worker behavior are retained.
- Existing product limits remain: read-only Tasks, text/URL Shortcut sharing, and full BB for approval forms, complete tool output, and changing the model of an existing thread.
- Default compact usage is tuned for the three supplied providers. Additional providers may require a wider/scrolling rail in a future production iteration.
- No backend contract changes, live sends, real thread creation, production edits, plugin reloads, port exposure, pushes, or merges were performed.
