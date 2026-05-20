## YYYY-MM-DD - Initial Journal
**Learning:** Initializing palette journal.
**Action:** Ready to record critical UX learnings.
## 2024-05-20 - Interactive Divs to Semantic Buttons
**Learning:** Clickable data visualization cells (like in a Confusion Matrix) must be semantic `<button>` elements for keyboard accessibility. However, buttons cannot contain block-level children (like `<div>`), so inner elements must be converted to `<span>` with `block` display styling. Dark mode interactive elements need robust focus states like `focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-offset-2 focus-visible:ring-offset-black`.
**Action:** Always use `<button type="button">` for custom interactions instead of clickable divs, replace inner divs with block spans, and ensure clear focus rings are visible on dark backgrounds.
