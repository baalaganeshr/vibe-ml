## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2025-03-05 - Accessible Data Visualization Cells
**Learning:** Interactive data visualization cells (like Confusion Matrix grids) are often implemented as clickable `<div>` elements, making them inaccessible to keyboard users. When converting them to `<button>` elements, internal block-level children (like `<div>`) must be converted to `<span>` with `block` styling to maintain valid HTML. Additionally, `focus-visible` states need specific `ring-offset-black` for visibility against dark backgrounds.
**Action:** Always implement clickable grid/chart cells as semantic `<button>` elements, use `<span>` for internal formatting, and explicitly manage focus ring offsets for dark mode visibility.
