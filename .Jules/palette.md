## 2026-02-07 - Accessible Data Grid Interactions
**Learning:** Interactive confusion matrix cells were implemented as `div`s with `onClick`, making them completely inaccessible to keyboard users and screen readers.
**Action:** Replace interactive `div`s with semantic `<button type="button">` elements. Use `w-full h-full` to maintain layout within grid cells, add `aria-label`s for context (e.g., "View True Negatives: 15 samples"), and ensure visible focus states (`focus-visible:ring-2`).
