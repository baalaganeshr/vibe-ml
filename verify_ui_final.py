
import time
from playwright.sync_api import sync_playwright

def verify_ui():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        # Mock data (same as before) - simplified for speed
        mock_state = {
            "messages": [{"id": "m1", "sender": "user", "text": "Hi"}],
            "panelState": "upload",
             "dataset": None,
             "targetVariable": None,
             "trainingResults": None
        }
        page.goto("http://localhost:3000")
        page.evaluate("(state) => localStorage.setItem('ml-buddy-state', JSON.stringify(state))", mock_state)
        page.reload()
        time.sleep(1)
        page.screenshot(path="final_verification.png", full_page=True)
        browser.close()

if __name__ == "__main__":
    verify_ui()
