## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-06-10 - Semantic Accessibility
**Learning:** Custom interactive elements designed as divs must be converted into semantic buttons for keyboard accessibility, converting any block-level children to inline elements with block styling.
**Action:** Converted Confusion Matrix grid cells to `<button>` elements with `span` children and added visually-hidden button overlays to file upload prompts.
