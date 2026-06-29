## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag and Drop Zones
**Learning:** Static drag-and-drop or upload prompts often look clickable but lack semantic button roles and focus states, making them inaccessible to keyboard users and screen readers.
**Action:** Wrapped static upload zones with a `focus-within:ring-2` container and embedded a visually hidden semantic `<button>` overlay to ensure keyboard navigability, clear screen reader announcements, and maintain the existing visual layout while making the entire area clickable.
