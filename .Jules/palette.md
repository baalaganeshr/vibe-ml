## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-07-02 - Accessible Custom Drop Zones
**Learning:** Adding interactive accessibility to stylized drag-and-drop or upload areas (like `FileUploadPrompt`) can be tricky without breaking layout or nesting interactive elements.
**Action:** Use an absolutely positioned, visually hidden (`opacity-0`) semantic `<button>` stretched over the area. Ensure inner content has `pointer-events-none` so it doesn't block clicks. Apply `focus-within` styling to a `relative` parent container to properly display focus rings when the hidden button receives keyboard focus.
