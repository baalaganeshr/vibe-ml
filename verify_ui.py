
from playwright.sync_api import sync_playwright

def verify_ui_changes():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={'width': 1280, 'height': 800}
        )
        page = context.new_page()

        try:
            # Navigate to the app
            page.goto("http://localhost:3000")
            page.wait_for_load_state("networkidle")

            # Inject state to simulate a populated chat and results
            mock_state = {
                "messages": [
                    {"id": "user-1", "sender": "user", "text": "Hello, I want to predict churn."},
                    {"id": "ai-1", "sender": "ai", "text": "Sure, I can help with that. Please upload your dataset."}
                ],
                "panelState": "results",
                "dataset": {
                    "filename": "churn.csv",
                    "rows": 1000,
                    "columns": ["id", "churn", "age", "income"],
                    "preview": [["1", "0", "25", "50000"], ["2", "1", "30", "60000"]]
                },
                "targetVariable": "churn",
                "trainingResults": {
                     "metrics": {"accuracy": 0.85, "precision": 0.82, "recall": 0.88, "f1": 0.85},
                     "featureImportance": [
                         {"feature": "age", "importance": 0.4},
                         {"feature": "income", "importance": 0.3},
                         {"feature": "usage", "importance": 0.2},
                         {"feature": "location", "importance": 0.1}
                     ],
                     "trainingHistory": [
                         {"epoch": 1, "accuracy": 0.6, "loss": 0.8},
                         {"epoch": 5, "accuracy": 0.85, "loss": 0.3}
                     ],
                     "hyperparameters": {"epochs": 10, "learningRate": 0.01, "batchSize": 32},
                     "confusionMatrix": {"tn": 400, "fp": 50, "fn": 30, "tp": 520},
                     "rocCurve": [{"fpr": 0, "tpr": 0}, {"fpr": 0.1, "tpr": 0.8}, {"fpr": 1, "tpr": 1}],
                     "prCurve": [{"recall": 0, "precision": 1}, {"recall": 0.5, "precision": 0.8}, {"recall": 1, "precision": 0.5}],
                     "epochs": 10
                }
            }

            page.evaluate(f"localStorage.setItem('ml-buddy-state', '{str(mock_state).replace('True', 'true').replace('False', 'false').replace('None', 'null').replace("'", '"')}')")
            page.reload()
            page.wait_for_load_state("networkidle")

            # Allow animations to settle
            page.wait_for_timeout(1000)

            # Screenshot the main view with chat and results
            page.screenshot(path="verification_ui.png")
            print("Captured verification_ui.png")

            # Check specific elements
            # Check for header glassmorphism
            header = page.locator("header")
            header_class = header.get_attribute("class")
            if "backdrop-blur-md" in header_class and "bg-zinc-950/80" in header_class:
                print("SUCCESS: Header has glassmorphism styles.")
            else:
                print(f"FAILURE: Header classes are: {header_class}")

            # Check Chat Input styles
            chat_input_form = page.locator("form").first
            input_class = chat_input_form.get_attribute("class")
            if "rounded-[2rem]" in input_class:
                print("SUCCESS: Chat input has rounded corners.")
            else:
                print(f"FAILURE: Chat input classes are: {input_class}")

            # Check Tab buttons in Results Panel
            summary_tab = page.get_by_role("button", name="Summary")
            if summary_tab.is_visible():
                print("SUCCESS: Summary tab is visible.")

            # Screenshot the confusion matrix details if possible (interactivity test)
            # Click on 'Performance' tab
            page.get_by_role("button", name="Performance").click()
            page.wait_for_timeout(500)
            page.screenshot(path="verification_performance_tab.png")
            print("Captured verification_performance_tab.png")

            # Check for Confusion Matrix buttons styling (Emerald/Rose)
            # We look for a button that contains the TP count (520)
            tp_button = page.get_by_label("True Positives: 520")
            if tp_button.is_visible():
                 tp_class = tp_button.get_attribute("class")
                 if "bg-emerald-500/10" in tp_class:
                     print("SUCCESS: True Positive button has emerald styling.")
                 else:
                     print(f"FAILURE: True Positive button classes: {tp_class}")
            else:
                print("FAILURE: True Positive button not found.")

        except Exception as e:
            print(f"Error during verification: {e}")
            page.screenshot(path="verification_error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_ui_changes()
