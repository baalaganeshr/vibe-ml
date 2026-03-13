## 2024-05-15 - Initial Journal\n**Learning:** Starting the UX journal for Palette.

## 2024-05-15 - Invisible UX for Secondary Actions
**Learning:** Adding secondary utility actions like a 'Copy to Clipboard' button on chat messages can crowd the interface if always visible. Using an 'Invisible UX' pattern (`opacity-0 group-hover:opacity-100 focus-visible:opacity-100`) ensures the UI remains clean while still providing accessibility and functionality when needed. Additionally, ensuring explicit padding on the text container (e.g., `pr-12`) is crucial to prevent text overlap with absolutely positioned buttons.
**Action:** Use the `group` class on parent containers and `opacity-0 group-hover:opacity-100 focus-visible:opacity-100` on secondary action buttons. Always verify text padding to accommodate absolute positioned elements.
