## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-25 - Accessible Data Visualizations
**Learning:** Interactive data visualizations (like Confusion Matrix cells) using block-level `<div>` elements inside semantically correct `<button>` tags violate HTML5 specifications. Screen readers need comprehensive context via dynamic `aria-label`s incorporating cell values.
**Action:** Replaced block-level divs inside visualization buttons with inline `<span>` elements styled with `block` utilities. Injected dynamic data directly into `aria-label` attributes to prevent screen reader context loss.
