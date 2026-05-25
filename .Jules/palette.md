## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-25 - Accessible File Upload Prompts
**Learning:** Static drag-and-drop zones like `FileUploadPrompt` are not accessible by default and require a semantic button to be keyboard navigable.
**Action:** Embedded a visually hidden semantic `<button>` within the upload prompt, utilizing `focus-within` on the parent for visual focus rings, and mapped its click to the specific file input using `document.getElementById`. Restricted inner text selection with `pointer-events-none`.
