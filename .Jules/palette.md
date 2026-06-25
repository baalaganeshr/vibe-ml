## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Using `focus-within` on a parent container along with a visually hidden absolute `<button>` creates a fully accessible, clickable area for drop zones without altering their visual layout or semantics.
**Action:** Added `focus-within:ring-2` to `FileUploadPrompt`'s container and embedded an `opacity-0` button overlay to allow keyboard navigation and click interactions, utilizing `pointer-events-none` on children to ensure reliable click detection.
