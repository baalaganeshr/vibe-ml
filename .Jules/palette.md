## 2024-03-23 - Interactive Grid Cells
**Learning:** Interactive data visualizations (like Confusion Matrix grid cells) were using non-semantic clickable `div`s, which causes screen reader issues and keyboard navigation challenges.
**Action:** Always use semantic `<button>` elements with `type="button"`, proper `aria-label` attributes, and `focus-visible` styles for interactive grid cells or custom data visualizations.
