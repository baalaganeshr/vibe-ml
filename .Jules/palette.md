## 2025-05-23 - Invisible UX for Secondary Actions
**Learning:** Using `opacity-0 group-hover:opacity-100` for secondary actions (like copy buttons) effectively reduces visual clutter in chat interfaces. However, it *must* be paired with `focus:opacity-100` to ensure keyboard users can still discover and use the action.
**Action:** Apply this pattern to other list-item actions (e.g., delete, edit) where visual noise is a concern, always verifying keyboard focus states.
