## 2024-05-23 - ChatInput Send Button Loading State
**Learning:** Providing immediate visual feedback (spinner) and screen reader feedback ("Sending...") on the primary action button significantly improves perceived responsiveness and accessibility. Disabling a button without explanation can be confusing; maintaining the active color with a spinner feels more "alive".
**Action:** For all async submit actions, always include a loading state that maintains the button's active appearance but indicates processing, and update the aria-label dynamically.
