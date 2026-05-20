## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - Accessible Drag-and-Drop Zones
**Learning:** Static drag-and-drop zones (`FileUploadPrompt`) must be accessible to keyboard users without altering layout or using incorrect semantic elements like clickable divs.
**Action:** Embedded a visually hidden semantic button and styled the parent with `focus-within` classes (`focus-within:ring-2`) to show focus state. Used `document.getElementById` to trigger the actual file input.
