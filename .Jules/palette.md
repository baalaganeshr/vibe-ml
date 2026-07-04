## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-05-24 - Accessibility pattern for static drop zones
**Learning:** Making static drag-and-drop zones accessible via hidden overlays.
**Action:** Used relative wrappers with focus-within styles and visually hidden overlay buttons to make drop zones keyboard accessible without altering their visual structure.
