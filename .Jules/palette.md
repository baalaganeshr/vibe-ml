## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-30 - Better UI/UX for Buttons and Confusion Matrix Accessibility
**Learning:** Custom interactive elements (tabs, modal close buttons, download buttons) lacked explicit button types and focus states, reducing keyboard accessibility. Additionally, confusion matrix cells were implemented as clickable `div` elements, violating semantic HTML and reducing accessibility.
**Action:** Added `type="button"` and `focus-visible` ring classes to TabButtons, modal close buttons, and download buttons to ensure proper keyboard navigability. Converted confusion matrix interactive cells to semantic `<button>` elements, replacing inner block elements with `span` using `block` styling, and applied dark-mode offset focus rings.
