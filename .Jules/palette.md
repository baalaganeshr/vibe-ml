## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessibility of Interactive Data Visualizations
**Learning:** Interactive data visualizations (like Confusion Matrix grid cells) must be implemented with semantic `<button type="button">` elements rather than clickable `div`s. It's also critical to ensure that inner elements within buttons use inline tags like `<span>` (rather than block-level tags like `<div>`) to maintain valid HTML5 semantics, and provide dynamic `aria-label` attributes to preserve data context for screen reader users.
**Action:** Updated custom Tab Navigation, Download actions, and Confusion Matrix cells to use semantic `<button>` tags with explicit `type="button"`, proper focus visibility (`focus-visible:ring-2`), and dynamic ARIA labels.
