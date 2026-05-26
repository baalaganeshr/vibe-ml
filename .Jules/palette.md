## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - FileUploadPrompt Accessibility Improvements
**Learning:** The static drag-and-drop zone lacked keyboard accessibility and native click handling without triggering multiple file inputs.
**Action:** Embedded a visually hidden semantic button styled with focus-within classes and programmatically triggered the global file input to avoid React anti-patterns.
