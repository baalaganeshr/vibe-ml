## 2026-04-11 - Semantic Interactive Data Visualizations
**Learning:** When building interactive data visualizations (like a Confusion Matrix), implementing grid cells as semantic `<button>` elements rather than clickable `<div>`s is crucial for keyboard navigation. Furthermore, an `aria-label` completely overrides an element's inner text content for screen readers.
**Action:** Always use semantic buttons with `type="button"`, `focus-visible` states, and include all necessary dynamic data values directly in the `aria-label` string to prevent screen reader context loss.
