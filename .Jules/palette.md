## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-05-24 - Accessibility Enhancements
**Learning:** Semantic elements like `<button>` must be used instead of clickable `<div>`s for proper keyboard navigation and screen reader support. Explicit `type="button"` prevents unintended form submissions.
**Action:** Converted Confusion Matrix cells and Tab buttons to semantic `<button type="button">` with `focus-visible` styling. Made the empty state file upload area keyboard accessible.
