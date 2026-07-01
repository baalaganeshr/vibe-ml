## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - File Upload Prompt Accessibility
**Learning:** Static visual elements that imply interaction (like "click to upload" zones) need semantic interactive elements for screen readers and keyboard users.
**Action:** Used an absolute, opacity-0 semantic `<button>` overlaying the drop zone, with a `focus-within:ring-2 focus-within:ring-blue-500` on the parent container to provide an accessible, non-disruptive keyboard interaction model for file uploads.
