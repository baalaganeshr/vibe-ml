## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-03 - Accessibility improvements for Results Panel and Modals
**Learning:** Found instances of inaccessible custom interactive elements like `div`s with `onClick` handlers (in the Confusion Matrix) and `button`s without `type="button"` or visible focus rings.
**Action:** Replaced interactive `div`s in the Confusion Matrix with semantic `<button type="button">` elements. Added descriptive `aria-label` attributes with dynamic values to these buttons. Added `type="button"` and `focus-visible:ring-2 focus-visible:outline-none` to `TabButton`s, download buttons, and modal action buttons across `ResultsPanel`, `ConfusionMatrixDetailModal`, `FeatureDetailModal`, and `FileUploadModal` to ensure proper keyboard navigation and prevent form submission issues.
