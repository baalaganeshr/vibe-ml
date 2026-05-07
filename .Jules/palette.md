## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Interactive Data Visualizations
**Learning:** Interactive data visualizations (like Confusion Matrix cells) often incorrectly use clickable `div`s. Using semantic `<button type="button">` with dynamic `aria-label`s and focus states (`focus-visible:ring-2`) significantly improves keyboard and screen reader accessibility. Inner block elements must be converted to `<span>`s with `className="block"` to maintain valid HTML.
**Action:** Always refactor interactive data visualization grids/cells to use native semantic `<button>` elements with proper focus styling and data-contextualized `aria-label`s.
