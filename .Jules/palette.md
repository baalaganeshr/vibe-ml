## 2025-04-18 - Quick Reply Accessibility
**Learning:** When using brief visual labels for quick replies or suggestion chips (e.g., "Predict customer churn"), users relying on screen readers or those needing more context may not understand the full action being triggered.
**Action:** Pair brief visual labels with descriptive `aria-label`s and use the `title` attribute to reveal the full payload/action as a tooltip to ensure complete context is available for all users.
