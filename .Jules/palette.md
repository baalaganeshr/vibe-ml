## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-18 - Accessibility Improvements for ResultsPanel
**Learning:** Interactive elements implemented as `<div>` tags hinder accessibility, and custom buttons lack necessary focus states, negatively impacting keyboard navigation.
**Action:** Converted `onClick` `<div>`s in the Confusion Matrix to semantic `<button>`s (changing block children to spans) with offset focus rings. Added `type="button"` and `focus-visible` states to `TabButton`s and download buttons.
