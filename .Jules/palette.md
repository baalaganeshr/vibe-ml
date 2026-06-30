## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2025-03-03 - Improved Semantic and Keyboard Accessibility
**Learning:** Using semantic `<button>` wrappers instead of clickable `<div>`s improves screen reader and keyboard accessibility natively.
**Action:** Transformed static clickable divs in Confusion Matrix and FileUploadPrompt into true buttons.
