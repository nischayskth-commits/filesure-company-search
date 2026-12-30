# FileSure — Company Search

A responsive React application for searching a company/LLP CSV by current name, previous name, or registration number. It includes typo-tolerant matching, state/status filters, sorting, company detail views, CSV upload, and helpful empty states.

## Important: add the official assignment dataset

The official `companies.csv` file is **not included** in this ZIP because the assignment download endpoint could not be reached from the build environment. Do not submit fabricated company records.

1. Download the CSV from https://careers.filesure.in/public/data/companies.csv
2. Either:
   - Place it at `public/companies.csv` before running/building (recommended), or
   - Open the app and use **Upload CSV**. The app will cache the uploaded records in your browser's local storage.
3. Check that the dataset columns include a company name and/or CIN/LLPIN. The importer recognises common header variants for old name, number, state, status, type, incorporation date and address.

## Run locally

Install Node.js LTS (18 or newer), then open this folder in VS Code.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## Production build

```bash
npm run build
npm run preview
```

The production-ready site is generated in `dist/`.

## Deploy free on Vercel

1. Create a public GitHub repository.
2. Upload/push the contents of this project folder to the repository root.
3. If you want the dataset to load automatically for every visitor, add the official CSV as `public/companies.csv` and commit it. (Confirm the assignment's data-sharing expectations before making the dataset public.)
4. In Vercel, import the GitHub repository.
5. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
6. Deploy, then open the public URL in an incognito window and test it.

## Search design

Fuse.js searches weighted fields:
- Current company name (highest weight)
- Previous/old company name
- CIN / LLPIN / registration number
- State and status (lower weight)

The app uses a fuzzy threshold of `0.38`, ignores character position, and supports partial matching. Review and tune this threshold against the supplied 600-row dataset and test near-twin company names before submission.

## Data handling

CSV parsing is performed in the browser with Papa Parse. The dataset is not uploaded to a backend. An uploaded dataset is stored in browser local storage where possible. If storage is unavailable or full, the app still works for the current session.

## Project structure

```text
filesure-company-search/
├── ai-chats/
│   └── README.md
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Before submitting

- Add the official dataset and confirm the exact column mapping.
- Test correctly spelled names, misspellings, old names, CIN/LLPIN, similar names, filters, no matches, empty input and long input.
- Test on mobile and desktop.
- Check the browser console and run `npm run build`.
- Export the actual AI chat(s) as Markdown into `ai-chats/`. Do not use an AI-generated reconstruction of the conversation.
- Record the requested screen + face + voice walkthrough in your own words.
