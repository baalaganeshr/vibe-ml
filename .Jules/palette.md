## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessibility Enhancements for Data UI
**Learning:** Data visualization grids (like Confusion Matrices) and static drag-and-drop areas often suffer from poor semantic structures, breaking keyboard navigation and screen reader support. Using generic `div`s with `onClick` handlers creates inaccessible deadzones.
**Action:** Upgraded Confusion Matrix cells to semantic `<button type="button">` elements with explicit focus rings (`focus-visible`) and descriptive `aria-label`s containing dynamic values. Converted the static `FileUploadPrompt` into an accessible interactive dropzone by overlaying a visually hidden semantic button and leveraging `focus-within` on the parent container.
