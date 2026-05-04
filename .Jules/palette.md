## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Interactive Data Visualization Accessibility
**Learning:** Complex interactive data visualizations like Confusion Matrix cells were implemented using clickable `<div>` elements instead of semantic buttons. This caused them to lack keyboard navigability and native screen reader support. Dynamic `aria-label` attributes combined with inner `<span>` text were also crucial to provide full context to screen readers, overriding the inner elements appropriately.
**Action:** Replaced interactive `<div>` elements with `<button type="button">`, added `focus-visible:ring-2` focus states, structured inner text with semantic `<span>` tags rather than block `<div>`s, and implemented dynamic `aria-label` attributes reflecting data values. Applied these patterns universally to secondary buttons like Modal closes.
