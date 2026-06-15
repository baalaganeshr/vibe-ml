## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-06-15 - [UI/UX Overhaul]
**Learning:** Interactive data visualization cells (e.g., Confusion Matrix grid cells) must be implemented as semantic `<button>` elements, not clickable divs, and should utilize `ring-offset-black ring-offset-2` alongside `focus-visible` classes to maintain focus ring visibility against dark backgrounds. Ensure any internal block-level elements (like `<div>`) are converted to inline elements (like `<span>`) with `block` styling.
**Action:** Update `components/ResultsPanel.tsx` to convert the clickable `<div>` elements in the Confusion Matrix to `<button>` elements with proper accessibility and semantic structure.
