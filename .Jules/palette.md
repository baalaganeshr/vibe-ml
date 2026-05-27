## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-15 - Interactive File Upload Prompts
**Learning:** Static drag-and-drop zones need keyboard accessibility without altering visual layout.
**Action:** Embedded a visually hidden semantic `<button>` to handle clicks and keyboard events, styled the parent with `focus-within` classes, and triggered the global file input programmatically to avoid multiple input conflicts.
