# Pocket UX notes — Grok

A phone workspace, not a shrunken sidebar. Official Pocket wordmark and mint stay. The chrome around them is a dark ink surface, with mint reserved for the thing you can tap next: the selected tab, your own messages, and Start / New thread.

## What changed

- Header usage is icons and remaining percentages only. Claude stacks the current session above the weekly number, both slightly smaller than the single-provider figures. Green is remaining above 40%, amber 16–40%, red 15% or below. Names, “remaining”, session, weekly, and plan text show only in the expanded panel and in the pill’s accessible name.
- Threads are cards with a status rail, unread weight, pin, provider mark, and a 44px overflow button. Long-press still opens the same menu.
- Search, removable chips, and a filter sheet keep the default **Exclude: automation** and can combine project, status, unread, sort, and include/exclude labels. A dot on the filter button marks a non-default set. Named views are unchanged.
- **New thread** sits in the title row so it does not cover cards. The sheet still chooses project, workspace, provider, model, effort, permissions, and service tier, with the first message pinned above the keyboard.
- Conversation is a fixed column: back, title, paged history, and a composer dock. Your messages are mint; the agent writes on the page. Drafts, attachments, and delivery state stay.
- Tasks lead with the full key (`POCKET-12`). Projects lead with the full task-project acronym (`POCKET`, `WEB`, `RESEARCH`). BB projects without a prefix show a two-letter mark.
- Bottom navigation is a floating thumb bar. It hides while the keyboard is open. Pull down from the top of a list to refresh.
- Logo menu still holds New thread, Share to Pocket setup, refresh, and Open full BB.

## Five-minute test

1. Threads: confirm three usage pills (icon + %). Claude shows two stacked percentages, session on top, with no words in the row. Tap the row and check session above weekly, colors, and reset times.
2. Remove **Exclude: automation**. Open Filters, set a status and include one label, apply, and remove those chips one at a time.
3. Open a thread. Type a draft, attach a file with ＋, and confirm the composer stays above the keyboard. Long-press a row on the way back and use the ⋮ menu.
4. Tasks: read a full key, open the task, then Projects and open Tasks from `RESEARCH`.
5. New thread: change project, workspace, provider, model, and effort. Close it and reopen to see the draft. At 320px wide, check that nothing scrolls sideways.

## Known limits

- Same product limits as Pocket: tasks are read-only, model changes and approval forms stay in full BB, and search is title, ID, and labels.
- The demo server sends `Cache-Control: no-store`. The existing shell service worker then comes up with an empty cache, so the stock browser test’s offline reload fails here (`ERR_INTERNET_DISCONNECTED`). Online reload, drafts, and the mocked menu, attachment, and new-thread suites pass.
- Real iPhone keyboard animation and the Apple Shortcut share handoff still need a device.
- BB projects in the demo have no prefix, so those cards use the first two letters of the name. Task projects show the full acronym.
