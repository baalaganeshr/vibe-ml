## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-24 - Accessibility and Interactive Elements Improvements
**Learning:** Clickable UI elements like drag-and-drop zones and confusion matrix cells needed semantic `<button>` roles and focus rings for accessibility. `<button>` elements cannot contain block-level children like `<div>`.
**Action:** Added a visually hidden overlay button to `FileUploadPrompt`, converted confusion matrix grid cells to `<button>` elements using inline `<span>` elements with `block` display, and added explicit `type="button"` and `focus-visible` styling to custom interactive buttons.
