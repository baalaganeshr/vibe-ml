import json
import time
from playwright.sync_api import sync_playwright

def verify_ui():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1280, 'height': 800})
        page = context.new_page()

        # Mock Data
        mock_state = {
            "messages": [
                { "id": "1", "sender": "user", "text": "Can you analyze this customer data and predict churn?" },
                { "id": "2", "sender": "ai", "text": "I'd be happy to help. Based on the data provided, I've trained a Random Forest model. Here are the results." }
            ],
            "panelState": "results",
            "dataset": {
                "filename": "customers.csv",
                "rows": 1000,
                "columns": ["age", "income", "usage", "churn"],
                "preview": []
            },
            "targetVariable": "churn",
            "trainingResults": {
                "metrics": { "accuracy": 0.92, "precision": 0.88, "recall": 0.95, "f1": 0.91, "auc": 0.94 },
                "featureImportance": [
                    { "feature": "Usage Frequency", "importance": 0.45 },
                    { "feature": "Last Purchase Days", "importance": 0.25 },
                    { "feature": "Age", "importance": 0.15 },
                    { "feature": "Support Tickets", "importance": 0.10 },
                    { "feature": "Income", "importance": 0.05 }
                ],
                "trainingHistory": [
                    { "epoch": 1, "accuracy": 0.65, "precision": 0.60, "recall": 0.70, "f1": 0.64 },
                    { "epoch": 2, "accuracy": 0.78, "precision": 0.72, "recall": 0.82, "f1": 0.76 },
                    { "epoch": 3, "accuracy": 0.85, "precision": 0.80, "recall": 0.88, "f1": 0.83 },
                    { "epoch": 4, "accuracy": 0.89, "precision": 0.85, "recall": 0.92, "f1": 0.88 },
                    { "epoch": 5, "accuracy": 0.92, "precision": 0.88, "recall": 0.95, "f1": 0.91 }
                ],
                "hyperparameters": { "epochs": 5, "learningRate": 0.001, "batchSize": 32 },
                "confusionMatrix": { "tn": 420, "fp": 30, "fn": 25, "tp": 525 },
                "rocCurve": [
                    {"fpr": 0, "tpr": 0}, {"fpr": 0.1, "tpr": 0.8}, {"fpr": 0.2, "tpr": 0.9}, {"fpr": 1, "tpr": 1}
                ],
                "prCurve": [
                    {"recall": 0, "precision": 1}, {"recall": 0.5, "precision": 0.95}, {"recall": 1, "precision": 0.8}
                ]
            }
        }

        # Inject state
        page.goto("http://localhost:3000")
        page.evaluate("(data) => localStorage.setItem('ml-buddy-state', JSON.stringify(data))", mock_state)
        page.reload()

        # Wait for rendering
        try:
            page.wait_for_selector("text=Model Report", timeout=5000)
            # wait a bit for charts to animate
            page.wait_for_timeout(1000)
        except:
            print("Model Report not found, taking screenshot anyway")

        # Take Screenshot
        page.screenshot(path="verification.png", full_page=True)
        print("Screenshot saved to verification.png")

        browser.close()

if __name__ == "__main__":
    verify_ui()
