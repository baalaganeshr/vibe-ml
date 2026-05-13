## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-24 - FileUploadPrompt Accessibility Improvements
**Learning:** Static area elements like drag-and-drop zones require proper semantics and focus states to be accessible via keyboard.
**Action:** Added a visually hidden, absolute positioned semantic `<button>` spanning the `FileUploadPrompt` and styled its parent using `focus-within:ring-2 focus-within:ring-blue-500` to provide a visible focus ring without disrupting the layout.
