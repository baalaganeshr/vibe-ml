## 2024-03-05 - Initialized Palette Journal
## 2024-03-05 - Invisible UX Pattern for Utility Actions
**Learning:** Secondary utility actions (like copy buttons in chat messages) clutter the UI if always visible.
**Action:** Use an 'Invisible UX' pattern. Wrap the container in a `group` class, and style the button with `opacity-0 group-hover:opacity-100 focus:opacity-100 focus-visible:opacity-100`. Ensure the button has proper `aria-label` and `title` attributes for accessibility when it appears.
