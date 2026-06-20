## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-06-20 - Enhanced UI and Accessibility
**Learning:** Focus states must be explicitly managed, particularly for interactive custom components like custom tab buttons and downloads, ensuring `type="button"` is set. Custom scrollbars and refined hover states enhance data presentation component UX significantly.
**Action:** Added visual `focus-visible:ring-2` to tab buttons and custom download buttons. Added `type="button"` to prevent form submission behavior. Used scrollbar-thin utilities in table wrappers to maintain a professional dark theme UI look.
