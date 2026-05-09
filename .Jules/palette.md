## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-26 - Confusion Matrix A11y Improvement
**Learning:** Interactive data visualizations like the Confusion Matrix grid cells must be implemented as semantic `<button>` elements rather than clickable divs. They should utilize `ring-offset-black ring-offset-2` alongside `focus-visible` classes to maintain focus ring visibility against dark backgrounds. Also, `aria-label` entirely overrides an element's inner text, so dynamic data values must be included in the label (e.g. `aria-label="View ${count} True Negatives"`).
**Action:** Replaced div elements in the Confusion Matrix with buttons, added dynamic aria-labels, improved keyboard focus states, and converted nested divs to spans for valid HTML5.
