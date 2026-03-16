## 2025-03-05 - SuggestionChips Accessibility and Feedback

**Learning:** SuggestionChips (or similar interactive elements) in this app's components benefit from clear visual feedback on focus/hover (e.g., `focus-visible:ring-2 focus-visible:ring-indigo-500` and `hover:-translate-y-0.5`). Additionally, providing the full prompt context via `aria-label` and `title` improves the experience for screen readers and keyboard navigators.
**Action:** Always ensure that interactive elements have strong visual indicators for keyboard focus (using `focus-visible:ring-2` or similar) and provide necessary context for screen readers when the visible text is an abbreviation or summary.
