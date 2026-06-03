## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-06-03 - Accessible Interactive Empty States
**Learning:** Static visual elements that imply interactivity (like "click to upload" empty states) must be backed by true interactive components. Using a visually hidden semantic `<button>` overlay with `focus-within` on the parent enables keyboard navigation and explicit click areas without altering the existing visual layout.
**Action:** Implemented a full-size hidden button overlay on `FileUploadPrompt` that programmatically triggers the main hidden file input, pairing it with `pointer-events-none` on content to avoid click deadzones.
