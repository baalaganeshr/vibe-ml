## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Static drag-and-drop zones like `FileUploadPrompt` lacked keyboard accessibility and interactive semantics.
**Action:** Embedded a visually hidden semantic `<button>` overlay and applied `focus-within:ring-2` to the parent container to maintain visual layout while enabling programmatic file upload triggers and keyboard navigation.
