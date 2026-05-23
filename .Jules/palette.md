## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Wrapping a static drag-and-drop zone with a generic `div onClick` creates an inaccessible anti-pattern. However, `button` elements cannot contain block-level children (like `div` or `h2`), making it difficult to convert complex visual drop zones into semantic buttons directly.
**Action:** Used an absolute positioned `opacity-0` semantic `<button>` spanning the container, coupled with `focus-within:ring-2` on the parent and `pointer-events-none` on the text wrapper. Triggered a global file input via `document.getElementById()`, cleanly satisfying both a11y and HTML validity.
