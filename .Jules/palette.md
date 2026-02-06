## 2024-02-06 - Copy to Clipboard for AI Messages
**Learning:** Users in technical chat interfaces (like ML tools) frequently need to extract output. Hiding actions like "Copy" behind a hover state keeps the conversation flow clean, but it's critical to ensure they remain discoverable via keyboard focus (`focus:opacity-100`) so accessibility isn't compromised for aesthetics.
**Action:** When adding utility actions to list items (like chat messages), use the `group-hover` pattern combined with focus visibility to balance minimalism with accessibility.
