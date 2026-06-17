## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Static drop zones can be inaccessible to keyboard users.
**Action:** Made `FileUploadPrompt` keyboard accessible by adding a visually hidden semantic `<button>` overlay and styling the parent with `focus-within` classes to provide clear visual focus indicators. Used programmatic clicking (`document.getElementById()`) to trigger the actual file input without complex prop drilling.
