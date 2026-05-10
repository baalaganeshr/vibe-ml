## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-10 - Enhancing Interactive Element Accessibility
**Learning:** Found multiple interactive elements (buttons, custom grid cells) lacking explicit `type="button"` attributes and clear focus states, reducing keyboard navigability and risking default form submissions.
**Action:** Added `type="button"` to modal close buttons, tab navigation, and download actions. Replaced `div`-based custom interactive cells in the Confusion Matrix with semantic `<button>` elements, applied visible focus rings (`focus-visible:ring-2 focus-visible:outline-none`), and ensured dynamic data values were included in their `aria-label`s.
