from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://localhost:3000")
        time.sleep(2) # wait for render
        page.screenshot(path="ui_screenshot.png")
        print("Screenshot saved to ui_screenshot.png")
        browser.close()

run()
