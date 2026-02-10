
import json
import os
import time
from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width": 1280, "height": 800})
    # Grant clipboard permissions for copy testing if needed
    context.grant_permissions(['clipboard-read', 'clipboard-write'])
    page = context.new_page()

    # Define mock data
    mock_state = {
        "messages": [
            {
                "id": "user-1",
                "sender": "user",
                "text": "Hello, I want to analyze my churn data."
            },
            {
                "id": "ai-1",
                "sender": "ai",
                "text": "Sure! I can help with that. Please upload your CSV file."
            }
        ],
        "panelState": "results",
        "dataset": {
            "filename": "churn.csv",
            "rows": 100,
            "columns": ["age", "income", "churn"],
            "preview": [["25", "50000", "0"], ["30", "60000", "1"]]
        },
        "targetVariable": "churn",
        "trainingResults": {
            "metrics": {
                "accuracy": 0.85,
                "precision": 0.82,
                "recall": 0.88,
                "f1": 0.85,
                "auc": 0.90
            },
            "featureImportance": [
                {"feature": "age", "importance": 0.6},
                {"feature": "income", "importance": 0.4}
            ],
            "prCurve": [{"recall": 0, "precision": 1}, {"recall": 1, "precision": 0}],
            "rocCurve": [{"fpr": 0, "tpr": 0}, {"fpr": 1, "tpr": 1}],
            "trainingHistory": [{"epoch": 1, "accuracy": 0.5, "precision": 0.5, "recall": 0.5, "f1": 0.5}],
            "confusionMatrix": {"tp": 40, "tn": 45, "fp": 5, "fn": 10},
            "hyperparameters": {"epochs": 10, "learningRate": 0.01, "batchSize": 32}
        }
    }

    # Set local storage before navigating
    page.goto("http://localhost:3000")

    # Inject state using json.dumps to ensure valid JSON string
    page.evaluate("(data) => localStorage.setItem('ml-buddy-state', JSON.stringify(data))", mock_state)
    page.reload()

    # Wait for content to load
    try:
        page.wait_for_selector("text=Model Report", timeout=5000)
    except:
        print("Model Report not found, taking screenshot anyway")

    # Wait a bit for animations
    time.sleep(1)

    # Take screenshot
    os.makedirs("/home/jules/verification", exist_ok=True)
    page.screenshot(path="/home/jules/verification/ui_verification.png", full_page=True)

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
