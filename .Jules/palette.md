## 2024-05-20 - Semantic Buttons in Data Visualizations
**Learning:** Interactive data visualization elements (like Confusion Matrix cells) are often implemented as `div`s with `onClick` handlers, which makes them inaccessible to keyboard users and screen readers.
**Action:** Always use semantic `<button type="button">` for interactive grid cells, and ensure they have descriptive `aria-label` attributes and `focus-visible` styles for keyboard navigation.
