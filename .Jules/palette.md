# Palette's Journal

## 2026-02-04 - Accessible Confusion Matrix Cells
**Learning:** Data visualization components like confusion matrices often use `div`s for layout, but when interactive, they exclude keyboard users.
**Action:** Convert interactive matrix cells to `<button>` elements with `aria-label`s containing the value and context (e.g., "True Positives: 50"), ensuring full accessibility without breaking the grid layout.
