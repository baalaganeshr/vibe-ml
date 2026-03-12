## 2024-05-24 - Temporary Visual Feedback State Cleanup
**Learning:** Managing temporary visual feedback states (like a 2-second 'copied' checkmark) in React components using `setTimeout` can lead to memory leaks and state updates on unmounted components if the user navigates away before the timeout completes.
**Action:** Always pair `setTimeout` inside a `useEffect` with a cleanup function (`clearTimeout`) for any temporary UX feedback to prevent race conditions and React state errors.

## 2024-05-24 - Invisible UX Pattern for Utility Actions
**Learning:** Utility actions (like copy buttons) that crowd the interface when always visible can be implemented using an 'Invisible UX' pattern where they are absolutely positioned and visible only on container hover (`group-hover:opacity-100`) or keyboard focus.
**Action:** For secondary actions inside content blocks (like chat messages or code snippets), apply the Invisible UX pattern to maintain a clean UI while keeping the action accessible via `focus-visible:ring-2` for keyboard users.