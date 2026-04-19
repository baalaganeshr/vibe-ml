
## 2024-05-18 - Suggestion Chips Context
**Learning:** Short button titles in suggestion chips lack necessary context for screen reader users and missing visual hover states make them feel disconnected.
**Action:** Always pair brief, visible labels in chips/quick-replies with a descriptive `aria-label` (e.g. 'Use example: [title]') and use the `title` attribute to show the full payload as a tooltip. Add focus/hover styling like `bg-zinc-800/80 backdrop-blur-md rounded-full` and `hover:-translate-y-0.5` for better feel.
