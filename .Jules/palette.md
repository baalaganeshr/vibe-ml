## 2025-10-26 - Action Visibility on Hover/Focus
**Learning:** Using `opacity-0 group-hover:opacity-100` alongside `focus-within:opacity-100` is an effective pattern for keeping UI clean while ensuring accessibility for keyboard users.
**Action:** Use this pattern for secondary actions like "Copy" or "Delete" that don't need to be always visible, but ensure the parent container has `group` class.
