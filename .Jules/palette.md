## 2025-02-18 - [Misleading Static UI]
**Learning:** Found a pattern where UI components (like `FileUploadPrompt`) promise interactivity ("Drag and drop") but are purely static, leading to user confusion and frustration.
**Action:** Always verify if a component delivering interactive cues actually implements the logic, and prioritize making these "honest" over adding new features.
