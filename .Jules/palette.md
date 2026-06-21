## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## $(date +%Y-%m-%d) - Accessibility & Semantic HTML Improvements
**Learning:** All interactive visual components (like confusion matrix cells) and custom interactive elements (like modal close buttons, download buttons) should be semantic `<button>` elements with `type="button"` and visible focus states (`focus-visible`).
**Action:** Replaced `<div onClick={...}>` elements with `<button type="button">` in `ResultsPanel.tsx`, converted internal block-level children to `inline-block` or `span`s with `block` classes, and ensured `type="button"` is applied to all custom buttons across the app.
