## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-16 - Accessible Drag and Drop Area
**Learning:** To make static area elements like drag-and-drop zones accessible and keyboard-navigable without altering the layout, embed a visually hidden, absolutely positioned semantic button (`<button type="button" className="absolute inset-0 w-full h-full opacity-0 focus:outline-none">`) and style the parent container using `focus-within` classes (e.g., `focus-within:ring-2`).
**Action:** Applied this technique to `FileUploadPrompt` to provide clear keyboard focus and standard interaction capabilities without visually changing the non-interactive look.
