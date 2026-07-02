## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-07-02 - Accessibility and Semantic HTML Improvements
**Learning:** Interactive elements implemented as `div`s lack proper accessibility and keyboard navigation features.
**Action:** Converted `div`s acting as buttons into semantic `<button>` elements in `ResultsPanel.tsx` and implemented a visually hidden `<button>` overlay pattern for the drag-and-drop zone in `FileUploadPrompt.tsx` to support focus states and keyboard interaction. Added focus styling with Tailwind's `focus-visible` and `focus-within`.
