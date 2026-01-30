# Palette's Journal

## 2025-10-26 - [Tabs Accessibility]
**Learning:** Tabs often lack semantic roles (`role="tab"`, `role="tabpanel"`) and states (`aria-selected`), making them confusing for screen reader users who can't see the visual indicator.
**Action:** Always wrap tabs in `role="tablist"`, use `role="tab"` on buttons, and link them to their content panels with `aria-controls` and `aria-labelledby`.
