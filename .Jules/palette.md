## 2024-03-28 - Interactive Data Visualization Elements Should Be Semantic Buttons
**Learning:** Interactive data visualization elements (like grid cells in the Confusion Matrix) must be implemented as semantic `<button>` elements with `type="button"`, rather than clickable `div`s.
**Action:** Always use `<button type="button">` for interactive data cells, and ensure they have `focus-visible:ring-2`, `focus-visible:outline-none`, `ring-offset-black`, and descriptive `aria-label` attributes for accessibility.
