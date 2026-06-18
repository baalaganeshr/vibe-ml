## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Interactive Visualizations
**Learning:** Clickable grid cells in data visualizations (like Confusion Matrices) are often built with `div`s, making them inaccessible to keyboard users and lacking semantic meaning. Furthermore, focus rings on dark backgrounds can be invisible if not explicitly offset.
**Action:** Converted Confusion Matrix data cells to semantic `<button type="button">` elements, replaced block-level internal `div`s with `<span className="block">`, and applied `focus-visible` states with `ring-offset-black ring-offset-2` to ensure visibility against the dark theme.
