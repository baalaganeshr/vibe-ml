## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-10-24 - Accessible Data Visualization Cells
**Learning:** Interactive data visualization cells (like Confusion Matrix grids) need to be semantic `<button>` elements with distinct focus rings against dark backgrounds (`ring-offset-black`).
**Action:** When implementing custom interactive grids, always use `<button>` instead of `<div>` and apply dark-mode optimized focus visible states.
