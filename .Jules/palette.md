## 2024-05-18 - Interactive Data Cells
**Learning:** Model evaluation metrics (like confusion matrices) are often implemented as static divs, making critical performance data inaccessible to keyboard users.
**Action:** Always implement interactive data cells as `<button>` elements with `aria-label` describing the data point (e.g., "View 12 False Positives") to ensure keyboard and screen reader accessibility.
