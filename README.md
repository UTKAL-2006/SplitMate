# SplitMate

A responsive group expense and bill-splitting web app built with React, Vite and JavaScript.

## Run locally

1. Install Node.js 18+.
2. Extract this project and open the folder in Antigravity or VS Code.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Current functionality

- Multi-page dashboard, groups, group details, expenses, balances, settlements, analytics, profile and settings.
- Create groups and manage member lists.
- Add equal or custom-split expenses.
- Calculate group balances and simplify suggested repayments.
- Record settlements.
- Search expenses, filter by category and export CSV.
- Responsive layout and light/dark theme.
- Browser-local persistence through localStorage.

## Important deployment/security note

This is a functional local-first starter, not yet a multi-user production service. Data is stored in the current browser and is not shared between devices or users. The Supabase client dependency and `.env.example` are included as the next integration point, but real Supabase authentication, SQL migrations, row-level security and cloud sync still need to be configured before public multi-user deployment. Do not enter sensitive financial information into this demo.

## Supabase environment

Copy `.env.example` to `.env` and add your Supabase project URL and anon key when implementing cloud sync. Never put a service-role key in frontend code.
