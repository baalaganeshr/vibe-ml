## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-06-10 - Semantic Accessible Data Visualizations
**Learning:** Interactive data visualization cells (like the Confusion Matrix grid) implemented as clickable `<div>` elements lacked keyboard accessibility and failed HTML validation when converting directly to `<button>` if inner elements remained block-level (`<div>`).
**Action:** Converted interactive grid cells to semantic `<button type="button">` elements, replaced inner `<div>`s with `<span className="block">` for valid HTML structure, and added `aria-label` alongside `focus-visible:ring-2 ring-offset-black ring-offset-2` for keyboard accessibility on dark backgrounds.
