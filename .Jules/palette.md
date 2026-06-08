## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - Interactive Data Visualization Accessibility
**Learning:** Interactive grid cells (like Confusion Matrix components) implemented as `<div>` elements lack proper keyboard navigability and focus states. Furthermore, simply converting them to `<button>` requires converting inner block elements (`<div>`) to inline block elements (`<span className="block">`) to maintain valid HTML.
**Action:** Converted Confusion Matrix grid cells to semantic `<button type="button">` elements, replaced inner `<div>`s with block-styled `<span>`s, and applied `focus-visible` ring styles with `ring-offset-black` for dark mode visibility.
