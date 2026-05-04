## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-04 - Interactive Elements Accessibility
**Learning:** Interactive elements such as Confusion Matrix cells and custom buttons were implemented using non-semantic tags (like `div`) or lacked explicit `type="button"` and proper focus styling, making them inaccessible for keyboard users and screen readers.
**Action:** Refactored interactive `div`s to semantic `<button type="button">`, converted internal block-level children to `<span className="block">`, and added `focus-visible:ring-2 focus-visible:outline-none` (with `ring-offset-black` where appropriate) across ResultsPanel, TabButton, download actions, and modal controls. Included explicit dynamic `aria-label`s for context.
