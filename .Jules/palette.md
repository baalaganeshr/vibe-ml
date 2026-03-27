## 2024-05-24 - Glassmorphic form keyboard accessibility
**Learning:** For glassmorphic forms (e.g., `bg-[#1C1C1C]`), default focus rings may not provide sufficient contrast.
**Action:** Use `focus-within:ring-1 focus-within:ring-white/20 focus-within:border-white/20` on wrapper elements to highlight the container, and apply `focus-visible:ring-2` with `focus-visible:outline-none` directly to interactive children (like icon buttons) for accessible keyboard navigation.
