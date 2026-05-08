## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Interactive Data Visualizations
**Learning:** When implementing interactive data visualizations (like Confusion Matrix grid cells) using semantic HTML `<button>` elements, standard screen readers will read the combined inner text contextlessly. Using an `aria-label` completely overrides the element's inner text, so it's critical to include the dynamic data values directly within the `aria-label` (e.g., `aria-label={"View ${count} True Negatives"}`) to maintain full context.
**Action:** When creating interactive data components, always wrap them in semantic buttons, ensure valid HTML inside the buttons (e.g., using inline elements like `<span>` instead of block `<div>`s), apply visible focus states (`focus-visible:ring-2`), and construct context-rich, dynamic `aria-label`s containing the data values.
