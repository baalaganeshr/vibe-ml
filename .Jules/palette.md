## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-27 - Accessible Static Drag-and-Drop Zones
**Learning:** Static structural drag-and-drop or upload zones (like `FileUploadPrompt`) are often purely visual and lack keyboard accessibility.
**Action:** Made `FileUploadPrompt` accessible without altering its layout by embedding a visually hidden semantic `<button>` overlay. Used `focus-within` styling on the parent container (e.g., `focus-within:ring-2`) to provide a visual focus indicator, and triggered the primary application file input via DOM ID to avoid React state lifting complexity for purely presentational layers.
