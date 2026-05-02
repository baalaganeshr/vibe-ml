## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-02 - Confusion Matrix Semantic and Accessible Interactive Cells
**Learning:** The Confusion Matrix interactive cells were previously built using `<div>` blocks with `onClick` handlers. These lacked semantic meaning, could not be accessed properly by keyboard users (no focus state), and did not announce contextual meaning to screen readers. Relying solely on the inner text content in custom interactive visualizations limits usability.
**Action:** Always implement custom interactive data cells (such as those in a data grid or confusion matrix) as semantic `<button type="button">`. Provide dynamic, contextual `aria-label` attributes that synthesize the values inside, use inline `<span>` children instead of `<div>` inside buttons to comply with valid HTML5 semantics, and add strong `focus-visible:ring-2` focus indicators for keyboard navigation.
