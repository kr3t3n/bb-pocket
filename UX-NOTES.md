# BB Pocket UX variant: Opus 5.5

## Rationale

Pocket is a one-hand tool. You use it to check agents, answer them and start work while you are away from a desk. This design puts the most frequent actions near the thumb. It shows agent state without extra taps, and it uses the same visual language on every screen.

The identity stays mint on forest. The official wordmark, icon and provider marks are unchanged. The design adds a darker base, tinted surfaces and one accent colour for every primary action.

## What changed

### Home (Threads, Tasks, Projects)

- The header is one compact row. The logo opens the app menu. The usage counters show provider icons and remaining percentages only. The Claude counter shows the session value above the weekly value in a smaller size. Tap the counters to open a usage sheet with labels, bars and reset times.
- Usage colours match desktop: green above 40%, amber from 16% to 40%, red at 15% or less.
- A large title shows the screen name and the connection state. Tap the state to refresh.
- The search field and the filter chips stay at the top when you scroll.
- The chip row shows removable rules first: **Hide automation**, any label rules and the project. Quick toggles follow: **Unread**, **Running** and **Needs input**. The toggles combine with the sheet filters.
- The filter button shows a badge with the number of active rules.
- Each thread row shows the provider icon with a status ring. Green pulses for running, amber shows needs input and red shows an error. Rows also show an unread dot, a pin, a **Draft** marker and up to two labels.
- The ⋮ button, a long press of 550 ms or a right-click opens the thread menu. A pressed row scales down slightly to confirm the long press. Movement or scrolling cancels it.
- A floating **New thread** button sits above the tab bar. It shrinks to an icon when you scroll down.
- Pull down at the top of a list to refresh. Tap the active tab to scroll to the top.
- Tasks use status glyphs (backlog, to do, in progress, in review, done, canceled), monospace keys and coloured priority. Quick status chips filter the list.
- Projects show the full acronym (for example `RESEARCH`) without truncation. Task projects link to their tasks and threads.

### Sheets

- All menus are bottom sheets with a grabber. Drag the grabber or the header down to close a sheet. Tap the backdrop to close it.
- The thread menu groups actions: read state, pin and rename; split and copy; archive and delete. **Stop agent** shows when you open the menu from inside the thread. Delete still asks for confirmation, and the child-thread checkbox is still required.
- The filter sheet uses segmented controls and pill groups in place of drop-down lists. Each label has an **Any / Only / Hide** control. Saved views appear as chips at the top. The **Apply filters** button stays fixed at the bottom.
- The app menu shows the logo, the connection state, **New thread**, **Share to Pocket setup**, **Remaining usage**, **Refresh workspace** and **Open full BB**.
- **Share to Pocket setup** shows numbered steps, the receiving address and a **Copy** button.

### Conversation

- The header shows the title, a status dot, the project and the provider. The ⋮ button opens the thread menu.
- A strip below the header shows **Agent is working…** with a **Stop** button, a **Needs input** link to BB, or a reconnect warning.
- User messages are right-aligned mint bubbles. Agent messages use the full width with the provider mark. Day separators group the messages.
- Tool activity collapses into one row per group. Tap to expand the steps and their output.
- A typing indicator shows while the agent runs. A **jump to latest** button appears when you scroll up.
- The composer is one rounded field with the attachment button, the text and a round send button. The send button turns mint when there is content. The composer stays on top of the iOS keyboard.
- Attachments show as horizontal chips with name, size and a remove button. Uploads show a progress bar.
- The delivery card under your message shows **Sending…**, **Sent to BB** or **Delivery unconfirmed**, with **Check delivery** and **Dismiss**.
- Swipe from the left edge to go back.

### New thread

- A full-screen sheet with iOS-style grouped rows.
- **Where**: project and workspace use native pickers.
- **Agent**: the provider is a pill group with provider icons. The model uses a native picker. Effort, permissions and service tier are pill groups that show only the values the model supports.
- The first message field and the round **Start thread** button stay on top of the keyboard. A summary line above the field shows the provider and model.
- The draft, the pending receipt, **Check creation** and the duplicate-start protection are unchanged.

### Unchanged behaviour

- The `/api` contract, send receipts, delivery checks, attachment limits, drafts, saved views, offline cache, polling intervals and the share receiving flow are the same as production.
- The static file set is the same, so the plugin bridge can still serve the build.

## Suggested 5-minute test route

1. Open the home screen. Look at the usage counters. Tap them and read the usage sheet. Close it with a downward drag.
2. Remove the **Hide automation** chip. The count goes up. Tap **Running**, then **Unread**. Open the filter sheet, set a label to **Only**, and tap **Apply filters**. Tap **Reset**.
3. Pull down at the top of the list to refresh.
4. Long-press a thread row. Rename the thread, or close the menu. Tap ⋮ on another row.
5. Open a thread. Type a draft, go back and open it again. Attach a file with the paperclip, then remove it. Send a message and watch the delivery card.
6. Open a running thread and look at the **Stop** strip. Swipe from the left edge to go back.
7. Tap **New thread**. Change the provider, effort and permissions. Type a first message and look at the keyboard position.
8. Open **Tasks**. Tap **In progress**. Open a task and a linked thread.
9. Open **Projects** and check the full acronyms. Tap **Tasks** on a project.
10. Tap the logo and open **Share to Pocket setup**.

## Verification

- `npm run build:pwa` builds without errors.
- `npm test`: 8 of 8 unit tests pass.
- `node test/ux-flows.mjs` runs 18 flow checks against the demo API at 390×844. It intercepts every mutation. Covered flows: usage header content and colours, automation exclusion, combined filters, reset, search, menu, long press, rename, draft persistence, attachments, send, delivery, keyboard geometry, new thread, task filters, project acronyms and the share flow.
- `node test/ux-shots.mjs` takes screenshots at 390 px and 320 px. It reports no horizontal overflow and no page errors.

## Known limits

- The original `test/menu-browser.mjs` checks the old menu order. This design groups the menu in a different order, so that test fails until its expected list is updated. `test/new-thread-browser.mjs` uses select boxes for the provider and effort, and this design uses pill groups for them.
- The edge-swipe back gesture can conflict with the Safari back gesture in a browser tab. In the installed Home Screen app there is no conflict.
- Pull to refresh works only at the top of the page. iOS sometimes delays `touchmove` events during momentum scrolling.
- Haptic feedback on long press uses `navigator.vibrate`, which iOS Safari ignores.
- Real iPhone keyboard animation, safe areas and the Shortcut handoff still need a device check.
