## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-18 - Semantic Buttons for Interactive Grids
**Learning:** Interactive data visualization cells (like Confusion Matrix grid cells) built as `div` elements are inaccessible via keyboard and screen readers, and require explicit `type="button"` and focus styling.
**Action:** Always implement interactive grid or table cells as semantic `<button>` elements, ensuring internal block-level elements are converted to `<span>` to maintain valid HTML, and adding `focus-visible:ring-2` with appropriate offset for dark backgrounds.
