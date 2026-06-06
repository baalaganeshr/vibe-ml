## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Static drag-and-drop visual zones lack keyboard navigability and semantic structure if implemented as simple divs.
**Action:** Embed a visually hidden semantic `<button>` overlaying the area, and style the parent container with `focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent` to expose the focus state, triggering a hidden global file input on click.
