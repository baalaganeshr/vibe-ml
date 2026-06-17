## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-11-20 - Invisible UX and Semantic Accessibility
**Learning:** Making complex UI areas like drag-and-drop zones and custom grid cells (Confusion Matrix) accessible requires hidden semantic structures.
**Action:** Implemented "Invisible UX" with visually hidden `<button>` overlays and `focus-within` styling for drop zones. Converted interactive grid cells and custom actions into semantic `<button type="button">` elements with explicit `focus-visible` rings to guarantee keyboard navigability without altering visual design.
