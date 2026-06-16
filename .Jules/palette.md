## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Static drag-and-drop zones (`FileUploadPrompt`) must be accessible via keyboard without altering visual layout drastically.
**Action:** Embedded a visually hidden semantic `<button>` spanning the container, styled the parent with `focus-within:ring-2`, and restricted text wrappers with `pointer-events-none` to prevent text selection interference.
