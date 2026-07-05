## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-05-24 - Accessible Drag-and-Drop Overlay
**Learning:** Making a static visual drag-and-drop zone accessible requires careful layering. Standard actions like hover or focus might fail if the interactive element isn't properly exposed.
**Action:** Implemented a visually hidden, full-cover semantic `<button>` inside a relative container. Applied `focus-within` styles on the parent container to highlight it when the hidden button receives focus, and wrapped inner visual content with `pointer-events-none` to prevent event blocking.
