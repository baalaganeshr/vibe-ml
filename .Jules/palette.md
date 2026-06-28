## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-18 - Accessibility Enhancements for Interactive Elements
**Learning:** Converting static clickable div elements to semantic button elements requires converting internal div elements to span elements with block display to maintain valid HTML. Visually hidden button overlays need focus-within styles on their parent containers for proper keyboard navigation visibility.
**Action:** Updated FileUploadPrompt with a visually hidden button overlay and focus-within styles, and refactored ResultsPanel TabButtons and Confusion Matrix cells to be semantic buttons with focus-visible rings and valid span structures.
