# FileSure — Indian Company Search

**A fast, intelligent company search application built to find Indian companies and LLPs using company names, previous names, or registration numbers.**

<p align="center">
  <a href="https://filesure-company-search-rho-eight.vercel.app">
    <strong>🚀 OPEN LIVE APPLICATION</strong>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Deployed-success?style=for-the-badge" alt="Deployed status">
  <img src="https://img.shields.io/badge/Records-600-blue?style=for-the-badge" alt="600 records">
  <img src="https://img.shields.io/badge/Framework-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
</p>

---

## 📌 About the Project

FileSure is a company discovery tool designed to make searching through Indian company and LLP records simple and efficient.

Users can search using a company's current name, former name, or CIN/LLPIN. The application supports typo-tolerant search, filters, and detailed company information to help users identify the correct record.

## ✨ Key Features

- **Smart Search:** Search by current company name, previous name, or CIN/LLPIN.
- **Typo Tolerance:** Find relevant companies even when search terms contain spelling mistakes.
- **Previous Name Search:** Discover companies using their former registered names.
- **State Filter:** Narrow results by state.
- **Company Status Filter:** Filter records by their current status.
- **Company Details:** View additional information to distinguish similar company records.
- **Helpful Empty State:** Get guidance when no matching results are found.
- **Responsive Interface:** Designed to work across desktop and mobile screens.
- **CSV Support:** Load the company dataset and upload a compatible CSV file.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Fuse.js | Fuzzy search |
| PapaParse | CSV parsing |
| Lucide React | Interface icons |
| CSS | Responsive styling |
| Vercel | Deployment |
| GitHub | Source code management |

## 🚀 Live Demo

**Try the application here:**

https://filesure-company-search-rho-eight.vercel.app

## 🖥️ Application Screenshots

### 1. Main Dashboard

The FileSure landing page with the company search interface.

### 2. Company Search Results

Displays the available company records, registration numbers, registered states and company statuses.

### 3. Company Details

Displays detailed information about a selected company, including its registration number, current status and registered state.


<!-- Replace this section with screenshots once added to the repository. -->

## 💻 Run Locally

### Prerequisites

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/nischayskth-commits/filesure-company-search.git
```

**2. Navigate to the project directory**

```bash
cd filesure-company-search
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit:

```text
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist` directory.

## 📂 Project Structure

```text
filesure-company-search/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── ai-chats/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## 📊 Dataset

The application works with a dataset of 600 fictional Indian company and LLP records.

The dataset includes company identification and registration information used for searching, filtering, and displaying relevant results.

## 🤖 AI-Assisted Development

AI tools were used during development to support planning, implementation, debugging, and refinement.

The development process involved reviewing generated suggestions, testing application behaviour, identifying issues, and making improvements.

Actual AI conversation share links and unedited conversation exports are maintained separately in the `ai-chats/` directory as part of the project submission.

## 🔍 Project Goals

- Make company discovery easier and faster.
- Support multiple search identifiers.
- Handle spelling variations in search queries.
- Help users distinguish between similar company records.
- Provide a clean and accessible search experience.

## 👨‍💻 Developer

**Nischay Suman Achar**

Final-Year Engineering Student

[GitHub Profile](https://github.com/nischayskth-commits)

---

<p align="center">
  <strong>FileSure — Find the right company, faster.</strong>
</p>