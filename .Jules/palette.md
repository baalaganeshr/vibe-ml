## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Interactive Data Visualization Accessibility
**Learning:** In the ResultsPanel Confusion Matrix, success/failure metrics were displayed using interactive grid cells (`div` tags with `onClick` handlers). While visually structured as a grid, users attempting keyboard navigation could not interact with these data points, and screen readers lacked context for what the isolated numbers meant.
**Action:** Transformed interactive visualization cells from `div` to semantic `<button type="button">` elements. Added descriptive `aria-label` attributes to override the visual inner text and provide full context (e.g., "View 15 False Positives"), and implemented robust `focus-visible` rings. Always use native interactive elements for custom data visualizations.
