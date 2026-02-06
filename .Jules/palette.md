# Critical Learnings

## UX & Accessibility
- **Interactive Elements:** Use semantic `<button>` tags instead of `div`s with `onClick` for grid cells (like Confusion Matrix) to ensure keyboard accessibility.
- **Visual Hierarchy:** Use `backdrop-blur` and subtle borders (`border-white/10`) on dark backgrounds to create depth without harsh lines.
- **Feedback:** Add hover states (`scale`, `brightness`) to all interactive elements to indicate clickability.
- **Color Palette:** "Professional Dark" is best achieved with `zinc-900` backgrounds and `indigo-600` accents, avoiding pure black (#000) for containers to reduce eye strain.
