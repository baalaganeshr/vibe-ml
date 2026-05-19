## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-19 - Interactive Elements Accessibility
**Learning:** All custom interactive elements (like custom tab buttons, modal actions, and interactive cells like those in the Confusion Matrix) must explicitly define `type="button"` and include visible focus states (e.g., `focus-visible:ring-2 focus-visible:outline-none`) to ensure keyboard navigability and prevent default form submission behaviors. Furthermore, interactive blocks should use semantic `<button>` instead of `<div>`, and inline elements like `<span>` with `block` styling inside them to maintain valid HTML.
**Action:** Implemented semantic buttons with `focus-visible` classes and `type="button"` attributes across `ResultsPanel.tsx`, `ConfusionMatrixDetailModal.tsx`, `FeatureDetailModal.tsx`, and `FileUploadModal.tsx`.
