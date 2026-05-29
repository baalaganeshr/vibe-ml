## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-24 - Semantic Accessible Data Visualizations
**Learning:** Interactive data visualization cells (like Confusion Matrix grid cells) implemented as `<div>` lack keyboard accessibility. When converting them to semantic `<button>` elements to enable focus states and keyboard navigation, block-level children (like `<div>`) must be converted to `<span>` with `block` styling to maintain valid HTML. Additionally, `ring-offset-black ring-offset-2` ensures focus rings remain visible against dark background contexts.
**Action:** Always implement interactive visual grid cells as `<button>` elements, avoid nesting block-level elements inside buttons, and explicitly manage focus ring contrast using offsets in dark mode.
