## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.
## 2024-05-18 - Semantic Buttons & Focus Management
**Learning:** Adding interactive accessibility elements like focus-within rings for hidden visual button triggers greatly improves UX.
**Action:** Applied semantic <button> replacements with focus states.
