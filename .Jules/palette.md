## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-05-14 - Accessible Interactive Data Visualizations
**Learning:** Interactive data visualization cells (e.g., Confusion Matrix grid cells) built as `<div>`s fail keyboard navigability and screen reader support. Implementing them directly as semantic `<button>`s is critical.
**Action:** Replaced clickable `<div>` cells in the Confusion Matrix with `<button type="button">`, added descriptive `aria-label`s combining counts and meaning, and applied `focus-visible:ring-2 focus-visible:outline-none ring-offset-black ring-offset-2` for accessible keyboard focus against dark backgrounds.
