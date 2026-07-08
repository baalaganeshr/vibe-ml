## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-24 - Accessibility and Semantic HTML Improvements
**Learning:** Custom interactive elements (like drag-and-drop zones or data viz cells) must use semantic buttons for keyboard accessibility, and visually hidden buttons require `focus-within` on parent containers to display focus rings properly.
**Action:** Converted Confusion Matrix cells in `ResultsPanel` to semantic `<button>`s with explicit focus rings, and added a visually hidden semantic `<button>` overlay to `FileUploadPrompt` wrapped in a `focus-within` styled container. Added `type="button"` to non-submit buttons.
