## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-23 - UI Accessibility Improvements
**Learning:** Custom interactive elements lacked explicit `type="button"` and visible focus rings, hindering keyboard navigability, and some clickable areas improperly used `<div>` elements. Static drag-and-drop zones were not accessible.
**Action:** Converted `<div>` elements like Confusion Matrix cells to semantic `<button>`s, updating internal block-levels to `<span>`s with `block` styling. Added explicit `type="button"` and `focus-visible:ring-2 focus-visible:outline-none` across modal close buttons, download actions, and tabs. Enhanced `FileUploadPrompt` with a visually hidden accessible button and `focus-within` ring, preserving selectable text with `pointer-events-none`.
