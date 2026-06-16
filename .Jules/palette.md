## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-24 - Accessibility Enhancements for File Upload and Results
**Learning:** Clickable div containers and drag-and-drop zones need proper keyboard navigation.
**Action:** Added visually hidden semantic buttons to `FileUploadPrompt` and converted `ResultsPanel` confusion matrix cells to button elements with correct `focus-visible` ring offsets and valid inline child elements.
