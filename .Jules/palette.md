## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - Interactive Data Visualization Accessibility
**Learning:** Interactive data visualization cells (like Confusion Matrix grids) built with div+onClick cause accessibility issues. They lack native focus states and screen reader roles.
**Action:** Always use semantic <button> elements for interactive data cells, converting inner block elements to inline blocks, and ensure focus rings are visible against dark backgrounds using ring-offset.
