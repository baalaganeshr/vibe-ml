## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-11 - Interactive Data Visualization Semantics
**Learning:** Interactive data visualizations (like Confusion Matrix cells) are often implemented as clickable `div` elements, breaking keyboard accessibility and screen reader context. Furthermore, providing static ARIA labels on dynamic elements removes context. Using semantic `<button>` elements with correctly interpolated ARIA labels and avoiding nested block-level elements (`<div>`) within buttons ensures standards-compliant and accessible components.
**Action:** Always convert clickable data visualization cells into semantic `<button>` elements, use dynamic `aria-label`s to explicitly read data values, avoid nesting `<div>` inside `<button>` (use `<span>` with block styling instead), and provide clear visible focus rings.
