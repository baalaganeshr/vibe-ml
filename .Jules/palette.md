## 2024-05-23 - Accessible Data Viz Interactions
**Learning:** Interactive data visualizations (like confusion matrices) often rely on `div`s with `onClick`, making them inaccessible to keyboard users and screen readers.
**Action:** Always wrap interactive chart elements in `<button>` tags with `aria-label` and `type="button"`, or use semantic SVG elements with proper roles if within an SVG.
