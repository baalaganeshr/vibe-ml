## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-27 - Confusion Matrix Accessibility
**Learning:** Interactive data visualization elements, like grid cells in a Confusion Matrix, are often incorrectly implemented as clickable `<div>`s containing other block-level elements. This pattern causes poor keyboard navigability and invalid HTML5 semantics.
**Action:** Replaced `<div>` cells with semantic `<button type="button">` tags. Added visible focus indicators (`focus-visible:ring-2`, `focus-visible:outline-none`, `ring-offset-2`) and descriptive, dynamic `aria-label` attributes to ensure context isn't lost for screen readers. Modified inner block elements to inline `<span>` elements with `block` utility classes to maintain valid structural semantics.
