## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag and Drop & Interactive Visualizations
**Learning:** Making static div elements (like dropzones or grid cells) clickable requires careful semantic markup and focus management to maintain layout and accessibility.
**Action:** Added a visually hidden semantic `<button>` to `FileUploadPrompt` with `focus-within` on the parent container. Converted Confusion Matrix cells in `ResultsPanel` to semantic buttons, ensuring internal elements were changed from `<div>` to `<span className="block">` to maintain valid HTML, and added `focus-visible` ring styling.
