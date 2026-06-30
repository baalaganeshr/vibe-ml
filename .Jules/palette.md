## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2026-04-24 - Accessible Drag-and-Drop Zones
**Learning:** Making `div`-based drag-and-drop zones accessible to keyboard users is tricky without changing layout.
**Action:** Embedded a visually hidden semantic `<button>` overlay that fills the parent, and added `focus-within:ring-2` to the visible wrapper. This ensures the focus ring wraps the entire visual zone while keeping valid HTML semantics, instead of applying `focus-visible` to an invisible button itself.
