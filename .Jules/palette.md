## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-12 - Making Drag-and-Drop Zones Accessible
**Learning:** Static drop zones like `FileUploadPrompt` often fail keyboard accessibility because they lack semantic interactive elements. However, wrapping the entire area in a `<button>` can break internal layout or semantic HTML if it contains other block elements.
**Action:** Implemented an "Invisible UX" pattern: embed a visually hidden, absolutely positioned semantic `<button type="button" class="absolute inset-0 w-full h-full opacity-0 focus:outline-none">` inside a `relative` parent container, and use `focus-within:ring-2` on the parent to provide a clear focus indicator without disrupting the visual layout.
