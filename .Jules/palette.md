## 2024-05-22 - Interactive Data Cells
**Learning:** Interactive cells in data visualizations (like confusion matrices) are often implemented as `div`s with `onClick`, making them inaccessible.
**Action:** Always wrap interactive data cells in `<button type="button">` with `w-full h-full` and proper `aria-label`s to ensure keyboard accessibility and screen reader support.
