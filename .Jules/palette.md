## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Static drop zones without native focusable elements fail keyboard accessibility tests, but changing their DOM structure can break layout.
**Action:** Implemented a visually hidden absolute `<button>` overlay paired with `focus-within` styling on the parent to provide seamless keyboard operability without altering the visual design.
