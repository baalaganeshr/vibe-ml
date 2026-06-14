## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-05-20 - Interactive Element Accessibility
**Learning:** Clickable divs and missing focus states hinder keyboard navigation, while un-focusable dropzones are inaccessible.
**Action:** Converted clickable divs to semantic `<button type="button">` with `focus-visible` rings, replaced invalid block-level children in buttons with block spans, and implemented hidden buttons in drag-and-drop zones.
