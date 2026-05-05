## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-05 - Accessible Data Visualizations
**Learning:** Interactive data visualizations (like Confusion Matrix cells) must use semantic `<button>` elements with descriptive, dynamic `aria-label`s (e.g. `aria-label={"View ${count} True Positives"}`). Avoid block-level elements inside these buttons to maintain valid HTML.
**Action:** Use `<button>` with `span`s for inner content, add `focus-visible` styles, and ensure context is passed to screen readers for interactive visual cells.
