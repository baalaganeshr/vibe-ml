## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-27 - Confusion Matrix Accessibility and Semantic HTML
**Learning:** Interactive data visualizations (like grid cells in the Confusion Matrix) must be semantic `<button>` elements for accessibility, rather than clickable `<div>`s, which lack inherent keyboard navigability and screen reader support.
**Action:** Replaced clickable `<div>` elements in the Confusion Matrix grid (`components/ResultsPanel.tsx`) with `<button>` elements, ensuring they include `type="button"`, focus states (`focus-visible:ring-2 focus-visible:outline-none ring-offset-black`), and explicitly descriptive `aria-label` attributes to maintain context.
