## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-26 - UI/UX Improvements for Results Panel
**Learning:** Interactive data visualizations (like Confusion Matrix cells) and custom interactive elements (like custom tabs, download actions, or modal close actions) often lack native button semantics and keyboard accessibility when implemented as `<div>`s or unstyled `<button>`s, hindering non-mouse user interaction.
**Action:** Transformed Confusion Matrix cells into semantic `<button type="button">` elements with descriptive `aria-label`s embedding dynamic values. Added accessible focus states (`focus-visible:ring-2 focus-visible:outline-none` with appropriate `ring-offset`) to all interactive elements in `ResultsPanel` and associated modals. Enhanced styling by switching from generic red/green backgrounds to Emerald/Rose Tailwind palettes for success/failure metrics.
