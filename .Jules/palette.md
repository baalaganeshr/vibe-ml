## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessibility Improvements for Interactive Components
**Learning:** Static visual elements like drag-and-drop zones (`FileUploadPrompt`) must be made keyboard-navigable by embedding a visually hidden semantic `<button>` and applying `focus-within` styles to the parent container. Additionally, data visualization cells (like `ResultsPanel` Confusion Matrix elements) must be semantic `<button>` elements, not clickable `<div>`s, with inner block-level elements converted to inline `<span>` elements to maintain valid HTML while ensuring screen reader and keyboard accessibility via `focus-visible` styling.
**Action:** Transformed `FileUploadPrompt` and `ResultsPanel` confusion matrix cells into accessible, keyboard-focusable UI components.
