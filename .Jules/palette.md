## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-15 - Accessible Static Drag-and-Drop Zones
**Learning:** Implementing accessibility on static area elements like drag-and-drop zones (`FileUploadPrompt`) without altering layout requires a visually hidden, absolute semantic button (`<button opacity-0>`). The parent container handles visual feedback using `focus-within` classes (e.g., `focus-within:ring-2`).
**Action:** The hidden button uses an `onClick` prop that queries and clicks the unified global file input to avoid complex ref chains.
