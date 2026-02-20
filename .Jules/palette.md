## 2024-05-22 - Invisible Actions in Chat Bubbles
**Learning:** Secondary utility actions (like copy buttons) work best when absolutely positioned and visible only on container hover (`group-hover:opacity-100`) or focus. This keeps the chat interface clean while maintaining accessibility.
**Action:** When adding utility buttons to message bubbles, ensure the text container has sufficient padding (e.g., `pr-12`) to prevent content overlap with the button, even when the button is visually hidden.
