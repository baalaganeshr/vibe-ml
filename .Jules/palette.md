## 2024-05-24 - Upgrading Chat Interface UI & UX

**Learning:** When making absolute positioned input forms like the `ChatInput` floating capsule over a scrollable `ChatPanel`, always add bottom padding to the scrollable container (`pb-32` in this case) that exceeds the height of the absolute element so the very bottom messages aren't occluded by the UI.

**Action:** Adjusted the `ChatPanel` scrollable container with `pb-32` to ensure visibility of the most recent message.

**Learning:** Hidden secondary actions via "Invisible UX" (e.g., "Copy to Clipboard" button visible on group hover) must also maintain accessibility.

**Action:** Implemented the `opacity-0 group-hover:opacity-100` alongside `focus-visible:opacity-100 focus-visible:ring-2 focus-visible:outline-none` so keyboard navigators can access and visualize the action.

**Learning:** For floating glassmorphic buttons (like pill-shaped Suggestion Chips or send actions), wrapping the interaction in a semantic `<button type="button">` or equivalent is vital for screen readers, combined with descriptive `aria-label` and `title` properties.

**Action:** Implemented semantic `button` structures for SuggestionChips and the new `ChatInput` interactive buttons with accessible properties.