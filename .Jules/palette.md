## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - Accessible Confusion Matrix Cells
**Learning:** Interactive data visualization cells (like Confusion Matrix grid cells) implemented as clickable divs lack keyboard accessibility and violate HTML semantics when converted naively.
**Action:** Converted cells to semantic `<button type="button">` elements, replaced inner `<div>`s with block-styled `<span>`s, and applied `focus-visible:ring-2 ring-offset-black ring-offset-2` to maintain focus visibility against dark backgrounds.
