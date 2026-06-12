## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-15 - Accessibility for Interactive Data Visualizations
**Learning:** Clickable data visualization cells (like Confusion Matrix grid items) were implemented as `div` elements, breaking keyboard navigation.
**Action:** Converted them to semantic `<button>` elements, ensuring internal block elements were changed to inline `<span>` elements with `block` styling to maintain valid HTML, and added `focus-visible` styling with `ring-offset-black ring-offset-2` for proper visibility against dark backgrounds.
