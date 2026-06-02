## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Semantic Buttons for Data Vis Cells
**Learning:** Interactive data visualization cells (like Confusion Matrix grids) need to be semantic `<button>` elements for keyboard navigation. However, `<button>` tags cannot contain block-level children (like `<div>`), which can break validation or styling.
**Action:** Converted `<div>` cells to `<button>` with `focus-visible` rings and `ring-offset-black`, and replaced internal `<div>` elements with `<span className="block">` to maintain visual layout while writing valid HTML.
