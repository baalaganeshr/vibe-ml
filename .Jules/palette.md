## 2024-05-23 - Invisible UX for Secondary Actions
**Learning:** Secondary actions like "Copy to Clipboard" should be discoverable but unobtrusive. Using `opacity-0 group-hover:opacity-100` allows them to stay out of the way until needed, reducing visual clutter while maintaining utility.
**Action:** Use hover-reveal pattern for utility actions on lists or chat bubbles. Ensure keyboard focus makes them visible (`focus:opacity-100`) for accessibility.
