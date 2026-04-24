## 2024-05-20 - Suggestion Chips Context Disclosure
**Learning:** For suggestion chips/quick replies, users need to know exactly what action will be taken, but visual space is limited. Showing only brief titles lacks context, while showing full prompts clutters the UI.
**Action:** Always pair brief visual labels with detailed `title` tooltips to reveal the full payload, and use a descriptive `aria-label` (e.g., "Use example: [title]") to clarify the action for screen readers. Added focus-visible and active lift states for better keyboard/mouse interaction feedback.
