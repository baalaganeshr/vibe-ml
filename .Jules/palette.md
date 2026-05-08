## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-05-08 - ResultsPanel Confusion Matrix Accessibility
**Learning:** Using `div` elements for interactive elements like the Confusion Matrix cells reduces accessibility and context for screen readers.
**Action:** Replaced `div` cells with semantic `<button>` elements, applied correct green/red styling for success/failure metrics, and added proper `type="button"`, dynamic `aria-label`s, and `focus-visible` accessibility classes.
