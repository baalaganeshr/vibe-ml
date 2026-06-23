## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessibility and Semantic UI Enhancements
**Learning:** Many interactive elements like the confusion matrix cells and upload prompts were built with non-semantic `<div>`s relying solely on `onClick`, and custom buttons lacked appropriate `type="button"` and keyboard focus styling, violating accessibility best practices.
**Action:** Converted clickable `<div>` elements in `ResultsPanel` and `FileUploadPrompt` to semantic `<button>` elements with `focus-visible` styles. Added explicit `type="button"` to all standalone action buttons (tabs, modals, downloads) to prevent unintended form submissions and improve keyboard navigation visibility using `ring-2` focus outlines.
