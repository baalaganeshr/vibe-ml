## 2024-03-01 - Clipboard Write Verification
**Learning:** Playwright requires explicit `clipboard-read` and `clipboard-write` permissions in the browser context to verify `navigator.clipboard.writeText()` calls successfully in headless Chromium.
**Action:** Always grant `["clipboard-read", "clipboard-write"]` permissions in the Playwright context when testing copy-to-clipboard functionality.
