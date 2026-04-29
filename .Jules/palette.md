## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-29 - Accessibility and Semantic UI
**Learning:** Interactive data visualizations (like Confusion Matrix cells) and modal controls must use semantic `<button>` elements instead of `<div>`s to ensure keyboard navigation, focus management, and screen reader support.
**Action:** Replaced clickable `<div>`s with `<button type="button">`, added `focus-visible:ring-2 focus-visible:outline-none` across all interactive elements, and replaced non-semantic child `<div>`s with inline `<span>` elements within buttons.
