## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-07-08 - Accessible Data Visualization Cells
**Learning:** Interactive data visualization cells (like Confusion Matrix grid cells) must be implemented as semantic `<button>` elements, not clickable divs, and require `ring-offset-black ring-offset-2` alongside `focus-visible` classes to maintain focus ring visibility against dark backgrounds.
**Action:** Converted the four clickable `<div>` cells in `ResultsPanel`'s Confusion Matrix to `<button type="button">` elements, updated their children to `span`s, and added the appropriate focus-visible styles.
