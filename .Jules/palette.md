## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2025-02-26 - Semantic Buttons and Accessible Upload Targets
**Learning:** Custom interactive elements, like tab buttons and drag-and-drop targets, require explicit semantic elements (e.g., `<button type="button">`) with visible focus states (`focus-visible:ring-2`) and valid HTML structures (e.g., using `<span>` instead of `<div>` inside buttons).
**Action:** Converted `div`s to semantic buttons in `ResultsPanel.tsx` and implemented an accessible, visually hidden overlay button for the static `FileUploadPrompt.tsx`. Added focus states and semantic types to `TabButton` and download buttons.
