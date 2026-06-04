## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-09 - UI Improvements for Accessibility
**Learning:** Interactive elements like grid cells and modal buttons were lacking explicit button types and focus states, and the file upload prompt was not accessible via keyboard.
**Action:** Converted clickable divs to semantic `<button>` elements with `focus-visible` rings and `ring-offset`, added `type="button"` to all generic buttons to prevent form submissions, and implemented an invisible button overlay for the FileUploadPrompt to support keyboard navigation.
