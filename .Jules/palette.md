## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-19 - Accessible Dropzone Focus
**Learning:** Static dropzones can be made accessible by embedding a visually hidden semantic button and styling the parent with `focus-within`.
**Action:** Applied `focus-within:ring-2` and an invisible button to FileUploadPrompt.
