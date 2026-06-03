## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-24 - Semantic Button Conversions
**Learning:** Clickable div containers cause severe accessibility issues. Block-level elements inside semantic buttons are invalid HTML.
**Action:** Converted interactive UI cells and tabs to explicit `<button type="button">` elements with visible focus rings. Refactored internal block `<div>` elements into `<span>` elements with block styling to ensure validity. Added a visually hidden overlay button for the file upload prompt.
