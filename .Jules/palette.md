## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-06-18 - Improve Semantic Buttons
**Learning:** Semantic `<button>` elements with correct types and focus-visible outlines are necessary for keyboard accessibility instead of `<div>`s with onClick handlers.
**Action:** Added semantic `type="button"` and focus styles to interactive components like suggestion chips and results table cells. Used absolute invisible button overlays for file upload prompts.
