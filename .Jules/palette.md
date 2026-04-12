## 2024-04-12 - Dynamic Tooltips for Disabled States
**Learning:** When buttons are disabled due to async operations (like streaming), a static ARIA label or title is insufficient. Users get frustrated when an action is unavailable without explanation.
**Action:** Always add dynamically updating `title` attributes to explain *why* an action is disabled (e.g., "Cannot send message while generating") instead of just describing the base action.
