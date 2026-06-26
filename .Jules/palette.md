## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-18 - Semantic Buttons & Focus Outlines
**Learning:** div elements with onClick lack semantic meaning and keyboard navigability. Buttons shouldn't contain block-level children.
**Action:** Converted onClick divs in ResultsPanel to `<button type="button">` and changed inner `<div>`s to `<span className="block">`. Added `focus-visible` styles for better keyboard accessibility. Used a hidden semantic button wrapped in a `focus-within` styled parent for `FileUploadPrompt`.
