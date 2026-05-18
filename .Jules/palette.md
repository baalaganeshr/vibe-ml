## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-18 - Accessible Static Drag-and-Drop Zones
**Learning:** Implementing semantic keyboard accessibility on visually distinct structural containers (like static drag-and-drop zones) requires avoiding direct click handlers on divs. Standard button tags cannot wrap block-level elements without creating invalid HTML.
**Action:** Use a visually hidden absolute semantic `<button>` with `opacity-0` that calls the underlying action programmatically (e.g. `document.getElementById().click()`), and apply `focus-within` styles to the visual parent to highlight the dropzone when the hidden button receives keyboard focus. Wrap internal text in `pointer-events-none` to ensure it remains selectable.
