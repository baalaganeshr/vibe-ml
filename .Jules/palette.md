## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - FileUploadPrompt accessibility
**Learning:** Static drag-and-drop zones can be made accessible without altering visual layout by embedding a visually hidden semantic button and styling the parent with `focus-within` classes (e.g., `focus-within:ring-2`).
**Action:** Made `FileUploadPrompt` clickable and keyboard accessible using a hidden `<button>` overlay that triggers the global file input.
