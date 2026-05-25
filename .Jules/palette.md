## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-25 - Interactive Data Visualization Accessibility
**Learning:** Interactive data visualization cells (like Confusion Matrix grids) are often implemented as clickable divs which breaks keyboard navigability, and when converted to `<button>`, they cannot contain block-level `<div>` children without violating HTML semantics.
**Action:** Converted Confusion Matrix grid cells to semantic `<button type="button">` elements, replaced internal `<div>`s with `<span className="block">`, and applied `focus-visible:ring-2 ring-offset-black ring-offset-2` to maintain focus ring visibility against dark backgrounds. Also ensured TabButtons and custom download buttons explicitly use `type="button"` with visible focus states.
