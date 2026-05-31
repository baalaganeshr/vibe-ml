## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-31 - Semantic Accessibility Enhancements
**Learning:** Static drop zones and visualization cells need native keyboard accessibility to support full user workflows.
**Action:** Added a visually hidden semantic button inside `FileUploadPrompt` with `focus-within` styling, mapped it to a global file input ID, and converted clickable `<div>` cells in the ResultsPanel's Confusion Matrix to semantic `<button>` elements with proper focus rings and inline child elements.
