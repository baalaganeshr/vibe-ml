## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Interactive Data Visualizations
**Learning:** Interactive data visualization cells (like the Confusion Matrix grid) implemented as clickable `<div>`s lack keyboard focus and semantic meaning.
**Action:** Converted data viz grid cells into `<button>` elements, replaced internal `<div>`s with block-styled `<span>`s for valid HTML, and applied dark-mode aware `focus-visible` ring offsets.
