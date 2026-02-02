## 2024-05-22 - Clipboard API in Headless Tests
**Learning:** `navigator.clipboard.writeText` fails silently or throws in headless Playwright unless `clipboard-write` permission is explicitly granted via `browser.new_context()`.
**Action:** When testing copy-to-clipboard features, always use `context.grant_permissions(['clipboard-read', 'clipboard-write'])` in the test setup.

## 2024-05-22 - State Injection via LocalStorage
**Learning:** Mocking complex API-driven flows (like AI chat history) is efficient by injecting state directly into `localStorage` before page load, bypassing the need for backend mocks or API keys.
**Action:** Use `page.evaluate("localStorage.setItem(...)")` followed by `page.reload()` to instantly set up UI states for verification.
