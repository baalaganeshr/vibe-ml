## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-06-07 - Improved Semantic Buttons and Accessibility
**Learning:** Interactive UI elements like tab buttons, modal close buttons, and custom data visualizations (e.g., Confusion Matrix cells) lacked explicit button types and focus rings, causing accessibility issues.
**Action:** Replaced clickable `<div>` elements with semantic `<button type="button">`, converting internal blocks to `<span>` with `block` display. Added `focus-visible:ring-2 focus-visible:outline-none` across all interactive elements, ensuring ring offsets on dark backgrounds.
