## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - Accessible Drag-and-Drop Zones
**Learning:** Static upload prompts (like FileUploadPrompt) can appear interactive but lack keyboard accessibility and clear click targets, frustrating users who rely on keyboards or expect the whole area to be clickable.
**Action:** Implemented a visually hidden semantic `<button>` overlay on the prompt and styled the parent container with `focus-within:ring-2` to provide clear focus states while maintaining the existing design layout, mapping the button to a hidden global file input.
