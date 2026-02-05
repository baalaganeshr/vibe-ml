## 2025-10-26 - Accessible Data Grid Cells
**Learning:** Interactive data visualizations (like Confusion Matrices) are often implemented as clickable `div`s, excluding keyboard and screen reader users.
**Action:** Wrap data cells in `<button type="button">` with `w-full` to maintain layout, add visible focus rings (`focus:ring-2`), and use descriptive `aria-label`s (e.g., "View [count] [category]") to provide context beyond the visual number.
