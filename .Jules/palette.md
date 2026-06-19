## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-24 - Accessibility Enhancements for Data Viz and Uploads
**Learning:** Interactive data visualizations (like Confusion Matrix cells) and custom drag-and-drop zones need explicit semantic button implementation for keyboard accessibility.
**Action:** Converted `ResultsPanel` grid cells to `<button>` elements with `focus-visible` rings and `ring-offset-black`. Added an invisible `opacity-0` semantic `<button>` overlay to `FileUploadPrompt` with `focus-within` styling on the parent to ensure keyboard navigation works without disrupting the visual design.
