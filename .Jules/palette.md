## 2024-05-23 - Custom Progress Bar Accessibility
**Learning:** Custom progress bars implemented with `div`s lack semantic meaning and value announcements for screen readers.
**Action:** Always wrap custom progress bars with `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and provide an accessible name via `aria-label`. Use `aria-live` for accompanying status text.

## 2024-05-23 - Client-side API Key Dependency
**Learning:** Initializing API clients at the module level with required environment variables causes the app to crash immediately if variables are missing, hindering UI development and testing.
**Action:** Initialize clients lazily or handle missing keys gracefully (e.g., with a dummy key or null check) to allow the UI to render for verification purposes.
