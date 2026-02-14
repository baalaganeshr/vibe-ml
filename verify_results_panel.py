
import json
from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(viewport={'width': 1280, 'height': 800})
    page = context.new_page()

    page.on("console", lambda msg: print(f"CONSOLE: {msg.text}"))
    page.on("pageerror", lambda err: print(f"PAGE ERROR: {err}"))

    # Define the state to inject
    state = {
        "panelState": "results",
        "dataset": {
            "filename": "dummy.csv",
            "rows": 100,
            "columns": ["a", "b", "target"],
            "preview": [[1, 2, 0]]
        },
        "targetVariable": "target",
        "trainingResults": {
            "metrics": {"accuracy": 0.8, "precision": 0.7, "recall": 0.9, "f1": 0.8, "auc": 0.85},
            "featureImportance": [{"feature": "a", "importance": 0.6}, {"feature": "b", "importance": 0.4}],
            "prCurve": [{"recall": 0, "precision": 1}, {"recall": 1, "precision": 0}],
            "rocCurve": [{"fpr": 0, "tpr": 0}, {"fpr": 1, "tpr": 1}],
            "trainingHistory": [{"epoch": 1, "accuracy": 0.5, "precision": 0.5, "recall": 0.5, "f1": 0.5}],
            "confusionMatrix": {"tn": 40, "fp": 10, "fn": 5, "tp": 45},
            "hyperparameters": {"epochs": 10, "learningRate": 0.01, "batchSize": 32}
        },
        "messages": []
    }

    print("Navigating...")
    page.goto("http://localhost:3000/")

    print("Injecting state...")
    page.evaluate("(state) => window.localStorage.setItem('ml-buddy-state', JSON.stringify(state))", state)

    print("Reloading...")
    page.reload()

    print("Waiting for 'Model Report'...")
    page.get_by_text("Model Report").wait_for()

    print("Clicking 'Performance' tab...")
    page.get_by_role("button", name="Performance").click()

    print("Waiting for 'Confusion Matrix'...")
    try:
        page.get_by_text("Confusion Matrix").first.wait_for(timeout=5000)

        # Verify the buttons exist and have correct aria-labels
        tn_button = page.get_by_role("button", name="View 40 True Negatives")
        expect(tn_button).to_be_visible()

        fp_button = page.get_by_role("button", name="View 10 False Positives")
        expect(fp_button).to_be_visible()

        fn_button = page.get_by_role("button", name="View 5 False Negatives")
        expect(fn_button).to_be_visible()

        tp_button = page.get_by_role("button", name="View 45 True Positives")
        expect(tp_button).to_be_visible()

        # Focus on the True Negatives button to show focus ring
        tn_button.focus()

        # Take a screenshot
        page.screenshot(path="verification_results_panel.png")
        print("Verification complete. Screenshot saved to verification_results_panel.png")

    except Exception as e:
        print(f"Error: {e}")
        page.screenshot(path="error_state.png")
        print("Saved error_state.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
