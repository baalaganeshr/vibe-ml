## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-06-01 - Accessible Interactive Elements and Keyboard Navigation
**Learning:** Custom interactive elements (like data visualizations, drag-and-drop zones, and custom tabs) often lack native keyboard accessibility and semantic structure. Clickable `<div>`s and missing focus states exclude keyboard users.
**Action:** Converted Confusion Matrix grid cells into semantic `<button>` elements with `block` spans, added `focus-visible` ring styling with black offsets. Implemented an invisible accessible button overlay for the `FileUploadPrompt` that triggers the hidden global file input. Added explicit `type="button"` and focus rings to tab navigation and download actions to prevent form submission issues and improve navigability.
