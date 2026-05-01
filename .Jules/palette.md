## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-01 - Confusion Matrix Accessibility Enhancements
**Learning:** Interactive data visualization elements like grid cells in the Confusion Matrix must be semantic and fully accessible.
**Action:** Refactored Confusion Matrix grid cells from generic `<div>` elements to semantic `<button type="button">` tags, applied proper ARIA labels containing dynamic data values (e.g. `aria-label="View ${count} True Positives"`), and added keyboard focus states (`focus-visible:ring-2 focus-visible:outline-none ring-offset-black`).
