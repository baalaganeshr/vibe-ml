## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-24 - Accessible Drag-and-Drop Dropzones
**Learning:** Static empty states meant for file uploads are completely inaccessible without keyboard focus or structural semantics, even if they mention "click to select". Standard `div` dropzones trap keyboard users.
**Action:** Implemented a pattern using a visually hidden `<button>` (opacity-0, absolute positioning) layered over the visual content, combined with `focus-within:ring-2` on the parent container. This makes the entire dropzone clickable and focusable without breaking the original design layout. Used `pointer-events-none` on inner text to prevent selection issues.
