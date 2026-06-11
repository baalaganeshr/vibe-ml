## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-06-11 - Semantic Interactive Visualizations
**Learning:** Interactive data visualization cells, such as Confusion Matrix grids, need to use semantic `<button>` elements to maintain keyboard accessibility. Also, buttons cannot contain block-level elements like `<div>`, requiring inline elements like `<span>` with `block` utility classes.
**Action:** Replaced clickable `<div>` elements with `<button type="button">` in the ResultsPanel's Confusion Matrix, converted inner `<div>`s to `<span className="block">`, and applied `focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black` for proper visual focus states against dark backgrounds.
