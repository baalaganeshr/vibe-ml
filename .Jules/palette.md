## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-05-15 - Semantic Elements and Accessibility
**Learning:** Clickable UI elements must use semantic `<button>` tags with explicit `type="button"` and `focus-visible` styling rather than `<div>` elements to guarantee keyboard navigability, prevent default form actions, and satisfy WCAG focus visibility standards.
**Action:** Converted custom `div` cells (e.g., in Confusion Matrix), suggestion chips, and static upload prompts into semantic buttons with appropriate `ring` and `ring-offset` classes for high-contrast focus states across dark themes.
