## 2025-02-14 - Invisible UX Pattern for Secondary Utility Actions

**Learning:** Secondary utility actions (like a "Copy to Clipboard" button) can clutter the UI if always visible. However, hiding them entirely until hovered makes them inaccessible to keyboard users and screen readers.

**Action:** When adding secondary utility actions, use the "Invisible UX" pattern:
1. Make the button absolutely positioned within a relatively positioned parent that uses the `group` class.
2. Hide the button visually using `opacity-0`.
3. Reveal it on hover using `group-hover:opacity-100` and on focus using `focus:opacity-100`.
4. Ensure it has a visible focus state for keyboard navigation (e.g., `focus-visible:ring-2 focus-visible:ring-indigo-500`).
5. Provide a descriptive, dynamic `aria-label` (e.g., "Copy to clipboard" -> "Copied to clipboard").
6. Verify there's enough padding in the parent container (e.g., `pr-12` on the message bubble) so the content doesn't overlap the absolutely positioned button.
