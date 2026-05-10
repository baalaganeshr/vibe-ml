## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2026-05-18 - A11y & Form Accessibility Updates
**Learning:** Found multiple interactive elements lacking appropriate types, focus states, and accessible interactions, specifically the `FileUploadPrompt` and custom tab/download buttons.
**Action:** Transformed static `FileUploadPrompt` into an accessible, fully interactive area using a hidden semantic `button` with absolute positioning, and upgraded all ad-hoc UI buttons (downloads, modal actions, matrix cells) with `type="button"` and `focus-visible` styles to ensure robust keyboard navigation support.
