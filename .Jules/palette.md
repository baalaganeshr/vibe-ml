# Palette's Journal

## 2025-02-21 - API Key Dependency for Frontend
**Learning:** The application initializes the Gemini API client at module level in `services/geminiService.ts`, which causes the entire app to crash (even just frontend rendering) if `GEMINI_API_KEY` is missing in `process.env`.
**Action:** When testing UI components that import from services, ensure a mock `.env.local` or environment variable is present, even if not performing actual API calls.
