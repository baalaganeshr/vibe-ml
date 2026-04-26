## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-26 - Confusion Matrix Semantic Grid Cells
**Learning:** Interactive data visualizations (like grid cells in a Confusion Matrix) must be implemented as semantic `<button>` elements instead of clickable `div`s. Screen readers otherwise miss the interactive context. Furthermore, using `div` inside a `button` is invalid HTML; inline elements like `span` should be used instead.
**Action:** Updated Confusion Matrix cells in `ResultsPanel` to be `button` elements, replaced inner `div`s with `span`s containing `block` classes, added descriptive `aria-label`s featuring dynamic data values, and implemented `focus-visible:ring-2` for proper keyboard navigation.
