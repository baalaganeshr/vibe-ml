1. **Enhance `SuggestionChips.tsx` for accessibility and interactions**
   - Ensure `type="button"` is set.
2. **Enhance `ResultsPanel.tsx` interactive cells for accessibility**
   - Update `TabButton` to have `type="button"`.
   - Update interactive cells (True Negatives, False Positives, False Negatives, True Positives) in the Confusion Matrix grid from `div`s with `onClick` to semantic `button`s. Ensure they have `type="button"` and `focus-visible` styling (`focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none`). Add `className="block"` to inner components to fix HTML validity.
3. **Enhance `FileUploadPrompt.tsx` with hidden button pattern**
   - In `FileUploadPrompt.tsx`, wrap the existing div in a parent `<div className="relative group focus-within:ring-2 focus-within:ring-blue-500 rounded-2xl">`.
   - Add a hidden semantic button (`<button type="button" className="absolute inset-0 opacity-0 cursor-pointer" ...>`) inside the wrapper. Provide an `aria-label` ("Upload your dataset").
   - Update the inner content to `pointer-events-none`.
   - Trigger `document.getElementById('global-file-upload-input')?.click()` on button click.
4. **Update `ChatInput.tsx` input ID**
   - In `ChatInput.tsx`, add `id="global-file-upload-input"` to the hidden file input so that `FileUploadPrompt.tsx` can trigger it.
5. **Log learnings to `.Jules/palette.md`**
   - Append UX/A11y learnings to `.Jules/palette.md` to persist the lessons on accessibility and micro-UX enhancements.
6. **Build and Verification**
   - Run `pnpm exec tsc --noEmit && pnpm run build` to ensure the project builds correctly.
7. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**
