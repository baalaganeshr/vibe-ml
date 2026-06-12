## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessibility and Semantic UI Improvements
**Learning:** Confusion matrix grid cells were implemented as non-semantic clickable divs. Static upload prompts lacked keyboard accessibility and triggering logic.
**Action:** Converted `ResultsPanel` data cells to semantic `<button>` elements with inline children. Made `FileUploadPrompt` accessible and wired it to trigger the hidden global file input.
