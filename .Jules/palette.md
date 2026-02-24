## 2025-05-18 - Interactive Grid Accessibility
**Learning:** Interactive data grid cells (like a Confusion Matrix) implemented as `div`s are invisible to screen readers and keyboard users, creating a significant accessibility gap in data-heavy interfaces.
**Action:** Always wrap interactive data cells in semantic `<button>` elements with `type="button"`, `focus-visible` styles, and descriptive `aria-label`s (e.g., "View 150 True Negative samples") to ensure full accessibility.
