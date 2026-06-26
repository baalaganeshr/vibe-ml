## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-06-26 - Accessible File Upload Prompts
**Learning:** Visual drag-and-drop or upload zones often look clickable but fail to provide keyboard accessibility or actual click handlers, leading to poor UX and accessibility barriers.
**Action:** Always wrap visual upload prompts with a semantic `<button>` overlay and utilize `focus-within` on the parent container to provide clear visual feedback during keyboard navigation.
