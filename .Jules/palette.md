## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - Accessible Global File Upload Trigger
**Learning:** Making static drag-and-drop zones accessible required embedding a visually hidden semantic `<button>` and applying `focus-within:ring-2` to the parent wrapper, allowing keyboard access without altering the visual layout.
**Action:** Added global ID to the hidden input in `ChatInput.tsx` to allow programmatic triggering from the new accessible button overlay in `FileUploadPrompt.tsx`.
