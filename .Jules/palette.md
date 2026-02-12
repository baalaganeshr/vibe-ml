## 2024-05-22 - Semantic Grid Cells
**Learning:** Using `div`s for interactive grid cells (like in a Confusion Matrix) makes them completely inaccessible to keyboard users.
**Action:** Always use `<button type="button">` for any clickable grid cell, ensuring proper focus states and ARIA labels describe the cell's content and action.
