## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-11 - ResultsPanel and FileUploadPrompt Accessibility Improvements
**Learning:** Interactive areas like the confusion matrix and file upload prompt were inaccessible via keyboard and screen readers due to missing semantic elements and focus states.
**Action:** Replaced `<div>`s with `<button type="button">` elements in the Confusion Matrix, added proper `focus-visible` styling with `ring-offset-black`, configured dynamic `aria-label`s, and implemented an 'Invisible UX' visually hidden semantic `<button>` wrapped with `focus-within` for the static `FileUploadPrompt` area.
