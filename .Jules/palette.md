## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-18 - Semantic Accessibility for Interactive Grid Visualizations
**Learning:** Interactive data visualization cells (like Confusion Matrix grid cells) must be implemented as semantic `<button>` elements, not clickable `<div>`s, and require explicit focus management (`ring-offset-black ring-offset-2` with `focus-visible`) to maintain focus ring visibility against dark backgrounds.
**Action:** When converting clickable `<div>` containers into semantic `<button>` elements, ensure internal block-level elements (`<div>`) are converted to inline elements (`<span>`) with block styling (`className="block"`) to maintain valid HTML, as `<button>` elements cannot contain block-level children.
