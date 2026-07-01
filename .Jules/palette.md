## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-10-27 - Make FileUploadPrompt Interactive
**Learning:** The static drag-and-drop zone required a visual focus state and actual interactability for accessibility.
**Action:** Used the absolute invisible button pattern wrapped in a `focus-within` container to trigger a global hidden file input.
