## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessibility for Data Visualizations
**Learning:** Interactive data visualization cells like the Confusion Matrix were using `div` tags with `onClick` handlers, which made them inaccessible to keyboard users and lacked focus indicators.
**Action:** Converted these cells into semantic `<button>` elements, changed inner `div`s to `<span className="block">`, and added `focus-visible` styling to ensure proper keyboard accessibility without disrupting the visual layout.
