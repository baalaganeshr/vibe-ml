## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2025-03-05 - Accessible Clickable Cards
**Learning:** Interactive data visualizations and drop zones require semantic `<button>` elements and `focus-within`/`focus-visible` classes to ensure screen reader compatibility and keyboard navigation without breaking visual layout.
**Action:** Replaced `div` wrappers with `<button>` elements and utilized transparent absolute overlays for structural layouts.
