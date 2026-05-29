## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-12-08 - Accessible File Upload Prompts
**Learning:** Drag-and-drop zones often lack native keyboard accessibility. Wrapping them or overlaying them with a visually hidden semantic `<button>` enables keyboard interaction.
**Action:** Added an `opacity-0` button overlay in `FileUploadPrompt` with `focus-within` styling on the parent container, and triggered the file input via `document.getElementById('global-file-upload-input')?.click()`.
