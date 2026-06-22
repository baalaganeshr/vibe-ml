## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-25 - Improved interactive elements accessibility
**Learning:** Many custom interactive UI components like Confusion Matrix cells or static dropzones lacked native keyboard support. Converting `div`s to semantic `<button>`s requires `block` layout handling, while hidden trigger overlays need `focus-within` on parent wrappers.
**Action:** Updated `ResultsPanel` confusion matrix cells and tab buttons to accessible button types. Fixed `FileUploadPrompt` with an invisible semantic button overlay linked to a global file input in `ChatInput`.
