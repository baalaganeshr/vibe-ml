## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2025-02-18 - Accessibility Improvements for Results and Upload
**Learning:** The FileUploadPrompt was completely inaccessible via keyboard, and ResultsPanel interactive elements (confusion matrix cells) used divs incorrectly without focus rings.
**Action:** Wrapped the file drop zone in a hidden semantic button with focus-within ring. Refactored interactive data visualization cells to valid semantic buttons with explicit focus-visible states and ring-offsets.
