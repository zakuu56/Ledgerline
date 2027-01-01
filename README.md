# Ledgerline

Ledgerline is a static, offline-capable personal finance ledger. To publish it with GitHub Pages, open the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save. GitHub Pages will publish the app and update it automatically when changes are pushed to `main`.

All journal data is stored in the user's browser. Do not commit ledger exports, API keys, or private financial records to this repository.

Nairobi Stock Exchange price refresh requires a personal key for the Nairobi Stock Exchange API on RapidAPI. Enter it in Ledgerline's **Settings**; it is stored in that browser and excluded from JSON exports. The app tries the stock list endpoint first, then individual stock endpoints when the API does not provide a list. API errors are shown in the refresh notice.

Portfolio allocation colors are editable for each holding. Calendar dots use the expenditure category colors, which can be changed in **Settings → Categories**.

The NSE asset picker includes ABSA, CIC, COOP, EQTY, KEGN, KPC, KPLC, NCBA, SCOM, SLAM, and SMER.

The dashboard's monthly balance carries forward prior income less expenses, savings, and investments, then includes the current month's activity.

The online assistant supports OpenAI, Anthropic, Google Gemini, and GroqCloud. Add a provider API key in **Settings → Online assistant**; keys stay in the current browser and are excluded from JSON exports. Groq receives only the question, not personal ledger data.
