## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-04-24 - Accessible Drag and Drop Zones
**Learning:** Static structural elements like `<div>` cannot natively receive keyboard focus or reliably act as semantic interactive elements. Users navigating with a keyboard could not select or interact with the initial "Upload your dataset" drag-and-drop prompt.
**Action:** Implemented a UX pattern using an absolute-positioned, visually hidden semantic `<button>` overlay paired with `focus-within` styling on the parent container. This allows the hidden button to capture focus natively while highlighting the visual container, maintaining accessibility and clickability without altering the established design.
