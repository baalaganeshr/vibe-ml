## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-21 - Accessible Drag-and-Drop Zones
**Learning:** Static drag-and-drop zones lacked keyboard accessibility without altering the visual layout.
**Action:** Embedded a visually hidden semantic `<button>` with absolute positioning and added `focus-within` styling to the parent container to allow keyboard users to trigger file uploads programmatically.
