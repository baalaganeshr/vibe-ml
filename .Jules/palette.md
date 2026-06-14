## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-10-24 - FileUploadPrompt Accessibility
**Learning:** Static elements described as "clickable" (like the drag-and-drop upload zone) often lack semantic focusability, making them completely inaccessible to keyboard and screen reader users.
**Action:** Embedded a visually hidden semantic `<button>` with `absolute inset-0` over the drop zone, wrapped the visual content in `pointer-events-none`, and added `focus-within:ring-2` to the parent to provide robust keyboard navigation without altering the visual design.
