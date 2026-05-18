## 2026-04-24 - UI Improvements for Chat
**Learning:** The ChatPanel's layout caused occlusion with floating elements, and the basic styling needed more professional micro-UX details.
**Action:** Implemented a floating `ChatInput` capsule with pointer-events-none gradient protection, added 'Invisible UX' for copy buttons in `ChatMessage`, improved accessibility with `aria-label` and dynamic `title`s on disabled buttons, and updated `SuggestionChips` to use pill-shaped glassmorphic styling.

## 2024-05-18 - Accessibility Improvements
**Learning:** Many interactive elements were either non-semantic (clickable divs) or missing proper focus states and correct types. Also, static prompt elements were completely invisible to keyboards.
**Action:** Converted non-semantic divs in the ConfusionMatrix to buttons with span children. Added `type="button"` and `focus-visible:ring-2` to all custom buttons across multiple modals, tabs, and inputs. Addressed static dropzone accessibility by adding a visually hidden semantic button with a parent `focus-within` styling to reveal focus correctly without breaking layout.
