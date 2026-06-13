## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag and Drop Zones
**Learning:** Static drag-and-drop areas that advertise "click to upload" often lack actual click handlers or keyboard accessibility, creating a frustrating deadzone.
**Action:** Made `FileUploadPrompt` interactive by embedding a visually hidden semantic `<button>` spanning the full container, and styled the parent with `focus-within:ring-2` to provide clear keyboard focus indicators while keeping text elements un-clickable via `pointer-events-none`.
