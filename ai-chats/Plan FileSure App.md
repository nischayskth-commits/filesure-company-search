**You:**

Hi! I'm a final-year engineering student, and I'm working on a take-home assignment for a company called FileSure.

I need your help building a professional Indian Company Search application from scratch. I want you to act as my technical mentor and guide me through the complete development process, including understanding requirements, planning the architecture, implementation, debugging, testing, and deployment.

I'm a beginner, so please explain things clearly and guide me step by step. I want to understand the code and decisions rather than blindly copy solutions.

Let's begin by understanding the assignment requirements and creating a proper development plan for the FileSure application.

* * *

**ChatGPT:**

Hey! Let's do this properly. 🚀

I'll be your **technical mentor throughout the FileSure take-home assignment**, from understanding the problem statement to building, testing, deploying, and preparing the final submission.

Since this is a company assignment and you're a final-year engineering student, our goal is not just to make an application that works. We want to build something that demonstrates your **technical skills, problem-solving ability, code quality, and understanding of real-world development.**

We'll work step by step, assuming you're starting as a beginner. I won't rush into coding without explaining what we're building and why.

# **1. Understanding the FileSure project**

Our project is an **Indian Company Search Application**.

At a high level, we need to understand what the application should allow users to do.

A typical company search application might include:

* Search for Indian companies by name.
* Display company information in an organized format.
* Show relevant registration and identification details.
* Filter and sort search results.
* View individual company details.
* Handle invalid searches and missing information.
* Provide a clean, responsive user interface.

These are initial possibilities, not confirmed assignment requirements. We'll finalize the functionality after reviewing FileSure's actual brief.

# **2. Our development roadmap**

We'll divide the complete project into eight phases.

1. **Phase 1 – Requirement Analysis**
    
    Understand the assignment, identify mandatory features, constraints, expected output, and evaluation criteria.
    
    Starting here
2. **Phase 2 – Technology Selection and Architecture**
    
    Select the frontend, backend, database, APIs, and project structure. Understand how everything connects.
3. **Phase 3 – Project Setup**
    
    Install required tools, create the project, configure dependencies, and prepare the development environment.
4. **Phase 4 – Frontend Development**
    
    Build the search interface, navigation, results page, company details, and responsive layouts.
5. **Phase 5 – Backend and Database**
    
    Implement APIs, search logic, data handling, validation, and database integration if required.
6. **Phase 6 – Integration and Debugging**
    
    Connect frontend and backend, resolve errors, and handle edge cases.
7. **Phase 7 – Testing and Quality Check**
    
    Test search functionality, API responses, UI responsiveness, and application reliability.
8. **Phase 8 – Deployment and Submission**
    
    Deploy the application, prepare documentation, organize GitHub, and verify the final submission.

# **3. How we'll approach the technical architecture**

Before selecting technologies, let's understand the basic architecture of a web application.

**Frontend**

Search page, filters, results and company profiles

HTTP requests and responses

**Backend**

Search logic, validation, API endpoints and processing

**Database / External Data Source**

Company information and search data

We'll decide whether we need all three layers after examining the assignment. For example, if FileSure provides an API, we may not need to build our own company database.

# **4. Development tools**

Here are the tools we can consider:

|   Purpose   |   Possible technology   |
| --- | --- |
|   Frontend   |   React.js   |
|   Styling   |   CSS / Tailwind CSS   |
|   Backend   |   Node.js + Express   |
|   Database   |   MongoDB / PostgreSQL   |
|   API testing   |   Postman   |
|   Code management   |   Git + GitHub   |
|   Deployment   |   Vercel / Render   |

**Important:** These are proposed options, not final decisions. We'll choose the simplest appropriate stack based on FileSure's requirements.

# **5. Our working approach**

I want you to understand the project instead of simply copying code.

For every development step, I'll follow this process:

1. Explain what we're building.
2. Explain why we need it.
3. Give you the exact steps to follow.
4. Provide the code with explanations.
5. Help you run it on your computer.
6. Debug errors using your screenshots or error messages.
7. Verify that the feature works before moving forward.

We'll also maintain a clean GitHub repository and commit our work at meaningful milestones.

# **6. Let's officially begin: Requirement Analysis**

Phase 1

**I need the actual FileSure assignment brief before we start implementation.**

Please upload the assignment PDF, document, or screenshots here.

If FileSure provided a GitHub repository, reference website, API documentation, or submission instructions, share those too.

Once you share the assignment, I'll prepare:

* Complete requirement breakdown.
* Mandatory versus optional features.
* Functional and non-functional requirements.
* Recommended technology stack.
* Application architecture.
* Database schema and API planning, if applicable.
* Development timeline and task checklist.
* Potential challenges and how we'll solve them.

**Our first milestone:** Understand exactly what FileSure expects before writing even one line of code.

Let's build something that makes a strong impression on the FileSure technical team! 💻

* * *

**You:**

Based on the FileSure assignment, help me design the application architecture. Explain the frontend, search engine, dataset handling, filtering logic, and deployment approach. Recommend a simple and efficient technology stack that is suitable for a beginner and free to use.

* * *

**ChatGPT:**

# **FileSure – Indian Company Search Application: Architecture Design**

Let's design this as a practical, production-style application while keeping the implementation beginner-friendly and free to develop.

The main objective is to build a fast, reliable application that allows users to search Indian companies, explore company information, and narrow down results using filters.

One important point: I haven't received the actual FileSure assignment document in this conversation yet. So the following is a **proposed architecture**, based on the Indian Company Search application description. We'll adjust it to match the exact assignment specifications once you share the brief.

## **1. Recommended technology stack**

I recommend using a JavaScript-based stack so that you can work with one primary programming language across the frontend and backend.

![File:React-icon.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/tjuq8CSZsQxTIdZtFonmGxDMC9ab1kuxbAMTay7xUOjRnFzy6g3DFGnUmpXhbemPkyGR0_vElHKNIctox1iYcGqay3smAf4wC32agNSKIrsOtt8AiamAsaeUtHPTJ31PQ8fxzKCF2EoPNk1sxzHFAlF7n9f5TlmeZ-h4QMBDzyY?purpose=inline)

**React.js**

Frontend framework

Build the search interface and company results.

