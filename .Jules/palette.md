## 2024-06-21 - Accessible File Upload Prompts
**Learning:** File dropzones are often inaccessible by keyboard when built purely with styled `<div>` elements.
**Action:** Always implement drag-and-drop zones with a visually hidden, absolute-positioned semantic `<button>` overlay to ensure keyboard focusability. Use `focus-within` on the parent container to display the focus state visually on the broader dropzone area rather than the hidden button itself.
