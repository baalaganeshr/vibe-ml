## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-24 - Accessible File Upload Prompts
**Learning:** Using a visually hidden button overlaid on a drag-and-drop zone requires `focus-within` on the parent container to properly display focus rings when navigating via keyboard. Also, interactive chart grid cells must use semantic buttons to preserve accessibility.
**Action:** Added a hidden button to FileUploadPrompt with `focus-within:ring-2` on the container. Converted Confusion Matrix grid cells from divs to semantic buttons with `focus-visible` styles.
