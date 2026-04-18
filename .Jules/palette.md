## 2024-05-15 - Glassmorphic Pill and Button Improvements
**Learning:** Incorporating `backdrop-blur` into glassmorphic elements (`bg-zinc-800/80` and similar opacity classes) produces better visual depth, while utilizing semantic `<button type="button">` tags provides native keyboard operability, making custom `div` cells redundant for accessibility.
**Action:** Replaced simple opaque backgrounds with translucent backgrounds and `backdrop-blur-md` on suggestion chips and input fields. Migrated the grid cells in `ConfusionMatrix` to explicit semantic button elements.

## 2024-05-15 - Descriptive State-based Titles
**Learning:** Tooltip titles (`title` attribute) provide immediate value to users when actions are disabled, reducing frustration. Instead of saying "Attach file" when the app is busy, a message like "Cannot attach file while generating" makes the state explicitly obvious.
**Action:** Added conditional `title` attributes on chat input buttons (both upload and send) to describe why they are disabled during streaming or empty states.

## 2024-05-15 - Focus-Visible Usage for Keyboard Accessibility
**Learning:** Default browser focus outlines can clash with modern dark UI designs, but completely removing them ruins keyboard accessibility. Using Tailwind's `focus-visible:ring-2 focus-visible:outline-none` provides clear visual affordance only when needed (e.g., keyboard navigation).
**Action:** Applied consistent `focus-visible` ring outlines to suggestion buttons, the form wrapper, input action buttons, and grid cell buttons.
