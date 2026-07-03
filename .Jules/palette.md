## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-03-05 - Accessible File Upload Prompts
**Learning:** To make static drag-and-drop zones accessible without altering layout, embedding a visually hidden semantic button and styling the parent with focus-within works perfectly while preventing layout shifts.
**Action:** Use absolute visually-hidden buttons with parent focus-within for custom interactive drop zones, ensuring pointer-events-none is on overlapping text.
