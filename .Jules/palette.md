## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Static Drop Zone Accessibility
**Learning:** Static visual elements like drag-and-drop boxes are inaccessible to keyboard users and often misleading if they say "click to select" without an actual click handler.
**Action:** Embedded a visually hidden semantic `<button>` that spans the container, styled the parent with `focus-within` classes, and applied `pointer-events-none` to inner content to create a fully accessible, clickable area without altering layout.
