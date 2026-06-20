## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-06-20 - Accessible Interactive Data Visualizations
**Learning:** Interactive data visualization cells (like a Confusion Matrix) must be semantic `<button>` elements for accessibility, and require explicit `focus-visible` styles with `ring-offset-black` to remain visible against dark backgrounds.
**Action:** Converted the Confusion Matrix `div` grid cells to `<button>` elements with ARIA labels and custom colored focus rings.
