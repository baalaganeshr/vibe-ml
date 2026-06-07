## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-06-07 - Accessible File Upload Prompts
**Learning:** Static "drag and drop" zones often lack keyboard accessibility. Simulating clicks via `document.getElementById` and using a visually hidden button over the area improves accessibility without changing the layout.
**Action:** Added a hidden semantic `<button>` to `FileUploadPrompt.tsx` that triggers the hidden file input in `ChatInput.tsx`. Used `focus-within` on the parent to ensure visual focus rings appear during keyboard navigation.
