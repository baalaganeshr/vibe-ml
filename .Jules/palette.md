## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-24 - Accessibility Enhancements
**Learning:** Interactive data visualizations and layout zones need semantic HTML elements and visible focus indicators for full accessibility.
**Action:** Converted non-semantic div buttons in ResultsPanel to button elements with focus-visible classes. Implemented a hidden semantic button in FileUploadPrompt with focus-within parent styling to enable keyboard-triggered file uploads.
