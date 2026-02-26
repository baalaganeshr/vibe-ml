## 2024-05-22 - Chat Input Focus States
**Learning:** Textareas styled with `focus:outline-none` inside a container often lack visual focus indicators, making keyboard navigation difficult. Users rely on the container's border change to know where they are typing.
**Action:** Use `focus-within` on the container element to apply ring/border styles when any child element (like the textarea) receives focus. This creates a cohesive "capsule" focus effect.