![Tailwind CSS Logo PNG Vector (AI,  SVG) Free Download](https://images.openai.com/static-rsc-4/hCunqWZtSTQOp6kyRy6etYyXPd4hgXgCzyX8xJ4lU5Afpi5X5R1-IRiOZnp4l7GyJ7cfpvqnsgI1Enss4MD3W12uAfvVfaNzZix938uaP-BA39hy-D_Y-glDNRx_NI09r3_Uhr1FI5ooexE7ImJgRF7zHMNC14HvZapPIE6qTkI?purpose=inline)

**Tailwind CSS**

Frontend styling

Create a clean, responsive interface.

![Order in which task execute when we compte i/o operation, event loop, timers, microtasks and why in Nodejs? | by Himanshu Joshi | Medium](https://images.openai.com/static-rsc-4/3ZGTUp11PWBfUHIonXeo3ReQPu2wc9Rk02B_mv-v0080lppLxJxrAEzICP3DK25FK4A6jYWAozI_Jyqo-hjtg7KltI9jQ2i9Qix9w8XWz-W-HgpyWTGmB873A-9dY3NTgbFi-_7Tv8VJ0U5Z9PTqF-nWBLRQqzQVuOOxE-n2B9Y?purpose=inline)

**Node.js + Express.js**

Backend and API

Process search requests and apply filtering.

![Free Icons to Download or Edit Online - PNG & SVG | Magnific (formerly Freepik)](https://images.openai.com/static-rsc-4/rCTi2Ld3sdhOyhMcRPZAj_UyrEq7a2O4OwWRisEQu9QNRkqM0DmtBi78t7hKYAVB1yXu6VaLrsazfv3ayk-Jd42Dxl86FHEilXJAvdjRkI0v09KqBIOUwBtBaJFcTE8cZ1erVOB20Ym81-gacbFOWzsiFNldoROHUI-RJghi_Ew?purpose=inline)

**JSON / CSV dataset**

Initial data storage

Store and load company records without requiring a database server.

![- YouTube](https://images.openai.com/static-rsc-4/T9TUXQCLAlfMX2Eytpg2iCZa2ayMB_TxKsJJ70YUd0tqdE-2wbX62XNPcbJwz9mRUdyJoMvMpt1l8eD_Wh26CfHBGObvooHuOa-E73rt7IE3yFM7Q8_wb9Hp-SOBTxL_AuegTqUDJxwo0lDf5AKGULTZvv-4ZO5ny9tUoxnBFkk?purpose=inline)

**Fuse.js**

Search engine

Support fuzzy searching and approximate company-name matches.

![Microsoft to acquire GitHub - AfterDawn](https://images.openai.com/static-rsc-4/-lb_iogiq5zXHpBnKDc8Lb24rsScaXiGkVPIhVqUjQLdgxvGSpw0LfxuG6m40ULo4Sw34iEPG3NhT0rLde4Nu301igEbmVt05UxDGMXCRON1uH7CZlh5oyG5qUhVJte8wnHKTNXHRw5gC9Apys_o0H9sBkJA7teAuSAAtkxZktY?purpose=inline)

**GitHub**

Version control

Manage source code and demonstrate development progress.

**Why this stack?**

* Free and open-source development tools.
* One primary programming language: JavaScript.
* No complex database setup initially.
* Easy to test and debug.
* Suitable for a small-to-medium company search application.

## **2. High-level application architecture**

This is the architecture I recommend:

**React Frontend**

Search bar · Filters · Results · Company profile

REST API request

**Express Backend**

API routes · Validation · Search service · Filtering

**Local Dataset**

CSV / JSON records

**FileSure API**

Company registry data, if provided/required

The backend will act as the central controller. The frontend should never need to know how the dataset is stored or how the external API authenticates.

### **3. Frontend architecture**

**Technology: React.js + Tailwind CSS**

The frontend should have five main components.

![~ Crunchbase Website Re-design. by OPENBASE® on Dribbble](https://images.openai.com/static-rsc-4/fyzFMCiR4Zlkp8m5ZU_H7rQFy1Uz1gVP4dASEbBpwePyxfJwtmRAmYCk9Sw6cvbrXssKKBMS6OtoRdDz5DdC6N1ELK2QxwLtZAOx4xkZonBL0Ytg9xICNYXFN0NN_vVaIbQGSLdBjpMP7uBKuzH0-Ol1QEPbXQMrRT-BGh6Lins?purpose=inline)

[dribbble.com](https://dribbble.com/shots/20837276--Crunchbase-Website-Re-design?utm_source=chatgpt.com)

**1. SearchBar**

* Company name search.
* CIN search.
* Clear search option.
* Search button and optional debouncing.

![HR & Payroll Platform – SaaS Web App Dashboard by Mohaiminul Islam for Tenso UI UX Agency on Dribbble](https://images.openai.com/static-rsc-4/AS3WPYA13o2PyHhYtdU7rleEwbxdEdwtn6rpMmeJZ4mVLD4Ox_25Q1MpikROELhS5_QLlLZP45A4ybsyN778wIfBENNHGa-dPTsIlG5A051yxpTMpGAqToRE_riFYt8j7CgvF6DicrQZZ2P1acuoG5ibKpzowzhZe0v81IURPQU?purpose=inline)

[dribbble.com](https://dribbble.com/shots/26902039-HR-Payroll-Platform-SaaS-Web-App-Dashboard?utm_source=chatgpt.com)

**2. FilterPanel**

* Company status.
* State/location.
* Company type.
* Listed/unlisted status, if available.

**3. CompanyResults**

* Company name.
* CIN.
* Status.
* Registered location.
* View details action.

![](https://images.openai.com/static-rsc-4/nN8r7NY53wEE0IrDsO-bQRKBVA_Ez9L4cFKiZtm1DVfcLq9imlrtA8nq4lVGBwhp0-XBAdg3N_PRXjprlmTOnmw7r1W64g4CUpXh9CypR-1jtPumxd-kvDNOWFUCONhtjYzqt0pglKGiqZBdYQbsuLRLTxN2zQXSOyGb8n8BYn8?purpose=inline)

[docs.gatenox.com](https://docs.gatenox.com/gatenox-hub-wiki/id-node-how-to/create-and-complete-company-profile/manage-company-details?utm_source=chatgpt.com)

**4. CompanyDetails**

* Registration information.
* Incorporation date.
* Company category.
* Registered address.
* Capital details, when available.

**5. Pagination and States**

* Next/previous page.
* Loading indicator.
* No results found.
* API error message.

Suggested React project structure:

```
client/
 ├── src/
 │   ├── components/
 │   │   ├── SearchBar.jsx
 │   │   ├── FilterPanel.jsx
 │   │   ├── CompanyCard.jsx
 │   │   └── Pagination.jsx
 │   ├── pages/
 │   │   ├── Home.jsx
 │   │   └── CompanyDetails.jsx
 │   ├── services/
 │   │   └── api.js
 │   ├── App.jsx
 │   └── main.jsx
 └── package.json
```

## **4. Search engine architecture**

This is one of the most important parts of the application.

We should support three types of search:

|   Search type   |   Example   |
| --- | --- |
|   Exact search   |   Infosys Limited   |
|   Partial search   |   Infosys   |
|   Fuzzy search   |   Infosis   |

**Recommended engine: Fuse.js**

Fuse.js is a lightweight JavaScript library that supports approximate string matching.

Example:

JavaScript

```
const fuse = new Fuse(companies, {
  keys: ["companyName", "cin"],
  threshold: 0.3,
  ignoreLocation: true
});

const results = fuse.search("Infosys");
```

Explanation:

* `companies`: our company dataset.
* `keys`: fields that should be searched.
* `threshold`: controls how tolerant the search is of spelling differences.
* `ignoreLocation`: prevents a match from being penalized just because it occurs later in a string.
* `search()`: returns matching records with relevance scores.

We can tune the threshold after testing actual company names.

**Important architectural decision:** If the FileSure API provides a company-name-to-CIN search endpoint, we should use that as the authoritative lookup instead of downloading and indexing the entire Indian company registry ourselves.

I found a public FileSure API platform page that describes company master data and name-to-CIN/DIN resolution. It also advertises a sandbox on real data.

FileSure API+1

See: [FileSure API platform](https://api.filesure.in/?utm_source=chatgpt.com).

This could be especially important because the assignment may be designed around the company's own API.

## **5. Dataset handling**

We have two possible approaches. We'll choose based on the assignment's supplied resources.

**Option A: Local dataset (recommended for a self-contained prototype)**

Use a CSV or JSON file containing company records.

Example dataset:

JSON

```
[
  {
    "cin": "L74110KA2013PLC096530",
    "companyName": "Example Technologies Limited",
    "status": "Active",
    "state": "Karnataka",
    "companyType": "Public",
    "listed": true
  },
  {
    "cin": "U72900KA2020PTC123456",
    "companyName": "Sample Solutions Private Limited",
    "status": "Active",
    "state": "Karnataka",
    "companyType": "Private",
    "listed": false
  }
]
```

These are illustrative records, not verified company registrations.

Dataset processing:

1. Read the CSV or JSON file.
2. Validate required fields.
3. Normalize company names and status values.
4. Remove duplicate records using CIN as the unique identifier.
5. Load the records into the search service.
6. Apply search and filtering.

**Option B: FileSure API integration**

If the assignment expects real company information, this is likely the more appropriate approach.

The FileSure API platform advertises:

* Company master data.
* Company name-to-CIN resolution.
* Director information.
* Company filings.
* Charges and financial information.

It provides a sandbox for testing against real registry data.

FileSure API+1

My recommendation is to prioritize the supplied dataset or API specified by the assignment. Don't spend time collecting millions of company records unnecessarily.

### **Data flow**

**CSV / JSON / External API**

**Data validation and normalization**

**Search service / data access layer**

**Filtered company records**

**Frontend results**

For the initial version, we don't need MongoDB or PostgreSQL if the data is read-only and the dataset is manageable.

## **6. Filtering logic**

Searching and filtering should work together.

For example, a user searches for:

`Infosys`

Then selects:

* State: Karnataka
* Status: Active
* Company type: Public

The application should return only records matching all selected conditions.

Example filtering logic:

JavaScript

```
const filteredCompanies = companies.filter(company => {
  const matchesState =
    !state || company.state === state;

  const matchesStatus =
    !status || company.status === status;

  const matchesType =
    !type || company.companyType === type;

  return (
    matchesState &&
    matchesStatus &&
    matchesType
  );
});
```

This example assumes the search results have already been obtained.

**Recommended filtering rules:**

|   Filter   |   Logic   |
| --- | --- |
|   Company name   |   Fuzzy/partial matching   |
|   CIN   |   Exact or partial matching   |
|   State   |   Exact matching   |
|   Status   |   Exact matching   |
|   Company type   |   Exact matching   |
|   Listed status   |   Boolean matching   |

We should also implement:

* Multiple filters simultaneously.
* Clear all filters.
* Result count.
* Pagination.
* Sorting by company name.
* Empty-result handling.

For small datasets, filtering can happen in memory. For large datasets or API-backed search, filtering and pagination should happen on the backend or through supported API query parameters.

## **7. Backend API design**

Our Express backend should expose a small set of endpoints.

|   Method   |   Endpoint   |   Purpose   |
| --- | --- | --- |
|   GET   |   `/api/companies/search?q=`   |   Search companies   |
|   GET   |   `/api/companies/:cin`   |   Get company details   |
|   GET   |   `/api/companies/filters`   |   Get available filter values   |
|   GET   |   `/api/health`   |   Check server status   |

Example request:

```
GET /api/companies/search?q=Infosys&state=Karnataka
```

Example response:

JSON

```
{
  "success": true,
  "total": 1,
  "data": [
    {
      "cin": "L74110KA2013PLC096530",
      "companyName": "Example Technologies Limited",
      "status": "Active",
      "state": "Karnataka"
    }
  ]
}
```

The response is illustrative.

### **Important security decision**

If we integrate the FileSure API, the API key must stay on the backend.

```
Frontend → Our Express API → FileSure API
```

Never expose the API key in React code, browser requests, or a public GitHub repository.

Store it in a backend `.env` file during development and environment variables during deployment.

## **8. Deployment architecture**

I recommend using GitHub for source control, Vercel for the frontend, and Render for the backend.

**User's Browser**

Opens the deployed application

![Vercel Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/8TAj-zf1VCcSSsYlZU2FV-jgicMp4LL_P-wmFbyR9IoRDHWEr8znucI68J8OVBYnfpzuoVsHAQ5wQHWY9RfLOM8QGxEGWJfKfpya1kumRWPhhxAQdF-HG19aKEuZXcG5bTok40Pe5u1NVNM4gJ0hsxlLoP7r5m5EalRWYQSX2Ds?purpose=inline)

**Vercel – React Frontend**

Free Hobby plan for personal projects

![Render (@render) on X](https://images.openai.com/static-rsc-4/hRVDU732pISSSpo59J0rn00aWk2XCdmmtS4qbPZp5W-aAdPAV94Y9n4nJpp_iQCQtl4ZWLDClnfurZPirasXVzkVLXBkdJoVI6zPs6bdcS3xWdDgBzsBqtThHcMTCdszcnyBs6sQcajtovs2CJYd6AxgCRwSZtl9oitpqdsQvoc?purpose=inline)

**Render – Express Backend**

Free web service for testing and demos

**Dataset / FileSure API**

![Oakstone & Github | Executive Search for GTM SaaS](https://images.openai.com/static-rsc-4/HQnzkeZepdcbz6yki5F911xaI7qZFrq-EjoAnoh5focKQlZBBR_xVRxmdszYIh8CF9ZImt1zDUWQIDbeJm9vx6gJmTSUYpEpChiHmY_gLt1gXp9uq4lq-oxfEEM9g7FJhQpCYi7WHrUwBF9vcV_4-kwArSHYrPmmA6I2uBI6wFE?purpose=inline)

**GitHub – Source Code**

Push code to trigger deployments

Useful deployment platforms:

* [Vercel – Free Hobby plan](https://vercel.com/docs/plans?utm_source=chatgpt.com).
* [Render – Free deployment documentation](https://render.com/docs/free?utm_source=chatgpt.com).
* [GitHub – Code repository](https://github.com/?utm_source=chatgpt.com).

**Free-tier limitations to understand:**

* Render free web services spin down after 15 minutes without incoming traffic, so the first request can take around a minute to wake up.
    
    Render Docs+1
* Vercel Hobby is free, with usage limits.
    
    Vercel Documentation+1
* FileSure API's sandbox is advertised as free, but live API calls have published charges. The platform currently lists ₹5 for certain read operations.
    
    FileSure API+1

For an assignment demonstration, these free tiers should be sufficient, subject to their usage limits.

## **9. Recommended project folder structure**

Let's keep frontend and backend separate inside one GitHub repository.

```
filesure-company-search/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── App.jsx
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── data/
│   │   └── companies.json
│   ├── middleware/
│   ├── config/
│   ├── app.js
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json
```

This separation makes the code easier to understand, maintain, test, and extend.

## **10. Final technology decisions**

Here is the stack I recommend we actually implement.

|   Layer   |   Technology   |   Cost   |
| --- | --- | --- |
|   Frontend   |   React.js + Vite   |   Free   |
|   Styling   |   Tailwind CSS   |   Free   |
|   Backend   |   Node.js + Express   |   Free   |
|   Search   |   Fuse.js   |   Free   |
|   Data   |   Provided dataset / FileSure sandbox   |   Depends on source   |
|   API testing   |   Postman   |   Free tier   |
|   Version control   |   Git + GitHub   |   Free   |
|   Frontend hosting   |   Vercel   |   Free tier   |
|   Backend hosting   |   Render   |   Free tier   |

We will avoid unnecessary complexity such as:

* Microservices.
* Kubernetes.
* Redis.
* Elasticsearch.
* Complicated authentication systems.
* A database that isn't needed.

We can introduce a proper database later if the requirements justify it.

## **11. Implementation roadmap**

This is the order in which I suggest we develop the application.

**Development checklist**

0/10 completed

[ ]

Analyze the assignment and API documentation

Planning

[ ]

Finalize architecture and dataset format

Planning

[ ]

Set up React, Vite and Express

Setup

[ ]

Build the search interface

Frontend

[ ]

Implement company search engine

Backend

[ ]

Implement filters and pagination

Backend

[ ]

Integrate company details

Integration

[ ]

Test and fix errors

Testing

[ ]

Deploy frontend and backend

Deployment

[ ]

Prepare README and final submission

Submission

## **12. One important thing before implementation**

I found something particularly relevant: FileSure has its own developer API platform at [api.filesure.in](https://api.filesure.in/?utm_source=chatgpt.com).

This makes me suspect the assignment may expect you to integrate their API rather than create a company database from scratch.

I don't want us to make that assumption without checking.

**Please share the original FileSure assignment PDF or screenshots.**

I particularly want to verify:

1. Whether they provide a dataset or expect API integration.
2. Whether company-name search, CIN search, or both are mandatory.
3. Whether filtering, sorting and pagination are explicitly required.
4. Whether they expect a particular technology stack.
5. Whether they provide a sandbox API key and usage instructions.

**My recommendation:** Start with React + Node.js + Express, use the FileSure API if the brief requires it, and use Fuse.js only if we need local fuzzy search.

Once we verify the requirements, we'll freeze the architecture and start building the actual application from an empty project folder, one step at a time. 💻

* * *

**You:**

Now help me implement the FileSure application. I need a company search interface that supports current company names, previous names, CIN and LLPIN, with typo-tolerant matching. Also include state and company status filters, company details, and helpful empty states. Explain the implementation step by step.

* * *

**ChatGPT:**

# **FileSure – Implementation: Indian Company Search Application**

Let's start building the actual application! 🚀

We'll implement the features you requested:

**Application feature checklist**

Core scope

* Search current company names.
* Search previous company names.
* Search using CIN and LLPIN.
* Typo-tolerant search.
* Filter by Indian state.
* Filter by company status.
* View complete company details.
* Helpful loading, error and empty states.

## **1. Technology stack we'll use**

Let's keep the project beginner-friendly.

|   Component   |   Technology   |
| --- | --- |
|   Frontend   |   React.js + Vite   |
|   Styling   |   CSS   |
|   Backend   |   Node.js + Express   |
|   Search   |   Fuse.js   |
|   Dataset   |   JSON initially   |
|   API communication   |   Fetch API   |
|   Version control   |   Git + GitHub   |

We'll use plain CSS initially instead of adding Tailwind. This keeps the setup simple and helps you understand the styling.

**Important architecture decision:** The frontend will communicate with our Express backend. The backend will handle search, filters and company data. This also keeps any future FileSure API credentials private.

## **2. Understand the FileSure API before coding**

I checked the official [FileSure Developer Documentation](https://api.filesure.in/portal/docs?utm_source=chatgpt.com).

Good news: FileSure already provides much of the functionality we need.

|   Requirement   |   FileSure capability   |
| --- | --- |
|   Current company names   |   Company resolution API   |
|   Previous company names   |   Identity resolution   |
|   CIN search   |   Company resolution   |
|   LLPIN search   |   Company resolution   |
|   Typo-tolerant matching   |   Ranked search with match scores   |
|   State filter   |   Supported by resolution endpoint   |
|   Company status   |   Returned in company candidates   |
|   Company details   |   Company master-data endpoint   |
|   Name history   |   `nameHistory` in company details   |
|   CIN history   |   `cinHistory` in company details   |

The API uses Typesense-powered name search and returns ranked candidates with match scores. It also supports old company names and identifiers.

FileSure API+1

This means we don't need to build our own search engine from scratch.

### **API endpoints we'll use**

|   Endpoint   |   Purpose   |
| --- | --- |
|   `GET /v1/sandbox`   |   Load available test companies   |
|   `GET /v1/companies/resolve?q=`   |   Search companies   |
|   `GET /v1/companies/{cin}`   |   Fetch company details   |

The search endpoint accepts `q`, `state`, `city`, and `limit`. It supports CIN, FCIN and LLPIN identifiers.

FileSure API

**Our search strategy:**

1. Send the search query to FileSure.
2. Let FileSure resolve current names, former names and identifiers.
3. Receive ranked results.
4. Apply the selected status filter.
5. Display matching companies.
6. Fetch detailed information only when the user opens a company.

This is better than downloading a huge dataset and building our own search index.

# **3. Step 1 – Set up the development environment**

We'll use Windows PowerShell.

Make sure you have:

* Node.js (LTS version).
* VS Code.
* Git.
* A FileSure developer account.

Useful links:

* [Download Node.js](https://nodejs.org/?utm_source=chatgpt.com)
* [Download VS Code](https://code.visualstudio.com/?utm_source=chatgpt.com)
* [Download Git](https://git-scm.com/?utm_source=chatgpt.com)
* [FileSure Developer Portal](https://api.filesure.in/portal/docs?utm_source=chatgpt.com)

First, create your project.

Open VS Code terminal and execute:

powershell

```
mkdir filesure-company-search
cd filesure-company-search

npm create vite@latest client -- --template react

mkdir server
cd server

npm init -y
npm install express cors dotenv
npm install -D nodemon
```

Now configure the backend package.

Open `server/package.json` and add or update these properties:

JSON

```
{
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

Keep the existing package name and dependencies generated by npm.

Now install frontend dependencies:

powershell

```
cd ../client
npm install
```

Install Fuse.js only if we later need a local fallback search. We won't need it for the primary FileSure API search.

## **4. Step 2 – Configure the project structure**

Create the following folders and files:

```
filesure-company-search/
│
├── client/
│   └── src/
│       ├── components/
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   └── companies.js
│   │   ├── services/
│   │   │   └── filesure.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
└── .gitignore
```

Why this structure?

* `routes`: handles incoming API requests.
* `services`: communicates with FileSure.
* `components`: reusable frontend components.
* `services/api.js`: connects React to our backend.
* `App.jsx`: controls the application interface.

## **5. Step 3 – Connect the FileSure API**

First, create a test API key.

Open the [FileSure Developer Portal](https://api.filesure.in/portal/docs?utm_source=chatgpt.com) and generate a test key beginning with `fsk_test_`.

The test key accesses a limited sandbox of real MCA records, with no wallet deduction for sandbox requests. The live search endpoint has a published per-call charge, so use the test key while developing.

FileSure API+1

Create `server/.env`:

```
PORT=5000
FILESURE_API_KEY=fsk_test_YOUR_KEY_HERE
```

Replace the placeholder with your actual test key.

Never share this key in screenshots or commit it to GitHub.

### **Create the FileSure service**

Open:

`server/src/services/filesure.js`

Paste:

JavaScript

```
import "dotenv/config";

const BASE_URL = "https://api.filesure.in/v1";

export async function filesureRequest(endpoint) {
  const apiKey = process.env.FILESURE_API_KEY;

  if (!apiKey) {
    throw new Error("FileSure API key is not configured");
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      "x-api-key": apiKey,
      "Accept": "application/json"
    },
    signal: AbortSignal.timeout(15000)
  });

  const result = await response.json();

  if (!response.ok) {
    const error = new Error(
      result.error?.message || "FileSure API request failed"
    );

    error.status = response.status;
    error.code = result.error?.code;

    throw error;
  }

  return result.data;
}
```

**What does this code do?**

1. Reads the API key from `.env`.
2. Connects to FileSure.
3. Sends the authentication header.
4. Waits for the response.
5. Checks whether the request succeeded.
6. Returns the company data.

We use `AbortSignal.timeout(15000)` to prevent requests from hanging indefinitely.

## **6. Step 4 – Implement company search and filters**

Now we'll build the main backend search logic.

Open:

`server/src/routes/companies.js`

Paste:

JavaScript

```
import express from "express";
import { filesureRequest } from "../services/filesure.js";

const router = express.Router();

// Search companies
router.get("/search", async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    const state = String(req.query.state || "").trim();
    const status = String(req.query.status || "").trim();

    const limit = Math.min(
      Math.max(Number(req.query.limit) || 20, 1),
      20
    );

    let companies = [];

    // If no search query, load sandbox records
    if (!q) {
      const data = await filesureRequest("/sandbox");

      companies = (data.companies || []).map(company => ({
        ...company,
        companyName: company.company,
        identifier: company.cin,
        status: company.companyStatus
      }));
    } else {
      // Build search parameters
      const params = new URLSearchParams({
        q,
        limit: String(limit)
      });

      if (state) {
        params.append("state", state);
      }

      const data = await filesureRequest(
        `/companies/resolve?${params.toString()}`
      );

      companies = (data.candidates || []).map(company => ({
        ...company,
        companyName: company.company || company.companyName,
        identifier: company.cin || company.llpin,
        status: company.companyStatus,
        state:
          company.state ||
          company.registeredAddress?.state ||
          ""
      }));
    }

    // Apply company status filter
    if (status) {
      companies = companies.filter(company =>
        String(company.status || "")
          .toLowerCase() === status.toLowerCase()
      );
    }

    // Apply state filter to sandbox records
    if (!q && state) {
      companies = companies.filter(company =>
        String(company.state || "").toLowerCase() ===
        state.toLowerCase()
      );
    }

    res.json({
      success: true,
      total: companies.length,
      data: companies
    });

  } catch (error) {
    console.error("Search error:", error.message);

    res.status(error.status || 500).json({
      success: false,
      message: error.status === 401
        ? "FileSure authentication failed. Check your API key."
        : error.status === 402
        ? "Insufficient API credits."
        : error.status === 403
        ? "This identifier is not available in the test sandbox."
        : "Unable to search companies. Please try again.",
      code: error.code || "SEARCH_ERROR"
    });
  }
});

// Get company details
router.get("/:identifier", async (req, res) => {
  try {
    const identifier = req.params.identifier;

    const company = await filesureRequest(
      `/companies/${encodeURIComponent(identifier)}`
    );

    res.json({
      success: true,
      data: company
    });

  } catch (error) {
    console.error("Company details error:", error.message);

    res.status(error.status || 500).json({
      success: false,
      message: error.status === 404
        ? "Company details were not found."
        : "Unable to load company details."
    });
  }
});

export default router;
```

### **Understand the search logic**

Consider this example:

```
User searches: "Zomato"

        ↓

React sends query to Express

        ↓

Express calls FileSure resolve API

        ↓

FileSure resolves the company identity

        ↓

Ranked candidates returned

        ↓

Our backend applies status filter

        ↓

React displays the results
```

The important distinction is that **we aren't treating a previous company name as a separate company**. The identity resolution service can return the current legal entity associated with an old name.

We also preserve the original API response fields, so we can use additional fields such as `matchScore` later.

### **Create the backend server**

Open:

`server/src/server.js`

JavaScript

```
import express from "express";
import cors from "cors";
import "dotenv/config";

import companyRoutes from "./routes/companies.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "FileSure server is running"
  });
});

app.use("/api/companies", companyRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

Start the backend:

powershell

```
cd server
npm run dev
```

Open this address in your browser:

[http://localhost:5000/api/health](http://localhost:5000/api/health?utm_source=chatgpt.com)

Expected response:

JSON

```
{
  "success": true,
  "message": "FileSure server is running"
}
```

Now test:

[View sandbox company records](http://localhost:5000/api/companies/search?utm_source=chatgpt.com)

You should receive the sandbox company list if your API key is configured correctly.

## **7. Step 5 – Connect React to our backend**

Open:

`client/src/services/api.js`

Add:

JavaScript

```
const API_URL = "http://localhost:5000/api";

export async function searchCompanies(params = {}) {
  const query = new URLSearchParams(params);

  const response = await fetch(
    `${API_URL}/companies/search?${query}`
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Search failed");
  }

  return result;
}

export async function getCompanyDetails(identifier) {
  const response = await fetch(
    `${API_URL}/companies/${encodeURIComponent(identifier)}`
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to load details");
  }

  return result;
}
```

This file keeps API communication separate from the UI.

That makes the frontend easier to maintain.

## **8. Step 6 – Build the search interface**

Now comes the visible part of the application.

We'll build:

* A professional header.
* Search input.
* State filter.
* Company status filter.
* Search results.
* Company details panel.
* Helpful empty and error states.

Open `client/src/App.jsx` and replace its contents:

JavaScript

```
import { useEffect, useState } from "react";
import {
  searchCompanies,
  getCompanyDetails
} from "./services/api";

import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [status, setStatus] = useState("");

  const [companies, setCompanies] = useState([]);
  const [availableStates, setAvailableStates] = useState([]);

  const [selectedCompany, setSelectedCompany] = useState(null);

  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");
  const [detailsError, setDetailsError] = useState("");

  async function loadCompanies(
    search = query,
    selectedState = state,
    selectedStatus = status
  ) {
    setLoading(true);
    setError("");
    setSelectedCompany(null);

    try {
      const result = await searchCompanies({
        q: search.trim(),
        state: selectedState,
        status: selectedStatus,
        limit: 20
      });

      setCompanies(result.data || []);

      // Preserve the complete sandbox state list
      if (!search.trim() && !selectedState && !selectedStatus) {
        const states = [
          ...new Set(
            (result.data || [])
              .map(company => company.state)
              .filter(Boolean)
          )
        ];

        setAvailableStates(states.sort());
      }

    } catch (err) {
      setCompanies([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCompanies("", "", "");
  }, []);

  async function openCompany(identifier) {
    setDetailsLoading(true);
    setDetailsError("");
    setSelectedCompany(null);

    try {
      const result = await getCompanyDetails(identifier);
      setSelectedCompany(result.data);
    } catch (err) {
      setDetailsError(err.message);
    } finally {
      setDetailsLoading(false);
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    loadCompanies();
  }

  function clearFilters() {
    setQuery("");
    setState("");
    setStatus("");
    loadCompanies("", "", "");
  }

  const companyInfo =
    selectedCompany?.masterData?.companyData || {};

  const nameHistory = selectedCompany?.nameHistory || [];
  const cinHistory = selectedCompany?.cinHistory || [];

  function historyName(item) {
    if (typeof item === "string") return item;

    return (
      item.name ||
      item.companyName ||
      item.oldName ||
      JSON.stringify(item)
    );
  }

  return (
    <div className="app">

      <header className="header">
        <div className="brand">
          <div className="brand-icon">F</div>
          <span>FileSure</span>
        </div>

        <span className="header-label">
          Indian Company Registry
        </span>
      </header>

      <main className="container">

        <section className="hero">
          <span className="eyebrow">
            COMPANY INTELLIGENCE
          </span>

          <h1>Find any Indian company.</h1>

          <p>
            Search company names, previous names,
            CIN and LLPIN to discover company information.
          </p>
        </section>

        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search company name, previous name, CIN or LLPIN..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        <section className="filters">

          <select
            value={state}
            onChange={e => {
              const value = e.target.value;
              setState(value);
              loadCompanies(query, value, status);
            }}
          >
            <option value="">All States</option>

            {availableStates.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={e => {
              const value = e.target.value;
              setStatus(value);
              loadCompanies(query, state, value);
            }}
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Strike Off">Strike Off</option>
            <option value="Under Liquidation">Under Liquidation</option>
            <option value="Dormant">Dormant</option>
          </select>

          <button
            type="button"
            className="clear-button"
            onClick={clearFilters}
          >
            Clear filters
          </button>

        </section>

        <section className="results-section">

          <div className="results-heading">
            <h2>Company Results</h2>

            <span>
              {companies.length} results
            </span>
          </div>

          {error && (
            <div className="error-state">
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <button onClick={() => loadCompanies()}>
                Try again
              </button>
            </div>
          )}

          {loading && (
            <div className="empty-state">
              <div className="spinner"></div>
              <h3>Searching companies...</h3>
              <p>Please wait while we retrieve the records.</p>
            </div>
          )}

          {!loading && !error && companies.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">⌕</div>
              <h3>No companies found</h3>
              <p>
                Try another company name, check the spelling,
                or remove some filters.
              </p>
              <button onClick={clearFilters}>
                Clear search and filters
              </button>
            </div>
          )}

          {!loading && companies.map((company, index) => (
            <article className="company-card" key={
              company.identifier || company.cin || index
            }>

              <div className="company-info">
                <h3>
                  {company.companyName || company.company}
                </h3>

                <p>
                  {company.identifier || company.cin}
                </p>

                <div className="company-meta">
                  <span>{company.state || "Location unavailable"}</span>
                  <span>{company.status || "Status unavailable"}</span>
                </div>
              </div>

              <button
                className="details-button"
                onClick={() =>
                  openCompany(
                    company.identifier || company.cin
                  )
                }
              >
                View details →
              </button>

            </article>
          ))}

        </section>

        {(detailsLoading || detailsError || selectedCompany) && (
          <section className="details-section">

            {detailsLoading && <p>Loading company details...</p>}

            {detailsError && (
              <div className="error-state">
                {detailsError}
              </div>
            )}

            {selectedCompany && (
              <>
                <h2>
                  {companyInfo.companyName ||
                    selectedCompany.company}
                </h2>

                <div className="details-grid">
                  <p>
                    <strong>CIN / LLPIN:</strong>{" "}
                    {selectedCompany.cin ||
                      selectedCompany.llpin ||
                      "Not available"}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {companyInfo.companyStatus ||
                      companyInfo.llpStatus ||
                      "Not available"}
                  </p>

                  <p>
                    <strong>Company Type:</strong>{" "}
                    {companyInfo.classOfCompany ||
                      companyInfo.companyType ||
                      "Not available"}
                  </p>

                  <p>
                    <strong>Incorporation Date:</strong>{" "}
                    {companyInfo.dateOfIncorporation ||
                      "Not available"}
                  </p>

                  <p>
                    <strong>Category:</strong>{" "}
                    {companyInfo.companyCategory ||
                      "Not available"}
                  </p>
                </div>

                <h3>Previous Company Names</h3>

                {nameHistory.length ? (
                  <ul>
                    {nameHistory.map((item, index) => (
                      <li key={index}>{historyName(item)}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No previous names listed in this record.</p>
                )}

                <h3>Previous CIN History</h3>

                {cinHistory.length ? (
                  <ul>
                    {cinHistory.map((item, index) => (
                      <li key={index}>{historyName(item)}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No previous CIN records listed.</p>
                )}

                <button
                  className="clear-button"
                  onClick={() => setSelectedCompany(null)}
                >
                  Close details
                </button>
              </>
            )}

          </section>
        )}

      </main>
    </div>
  );
}

export default App;
```

A few important implementation details:

* We use `useState` to manage search, filters and results.
* `useEffect` loads the sandbox records when the application opens.
* `loadCompanies()` handles all search and filtering requests.
* `openCompany()` fetches the full company profile only when needed.
* The previous-name and CIN history sections use the actual detail response rather than invented values.

The exact nested fields in a company record can vary by entity type and API response. We'll validate the returned sandbox JSON and refine the detail renderer accordingly.

## **9. Step 7 – Style the application**

Open `client/src/App.css`, remove the existing styles and paste:

CSS

```
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Inter, Arial, sans-serif;
  background: #f6f8fb;
  color: #172033;
}

button, input, select {
  font: inherit;
}

.header {
  height: 72px;
  background: white;
  border-bottom: 1px solid #e5e9f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8%;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 22px;
  font-weight: 750;
}

.brand-icon {
  background: #2457db;
  color: white;
  padding: 9px 14px;
  border-radius: 9px;
}

.header-label {
  color: #64748b;
  font-size: 14px;
}

.container {
  max-width: 1050px;
  margin: auto;
  padding: 65px 24px;
}

.hero {
  text-align: center;
  margin-bottom: 35px;
}

.eyebrow {
  color: #2457db;
  font-weight: 700;
  letter-spacing: 2px;
  font-size: 12px;
}

.hero h1 {
  font-size: 42px;
  margin: 16px 0;
}

.hero p {
  color: #64748b;
  line-height: 1.7;
}

.search-box {
  display: flex;
  background: white;
  padding: 10px;
  border: 1px solid #e1e6ef;
  border-radius: 12px;
  gap: 10px;
  box-shadow: 0 8px 25px rgba(0,0,0,.04);
}

.search-box input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  padding: 14px;
}

button {
  cursor: pointer;
}

.search-box button,
.details-button {
  background: #2457db;
  color: white;
  border: none;
  padding: 13px 22px;
  border-radius: 8px;
}

button:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.filters {
  display: flex;
  gap: 12px;
  margin: 25px 0 45px;
  flex-wrap: wrap;
}

.filters select {
  padding: 12px 16px;
  border: 1px solid #dce2ec;
  border-radius: 8px;
  background: white;
}

.clear-button {
  padding: 12px 16px;
  border: 1px solid #dce2ec;
  border-radius: 8px;
  background: white;
}

.results-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.results-heading span {
  color: #64748b;
}

.company-card {
  background: white;
  border: 1px solid #e5e9f0;
  border-radius: 12px;
  padding: 22px;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.company-info h3 {
  margin: 0 0 9px;
}

.company-info p {
  color: #64748b;
  font-size: 13px;
}

.company-meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 13px;
  color: #64748b;
}

.details-section {
  background: white;
  border: 1px solid #e5e9f0;
  border-radius: 12px;
  padding: 25px;
  margin-top: 30px;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 25px;
}

.details-grid p {
  line-height: 1.6;
}

.empty-state,
.error-state {
  text-align: center;
  background: white;
  border: 1px solid #e5e9f0;
  border-radius: 12px;
  padding: 55px 20px;
}

.empty-state p,
.error-state p {
  color: #64748b;
  line-height: 1.6;
}

.empty-state button,
.error-state button {
  background: #2457db;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 18px;
}

.empty-icon {
  font-size: 42px;
  color: #94a3b8;
}

.spinner {
  width: 30px;
  height: 30px;
  border: 3px solid #e2e8f0;
  border-top-color: #2457db;
  border-radius: 50%;
  animation: spin .8s linear infinite;
  margin: auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 650px) {
  .container {
    padding: 40px 16px;
  }

  .hero h1 {
    font-size: 30px;
  }

  .search-box {
    flex-direction: column;
  }

  .search-box button {
    width: 100%;
  }

  .company-card {
    align-items: flex-start;
    flex-direction: column;
  }

  .details-grid {
    grid-template-columns: 1fr;
  }

  .header {
    padding: 0 16px;
  }
}
```

## **10. Step 8 – Protect your API key**

Create a root `.gitignore`:

```
node_modules/
dist/
.env
server/.env
client/.env
.DS_Store
```

Also, make the frontend API URL configurable.

In `client/src/services/api.js`, replace the first line with:

JavaScript

```
const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";
```

This will help when we deploy the application later.

## **11. Step 9 – Run the complete application**

Open two terminals in VS Code.

**Terminal 1 – Backend**

powershell

```
cd server
npm run dev
```

Port 5000

**Terminal 2 – Frontend**

powershell

```
cd client
npm run dev
```

Port 5173

**Open your application**

[http://localhost:5173](http://localhost:5173?utm_source=chatgpt.com)

Open app

## **12. Step 10 – Test all required functionality**

Use this checklist to verify the application.

|   Test   |   Expected result   |
| --- | --- |
|   Search current company name   |   Matching company appears   |
|   Search former company name   |   Current company identity resolves   |
|   Search CIN   |   Correct company appears   |
|   Search LLPIN   |   Correct LLP appears   |
|   Search with spelling mistakes   |   Relevant ranked results appear   |
|   Select Karnataka   |   Results narrow to Karnataka   |
|   Select Active   |   Only active records appear   |
|   Combine filters   |   Both conditions apply   |
|   Open company details   |   Master data appears   |
|   Search invalid name   |   Helpful no-results message   |
|   API unavailable   |   Helpful error message   |
|   Clear filters   |   Search state resets   |

**A few things we must verify against actual API responses:**

1. The exact structure of `nameHistory` and `cinHistory`.
2. How LLP records represent their identifier and status.
3. The exact status values available in the dataset.
4. How registered state is represented in search candidates.

Our current implementation is a working foundation, but we should inspect the actual sandbox JSON before calling these cases fully tested.

## **13. What we should improve before final submission**

I recommend these improvements after the first version works:

|   Priority   |   Improvement   |
| --- | --- |
|   High   |   Display FileSure match score or relevance indicator   |
|   High   |   Handle LLP details separately   |
|   High   |   Show previous names and CIN history clearly   |
|   High   |   Add pagination or load-more functionality   |
|   Medium   |   Debounce search requests   |
|   Medium   |   Add sorting by company name   |
|   Medium   |   Show registered address   |
|   Medium   |   Improve mobile layout   |
|   Medium   |   Add automated API tests   |

One particularly important detail: the FileSure API's search endpoint returns a maximum of 20 candidates per request. Don't describe this as searching every Indian company locally; it is API-backed search.

FileSure API

## **14. Deployment plan**

Once local testing is successful:

1. Push the project to GitHub.
2. Deploy the React frontend using [Vercel](https://vercel.com/?utm_source=chatgpt.com).
3. Deploy the Express backend using [Render](https://render.com/?utm_source=chatgpt.com).
4. Add `FILESURE_API_KEY` as a backend environment variable.
5. Add `VITE_API_URL` to the frontend environment variables, pointing to the deployed backend.
6. Configure CORS to allow your deployed frontend domain.
7. Test the live application.

# **Let's implement this together**

I don't want you to execute all these steps blindly. Let's build and verify each part.

## **Our immediate milestone**

Step 1 – Project setup

**First, complete these three tasks:**

* [ ] Create the `filesure-company-search` folder.
* [ ] Set up the React frontend and Express backend.
* [ ] Generate your FileSure test API key and configure `.env`.

**Then tell me what happened.**

What's your current setup status?

[x]

I haven't started yet.

[ ]

Project folders created.

[ ]

Backend server is running.

[ ]

API connected successfully.

[ ]

I'm facing an error.

Continue implementation

We'll get the first working version running, verify actual FileSure responses, and then polish it into a professional take-home assignment submission. 💻

* * *

**You:**

Help me test the FileSure application thoroughly. Include exact searches, typo-based searches, previous-name searches, registration-number searches, combined filters, empty results, and responsive design. Explain how to identify and fix issues rather than assuming everything works.

* * *

**ChatGPT:**

# **FileSure – Complete Application Testing & Debugging Guide**

Now we're moving into one of the most important phases of your take-home assignment: **testing and quality assurance**.

Our goal is not simply to check whether the application opens. We need to prove that company search, historical-name resolution, registration-number lookup, filtering, company details, error handling, and responsive design actually work.

We'll approach this like a software engineer testing a real product.

**Testing objectives**

**Search accuracy**

Exact, partial and typo searches

**Historical records**

Previous company names

**Filtering**

State and company status

**Reliability**

Errors and edge cases

**Company details**

Correct registration information

**Responsive UI**

Mobile, tablet and desktop

## **1. First, understand how we'll test**

We'll use three testing levels:

1. **Frontend testing:** Does the interface behave correctly?
2. **Backend/API testing:** Does our server communicate with FileSure correctly?
3. **End-to-end testing:** Does the complete application return the correct company information?

Our testing tools:

|   Tool   |   Purpose   |
| --- | --- |
|   Browser   |   Test the user interface   |
|   Postman   |   Test backend endpoints   |
|   Chrome DevTools   |   Inspect errors and responsive layouts   |
|   VS Code terminal   |   Inspect server errors   |
|   Git   |   Save working versions   |

## **2. Test Case 1 – Exact company-name searches**

Start with common Indian company names.

Open your application:

`http://localhost:5173`

Enter these searches individually.

|   Search input   |   Expected behaviour   |
| --- | --- |
|   Infosys Limited   |   Find Infosys   |
|   Tata Consultancy Services Limited   |   Find TCS   |
|   Reliance Industries Limited   |   Find Reliance Industries   |
|   Wipro Limited   |   Find Wipro   |
|   HCL Technologies Limited   |   Find HCL Technologies   |
|   ICICI Bank Limited   |   Find ICICI Bank   |

These are test inputs, not guaranteed sandbox records. Verify each against the actual API response.

**What to verify:**

* Is the correct company returned?
* Is the legal company name displayed?
* Is the CIN correct?
* Is the company status displayed?
* Are there irrelevant results?
* Does the result show the right registered state?

**Expected result example**

**Infosys Limited**

Example only

CIN: L85110KA1981PLC013115

**Expected displayed fields**

* Company name: Infosys Limited
* Registration number: L85110KA1981PLC013115
* State: Karnataka
* Status: Verify against live returned data

The CIN above is a known example for testing the identifier lookup. Always validate the result against the registry/API rather than assuming the response is correct.

## **3. Test Case 2 – Typo-tolerant searches**

This is especially important because the application promises typo-tolerant matching.

Try these inputs:

|   Correct company   |   Typo-based input   |
| --- | --- |
|   Infosys   |   Infosis   |
|   Wipro   |   Wippro   |
|   Reliance   |   Relians   |
|   TCS   |   TCCS   |
|   HCL Technologies   |   HCL Technologys   |
|   ICICI Bank   |   ICICI Bnak   |

**Expected behaviour:**

The search engine should identify the intended company even when the spelling isn't perfect.

Check the following:

* Does the correct company appear near the top?
* Are match scores or relevance rankings sensible?
* Are unrelated companies incorrectly returned?
* Does a small spelling error prevent all results?

**Important debugging note:** Our earlier backend uses FileSure's search engine, not Fuse.js. Therefore, typo tolerance depends on the actual FileSure search response and ranking configuration.

If typo searches fail, don't immediately add another search library. First inspect the API response to determine whether the failure happens at the API or frontend level.

## **4. Test Case 3 – Previous company-name searches**

This is one of the most valuable features of the assignment.

A company may change its legal name while retaining its corporate identity.

Try:

|   Current company   |   Historical search input   |
| --- | --- |
|   Eternal Limited   |   Zomato   |
|   Eternal Limited   |   Zomato Limited   |

The Zomato-to-Eternal example is a useful historical-name test. Confirm the actual returned legal identity and historical record.

For each search, verify:

1. The historical name is accepted.
2. The correct current company is identified.
3. The returned CIN corresponds to the current legal entity.
4. The old name appears in the historical-name section.
5. The application doesn't display the old name as an unrelated company.

Also check that companies with no historical names display a friendly message rather than an empty broken section.

## **5. Test Case 4 – CIN and LLPIN searches**

We need to test registration identifiers separately from company-name searches.

### **CIN test**

Try:

```
L85110KA1981PLC013115
```

Expected: Infosys Limited, subject to confirmation by FileSure.

Also test:

* Full CIN.
* Partial CIN.
* CIN with lowercase letters.
* CIN with leading/trailing spaces.

### **LLPIN test**

Use an actual LLPIN from the FileSure sandbox or a returned LLP record.

I don't want to invent an LLPIN and give you a false expected result.

Test these formats:

```
[Actual LLPIN]
[Partial LLPIN]
[actual llpin in lowercase]
```

Expected behaviour:

* A valid LLPIN resolves to the correct LLP.
* The result displays the LLP name and identifier.
* The LLP status is displayed using the correct field.
* Opening details doesn't assume every entity is a conventional company.

Potential implementation issue

Our earlier `App.jsx` primarily reads company-specific fields. LLP records may have different fields, such as `llpin`, `llpName`, or `llpStatus`. We need to inspect the actual response and handle both entity types.

## **6. Test Case 5 – State and company-status filters**

Now test the filtering system.

### **State filter**

Try:

* Karnataka
* Maharashtra
* Delhi
* Tamil Nadu
* Telangana

For each selection, verify that every displayed company belongs to the selected state.

### **Company status filter**

Try:

* Active
* Strike Off
* Under Liquidation
* Dormant

These are test categories; some may not exist in the sandbox.

### **Combined filters**

This is particularly important.

Test these combinations:

|   Search   |   State   |   Status   |
| --- | --- | --- |
|   Infosys   |   Karnataka   |   Active   |
|   Reliance   |   Maharashtra   |   Active   |
|   Wipro   |   Karnataka   |   Active   |
|   ICICI   |   Maharashtra   |   Active   |
|   Empty search   |   Karnataka   |   Active   |

**Expected behaviour:** A record should appear only when it satisfies every selected filter.

### **How to identify filter bugs**

Suppose you select:

`Karnataka + Active`

But a Maharashtra company still appears.

Follow this debugging process:

1. Open Chrome DevTools using `F12`.
2. Select the Network tab.
3. Select Fetch/XHR.
4. Change the state filter.
5. Inspect the `/api/companies/search` request.
6. Check whether `state=Karnataka` was included.
7. Open the response and inspect the company's actual state.
8. If the API response is correct but the screen is wrong, investigate frontend rendering.
9. If the response is wrong, investigate backend filtering or API parameters.

**A likely issue in our previous implementation:** We pass the state to FileSure for query searches, but status filtering happens locally. This means we need to verify that the API actually returns enough candidates for the local status filter. Otherwise, valid companies might be omitted.

Also, status matching currently uses exact case-insensitive equality. If FileSure returns `ACTIVE` or `Active - Compliant`, our current filter might behave differently than expected.

A better normalizer for simple case differences is:

JavaScript

```
function normalizeStatus(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ");
}
```

Then compare:

JavaScript

```
normalizeStatus(company.status) ===
normalizeStatus(status)
```

Don't remove meaningful status differences. For example, `Active` and `Active - Compliant` should not automatically be treated as identical.

## **7. Test Case 6 – Company details**

Open several search results and inspect their profiles.

Verify:

|   Field   |   What to verify   |
| --- | --- |
|   Company name   |   Correct legal name   |
|   CIN / LLPIN   |   Correct registration identifier   |
|   Company status   |   Matches registry response   |
|   Incorporation date   |   Correct date format   |
|   Company category   |   Correct category   |
|   Registered address   |   Correct address   |
|   Previous names   |   Historical information   |
|   CIN history   |   Previous identifier information, if present   |

### **Test missing information**

Also test a company record that has incomplete information.

Expected:

* Display `Not available`.
* Don't display `undefined`.
* Don't show `null`.
* Don't crash the page.
* Don't display incorrect company details from another record.

**Important:** Verify that opening a result uses its actual identifier. Don't assume `company.identifier` is always a CIN; LLP records may require LLPIN.

## **8. Test Case 7 – Empty states and error handling**

A professional application should communicate clearly when something goes wrong.

Test these scenarios:

|   Scenario   |   Expected UI   |
| --- | --- |
|   Search a nonexistent company   |   No companies found   |
|   Search with random characters   |   No results   |
|   Search with blank input   |   Default dataset or clear guidance   |
|   Remove all filters   |   Original results return   |
|   Invalid identifier   |   Helpful error   |
|   API server stopped   |   Connection error   |
|   Incorrect API key   |   Authentication error   |
|   Slow API response   |   Loading indicator   |
|   Company details unavailable   |   Details error message   |

Try this invalid search:

```
XYZCompany987654321
```

Expected message:

**No companies found**

We couldn't find a company matching your search. Check the spelling or try a different company name or registration number.

Example of the desired UI

### **Test API failure manually**

1. Stop your backend server using `Ctrl + C`.
2. Refresh the frontend.
3. Try a company search.
4. Check whether the application shows a friendly error.
5. Restart the backend and try again.

If the page goes completely blank, that's a bug we need to fix.

## **9. Test Case 8 – Responsive design**

We need the application to work on desktop, tablet and mobile.

Open Chrome DevTools:

1. Press `F12`.
2. Click the device toolbar icon.
3. Select Responsive.
4. Enter the following viewport sizes.

**Viewport testing targets**

**Desktop**

## **1440**

px width

**Tablet**

## **768**

px width

**Mobile**

## **375**

px width

![Data Appending Services | Enrich Your Database | Acelerar | Acelerar](https://images.openai.com/static-rsc-4/QeMipLr3ukppqRVCYDtrw8Nx3MpxaeFpnGYcY5fs2ZoTLbp4qZJfBRXv_X0KnDsAmStRcJkVMO6txxXRencHFCIaz2mkErAc3PYGJAj3uU1Zf82cRwdNtDE3pNKsTTtYTbVEPjk30vxWj7yS7IINQe971qPX-cYJByqwdTkMwtc?purpose=inline)
![neo.tax Price, Reviews & Ratings - Capterra Israel 2026](https://images.openai.com/static-rsc-4/_aZr86kR_X4vC6UJoW-1JeFY0GMwB4yWbphUONo6W51Nx2MeKPKbh74_FZY9fjyRS_Urze3C8h4uizEmgK10sRA7dhRAB0BAmbHKhEYeJRyq_Z8cLEF8U5G0BBmVFbyfl-vLtvobb4v4OpGfLO2IY-EkR55RVKkWOGZpjR1GolI?purpose=inline)
![Company Search API - Attestr](https://images.openai.com/static-rsc-4/w8jRrrU-_d2vKg45XkequgxERzujksHOzhsSiwGAuxyuNdJZ90h0Ko3s6YyA-thbNffykK5cpElXwi75CCSs7a4fFpoJut7MqN1TO5U0gJvNmqAZquzFVgbKkT8h_gx7u5lHdFWWylUOUWdRISenFyuwh_N_PpX31GtXeVUesos?purpose=inline)

Check the following:

* Search input fits the screen.
* Search button doesn't overflow.
* Filters wrap correctly.
* Company cards don't overlap.
* Company names remain readable.
* Details sections fit mobile screens.
* No horizontal scrolling.
* Buttons are easy to tap.

Our earlier CSS already includes a mobile breakpoint at 650px, but tablet and intermediate widths still need to be tested.

If the details grid becomes cramped, add:

CSS

```
@media (max-width: 900px) {
  .details-grid {
    grid-template-columns: 1fr;
  }
}
```

If the page scrolls horizontally, inspect the offending element using DevTools rather than hiding the overflow globally. That helps identify the actual layout issue.

## **10. Test Case 9 – Backend API testing using Postman**

We shouldn't rely only on the browser.

Open Postman and create a GET request.

### **Test A: Search company**

```
GET http://localhost:5000/api/companies/search?q=Infosys
```

Expected response structure:

JSON

```
{
  "success": true,
  "total": 1,
  "data": []
}
```

The number of results and records will depend on the API response.

### **Test B: Search by state**

```
GET http://localhost:5000/api/companies/search?q=Infosys&state=Karnataka
```

### **Test C: Search by status**

```
GET http://localhost:5000/api/companies/search?q=Infosys&status=Active
```

### **Test D: Search using CIN**

```
GET http://localhost:5000/api/companies/search?q=L85110KA1981PLC013115
```

### **Test E: Health check**

```
GET http://localhost:5000/api/health
```

Expected: HTTP 200.

For each request, inspect:

* HTTP status.
* Response time.
* Response JSON.
* Company identifier.
* Search ranking.
* Error message, if applicable.

## **11. Important issues to check in our existing implementation**

Before declaring the project successful, I want you to pay special attention to these issues in the code we wrote earlier.

|   Potential issue   |   Why it matters   |   What to do   |
| --- | --- | --- |
|   Sandbox field mapping   |   API fields may differ from our assumptions   |   Inspect actual JSON   |
|   LLP details   |   LLPs may have a different response schema   |   Add LLP-specific rendering   |
|   Historical names   |   Search results may not expose all history   |   Fetch and inspect full details   |
|   State dropdown   |   Currently populated from initial sandbox results only   |   Build options from available API data   |
|   Status matching   |   Exact equality can miss differently formatted values   |   Normalize and validate status   |
|   Search race conditions   |   Older responses can overwrite newer searches   |   Use `AbortController`   |
|   Pagination   |   Only the first 20 candidates are requested   |   Add pagination if supported   |
|   Error handling   |   API errors may have different structures   |   Handle authentication, limits and network failures separately   |

### **Fix 1 – Prevent old searches overwriting new searches**

For example:

1. You search Infosys.
2. Before it finishes, you search Wipro.
3. The Wipro response arrives first.
4. The Infosys response arrives afterwards.

Without protection, the screen may show outdated results.

Use `AbortController` in the frontend API service:

JavaScript

```
export async function searchCompanies(
  params = {},
  signal
) {
  const query = new URLSearchParams(params);

  const response = await fetch(
    `${API_URL}/companies/search?${query}`,
    { signal }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Search failed");
  }

  return result;
}
```

Then in your React component, maintain a request controller and cancel the previous request before starting another.

JavaScript

```
const controllerRef = useRef(null);

async function loadCompanies(
  search = query,
  selectedState = state,
  selectedStatus = status
) {
  controllerRef.current?.abort();

  const controller = new AbortController();
  controllerRef.current = controller;

  setLoading(true);
  setError("");

  try {
    const result = await searchCompanies({
      q: search.trim(),
      state: selectedState,
      status: selectedStatus,
      limit: 20
    }, controller.signal);

    setCompanies(result.data || []);

  } catch (err) {
    if (err.name !== "AbortError") {
      setError(err.message);
      setCompanies([]);
    }
  } finally {
    if (!controller.signal.aborted) {
      setLoading(false);
    }
  }
}
```

Add `useRef` to the React import:

JavaScript

```
import { useEffect, useState, useRef } from "react";
```

This is a useful real-world improvement.

### **Fix 2 – Make the empty-state message more informative**

Instead of always showing the same message, distinguish between:

* No search entered.
* Search completed with no matches.
* Filters removed all results.
* API connection failed.

This makes the application much easier to use.

### **Fix 3 – Verify actual API field names**

This is especially important.

Don't assume:

JavaScript

```
company.companyName
company.status
company.state
```

are always populated.

Temporarily add:

JavaScript

```
console.log("Company search response:", result);
```

And in your backend:

JavaScript

```
console.log(
  "FileSure API response:",
  JSON.stringify(data, null, 2)
);
```

Use these logs during development, but don't expose API keys or sensitive information.

Inspect one company record and one LLP record. Then adjust your mapping based on actual returned fields.

## **12. Maintain a testing report**

For a company take-home assignment, documenting your testing is a good way to demonstrate engineering discipline.

Use this template:

|   Test ID   |   Test scenario   |   Expected   |   Actual   |   Status   |
| --- | --- | --- | --- | --- |
|   TC01   |   Exact name search   |   Correct company   |   Pending   |   Not tested   |
|   TC02   |   Partial name search   |   Relevant matches   |   Pending   |   Not tested   |
|   TC03   |   Typo search   |   Approximate match   |   Pending   |   Not tested   |
|   TC04   |   Previous name search   |   Current entity   |   Pending   |   Not tested   |
|   TC05   |   CIN search   |   Correct registration   |   Pending   |   Not tested   |
|   TC06   |   LLPIN search   |   Correct LLP   |   Pending   |   Not tested   |
|   TC07   |   State filter   |   Correct state   |   Pending   |   Not tested   |
|   TC08   |   Status filter   |   Correct status   |   Pending   |   Not tested   |
|   TC09   |   Combined filters   |   All conditions match   |   Pending   |   Not tested   |
|   TC10   |   Invalid search   |   Helpful empty state   |   Pending   |   Not tested   |
|   TC11   |   API failure   |   Error displayed   |   Pending   |   Not tested   |
|   TC12   |   Company details   |   Correct information   |   Pending   |   Not tested   |
|   TC13   |   Mobile layout   |   No overflow   |   Pending   |   Not tested   |
|   TC14   |   Tablet layout   |   Responsive layout   |   Pending   |   Not tested   |

Use these statuses:

* Pass
* Fail
* Needs fixing
* Not tested

## **13. Final quality checklist**

Before deployment, verify these five areas:

* [ ] Search results are accurate.
* [ ] Previous names resolve to the correct company.
* [ ] CIN and LLPIN searches work.
* [ ] Filters return correct results.
* [ ] Company details match the API.
* [ ] Empty states are helpful.
* [ ] Errors don't crash the application.
* [ ] Mobile and tablet layouts work.
* [ ] API keys aren't exposed.
* [ ] No unexpected console errors.
* [ ] GitHub repository contains no secrets.

## **Let's perform the actual testing now**

I suggest we don't mark any test as passed until we've seen the actual result.

**Your first task:**

1. Start your backend.
2. Start your frontend.
3. Open the application.
4. Search for `Infosys`.
5. Open Chrome DevTools → Network → Fetch/XHR.
6. Click the search request and inspect its Response.

Send me these three things:

* Screenshot of the application showing the search results.
* Screenshot of the Network response.
* Any error appearing in the VS Code terminal.

I'll inspect the results, identify incorrect field mappings or search issues, and give you the exact code corrections.

**Our target is a thoroughly tested application, not just an application that appears to work.** 💻

* * *

**You:**

My FileSure application is implemented and tested locally. Help me understand how to publish it using GitHub and Vercel for free. Explain the Git commands, repository setup, deployment configuration, and how to verify the public application.

* * *

**ChatGPT:**



* * *

**You:**

Act as a technical evaluator reviewing my FileSure take-home assignment. Evaluate the application's search functionality, architecture, usability, code quality, testing, and deployment. Identify genuine weaknesses and recommend practical improvements. Be honest and do not assume features work unless evidence supports them.

* * *

**ChatGPT:**

I'll evaluate your FileSure application as if I were a technical interviewer reviewing a take-home assignment for a Software Developer / Full Stack Developer position.

I'll be honest: **I won't give your application marks simply because a feature was implemented.** I'll distinguish between what is documented, what is technically plausible, and what has actually been demonstrated.

# **FileSure – Technical Evaluation**

Provisional review – source code not yet inspected

**Evaluation basis:** The React + Vite frontend, Node.js + Express backend, FileSure API integration, company search, filters, company details and planned GitHub/Vercel deployment discussed in our previous work.

I have not yet inspected your GitHub repository, run your application, or examined actual API responses. Therefore, the following is a preliminary technical assessment, not a verified code review.

## **1. Overall evaluation**

|   Evaluation area   |   Preliminary assessment   |
| --- | --- |
|   Search functionality   |   Needs API-level verification   |
|   Architecture   |   Good foundation   |
|   Usability   |   Promising, needs UI inspection   |
|   Code quality   |   Cannot verify without source   |
|   Testing   |   Test plan exists; execution evidence needed   |
|   Deployment   |   Planned architecture is reasonable; live deployment unverified   |

My initial impression is that the project has a sensible full-stack foundation. The biggest evaluation risk is whether the implementation handles real API data and edge cases reliably, rather than only demonstrating the expected workflow.

## **2. Search functionality**

High-priority evaluation area

Search is the central feature of this assignment. An evaluator will probably spend considerable time checking whether it produces accurate company results.

|   Feature   |   What I would evaluate   |   Potential weakness   |
| --- | --- | --- |
|   Exact-name search   |   Correct company returned   |   Incorrect API field mapping   |
|   Typo-based search   |   Relevant results despite spelling errors   |   Depends on API ranking   |
|   Previous-name search   |   Historical names resolve correctly   |   Historical names may require a separate detail lookup   |
|   CIN search   |   Exact registration match   |   Identifier normalization   |
|   LLPIN search   |   Correct LLP record   |   Company and LLP schemas may differ   |
|   State filter   |   Only matching state results   |   Inconsistent address formats   |
|   Status filter   |   Correct registration status   |   Inconsistent status labels   |
|   Combined filters   |   All selected conditions applied   |   Filters may be applied incorrectly   |

### **My biggest concerns**

**A. Previous-name search**

This is more complicated than ordinary name search.

For example, searching an older company name should ideally identify the current registered entity and show the historical name relationship.

Simply displaying a similar company name is not sufficient.

**Improvement:** Clearly distinguish between:

* Current legal name.
* Previous legal name.
* Historical name match.
* Current company identifier.

**B. Typo tolerance**

Don't assume typo tolerance works because the API supports ranked search.

Test variations such as:

```
Infosys
Infosis
Infossys
InfoSys Limited
```

Check whether the correct entity appears and whether irrelevant results dominate the list.

**C. Filter reliability**

Your earlier implementation applied some filters locally after receiving API results.

This introduces a possible limitation: if the API returns only a limited number of candidates, filtering locally may hide valid matches that exist beyond that candidate set.

**Improvement:** Prefer server-side filtering when supported by the API. Otherwise, implement pagination or clearly communicate the result limit.

**Evaluator verdict:** Search functionality is promising, but it needs actual request and response evidence before I would consider it reliable.

## **3. Architecture**

Good foundation

Your proposed architecture follows a sensible separation of responsibilities.

**React frontend**

UI, search input, filters, results and details

**Express backend**

Routes, validation, API integration and error handling

**FileSure API**

Company resolution and registration data

### **What is good**

1. Frontend and backend are separated.
2. API credentials are kept on the backend.
3. API integration is placed in a service layer.
4. Routes are separated from server initialization.
5. The frontend uses a dedicated API service.

These are good architectural decisions for a small full-stack application.

### **What I would improve**

|   Area   |   Recommended improvement   |
| --- | --- |
|   Validation   |   Validate search queries and identifiers on the backend   |
|   Error handling   |   Centralize API error handling   |
|   API integration   |   Add request timeouts and consistent response mapping   |
|   Security   |   Restrict CORS to the actual deployed frontend   |
|   Performance   |   Debounce search and cancel outdated requests   |
|   Scalability   |   Add pagination and caching where appropriate   |
|   Maintainability   |   Separate data normalization from route handlers   |

One particular concern is whether your application assumes the FileSure API response always has the same structure.

For example, these fields may not always exist:

JavaScript

```
company.company
company.cin
company.llpin
company.companyStatus
```

A robust application should handle missing or differently structured fields without crashing.

**Evaluator verdict:** The architecture is appropriate for the assignment. It does not need unnecessary microservices or complex infrastructure. Focus on reliability and clean separation of responsibilities.

## **4. Usability and user experience**

Requires visual inspection

I would evaluate the interface using these criteria:

|   Criterion   |   What good implementation looks like   |
| --- | --- |
|   Search visibility   |   Search box is immediately noticeable   |
|   Filters   |   Clear labels and intuitive controls   |
|   Loading   |   Visible loading indicator   |
|   Empty results   |   Helpful message and recovery action   |
|   Errors   |   Understandable error message   |
|   Results   |   Important company information is easy to scan   |
|   Details   |   Information is logically organized   |
|   Responsiveness   |   No overflow on mobile   |
|   Accessibility   |   Keyboard navigation and readable labels   |

### **Potential improvements**

**1. Improve search feedback**

When the user enters a search query, show the search state clearly.

For example:

* Searching for Infosys...
* 5 companies found.
* No companies found. Try another search.
* Unable to connect. Please try again.

**2. Improve result cards**

Prioritize:

* Company name.
* CIN/LLPIN.
* Registration status.
* State.
* View details action.

**3. Improve mobile responsiveness**

Test at:

* Desktop: 1440px.
* Tablet: 768px.
* Mobile: 375px.

A responsive page should not require horizontal scrolling to access search results or company information.

**Evaluator verdict:** A visually attractive interface is helpful, but usability is measured by how easily someone can find and understand company information.

## **5. Code quality**

This is the area I cannot fairly score without reading your actual code.

However, these are the things I would inspect.

|   Check   |   Expected standard   |
| --- | --- |
|   Component structure   |   Components have clear responsibilities   |
|   Naming   |   Meaningful variable and function names   |
|   API services   |   API logic is not duplicated across components   |
|   State management   |   Loading, errors and results are handled consistently   |
|   Error handling   |   No silent failures   |
|   Environment variables   |   Secrets are never exposed   |
|   Reusability   |   Repeated UI logic is extracted appropriately   |
|   Dead code   |   Unused functions and dependencies removed   |
|   Comments   |   Explain complex logic, not obvious statements   |

### **Three specific technical issues to investigate**

**1. Race conditions**

Imagine the user searches for Infosys and immediately searches for Wipro.

If the first request finishes last, its response could overwrite the second search.

Use `AbortController` to cancel outdated requests.

**2. Status normalization**

Different status representations may cause incorrect filtering.

A normalization function can help:

JavaScript

```
function normalizeStatus(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ");
}
```

However, don't treat semantically different statuses as equivalent.

**3. API error handling**

Your backend should distinguish between:

* Invalid API credentials.
* Rate limits.
* API service unavailable.
* Company not found.
* Unexpected response format.

Avoid showing users raw internal errors or stack traces.

## **6. Testing and reliability**

Execution evidence required

Having a testing checklist is a good start. However, a test plan is not the same as completed testing.

I would expect a test report containing actual inputs, expected results, observed results and pass/fail status.

Here is the test coverage I would expect:

|   Test   |   Input   |   Expected outcome   |
| --- | --- | --- |
|   TC01   |   Infosys   |   Relevant company result   |
|   TC02   |   Infosis   |   Relevant typo-tolerant result   |
|   TC03   |   Previous company name   |   Historical entity resolution   |
|   TC04   |   Valid CIN   |   Correct company   |
|   TC05   |   Valid LLPIN   |   Correct LLP   |
|   TC06   |   Karnataka + Active   |   Both conditions satisfied   |
|   TC07   |   Nonexistent company   |   Empty state   |
|   TC08   |   Blank query   |   Appropriate default or validation   |
|   TC09   |   Backend unavailable   |   Friendly error   |
|   TC10   |   Mobile viewport   |   Responsive layout   |
|   TC11   |   Rapid successive searches   |   Latest response displayed   |
|   TC12   |   Invalid identifier   |   Graceful handling   |

### **What would make your testing stronger?**

I recommend recording:

* Actual API response.
* Screenshot of each important test.
* Browser console errors.
* Network request status.
* Backend logs for failed requests.

Do not mark a test as passed just because the page did not crash.

For example, a typo search that returns a company but not the correct company should be recorded as a failure.

## **7. Deployment evaluation**

Your proposed GitHub + Render + Vercel architecture is reasonable for a free demonstration deployment.

However, these are the deployment checks I would perform:

|   Deployment criterion   |   What must be verified   |
| --- | --- |
|   GitHub   |   Correct files committed   |
|   Repository security   |   No exposed API keys   |
|   Vercel   |   Frontend production build succeeds   |
|   Render   |   Backend starts successfully   |
|   Environment variables   |   Correct values configured   |
|   CORS   |   Public frontend can access backend   |
|   API integration   |   Real searches work publicly   |
|   Refresh behavior   |   Page refresh doesn't break routing   |
|   Availability   |   Cold-start behavior is understood   |

A working localhost application does not automatically mean the public application works.

I would specifically test the complete flow:

**Public browser → Vercel frontend → Render backend → FileSure API → backend response → displayed results.**

That entire sequence must work before I consider deployment complete.

# **8. My improvement priorities**

If I were mentoring this project before final submission, I would prioritize the following:

**Priority 1 – Critical**

Must address

* Verify exact-name, typo and historical-name search against actual API responses.
* Confirm CIN and LLPIN lookups.
* Ensure API credentials are protected.
* Verify that combined filters return correct results.

**Priority 2 – Important**

Strongly recommended

* Handle outdated search requests.
* Add pagination or explain result limits.
* Improve API error messages.
* Test mobile layouts and accessibility.

**Priority 3 – Polish**

Additional improvement

* Add useful README documentation.
* Add screenshots and setup instructions.
* Add backend and frontend automated tests.
* Add deployment links and test evidence.

# **9. Provisional evaluator scorecard**

I would not assign a definitive score without inspecting the implementation. But this is the weighting I would use:

|   Evaluation category   |   Weight   |
| --- | --- |
|   Search functionality   |   30   |
|   Architecture   |   20   |
|   Usability   |   15   |
|   Code quality   |   15   |
|   Testing   |   10   |
|   Deployment   |   10   |
|   **Total**   |   **100**   |

**Current evaluation status**

# **Not yet scored**

The implementation and deployment evidence are needed before assigning a fair mark.

# **10. Let's conduct an actual code review**

I want to move beyond theoretical evaluation and inspect your actual project like a technical interviewer.

**Share your GitHub repository URL.**

I'll inspect the repository and evaluate:

1. Whether the folder structure and architecture are appropriate.
2. Whether the search implementation genuinely supports the requested features.
3. Whether API response handling is correct.
4. Whether the code contains avoidable bugs or security problems.
5. Whether the README and deployment setup are professional.
6. What an interviewer might criticize during a code review.

If the repository is private, upload the project ZIP instead, excluding `.env` files and all credentials.

**My goal is not to make the project look perfect on paper. It is to make sure you can confidently explain, demonstrate and defend every important technical decision during your FileSure evaluation.**

If you want, I can:

* Explain GitHub repo setup step-by-step
* Guide Vercel frontend deployment config
* Describe Render backend deployment process