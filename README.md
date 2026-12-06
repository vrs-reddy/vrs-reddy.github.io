# Rajasekhara Reddy | Enterprise AI Engineering Portfolio

**Data Scientist · AI/ML Engineer · Generative AI · Agentic AI · MLOps**

> Engineering intelligence. Delivering impact.

[Portfolio](https://vrs-reddy.github.io/) · [LinkedIn](https://linkedin.com/in/vrs-reddy) · [GitHub](https://github.com/vrs-reddy) · [Résumé PDF](https://vrs-reddy.github.io/resume.pdf)

## Overview

A professional portfolio showcasing 5+ years of experience developing enterprise machine learning, deep learning, NLP, multimodal RAG and agentic AI systems across Azure, AWS and Databricks. The website combines measurable business impact, technical case studies, professional experience, expertise, credentials and research concepts in a lightweight static application.

## Selected enterprise projects

| Company | Project | Core technologies | Reported impact |
|---|---|---|---|
| Solventum | Agentic AP mailbox automation | LangGraph, Azure AI Search, FastAPI, Fabric | 50% less manual review effort |
| Solventum | Procure-to-pay self-service assistant | Azure OpenAI, Document Intelligence, Teams | 80% routine query resolution |
| Solventum | Payment risk & anomaly detection | Random Forest, Python | 25% reduction in financial leakage |
| Nielsen | Behavioral similarity matching | ANNOY, Spark, Databricks | 75% lower latency, 90%+ precision |
| Nielsen | Anomaly detection & intelligent RCA | Isolation Forest, Gemini, RAG | Automated incident investigation |
| Publicis Sapient | Customer retention ecosystem | XGBoost, BERT, AWS | 10% lower churn, 7% higher cross-sell revenue |
| The Smart Cube | Marketing mix & pricing optimization | OLS, nonlinear optimization | 5% improvement in marketing ROI |

These case studies describe professional experience; this repository contains the portfolio website, not the underlying employer systems. Metrics are author-reported.

## Features

- Responsive enterprise design, dark/light themes and connected AI network illustration.
- Business impact dashboard, expandable case studies and professional timeline.
- Searchable multi-select filters for Company, Project Type, Project Name and Skills.
- Combined project and expertise skill registry with duplicate removal.
- Adaptive skill and route previews with expansion; compact career entries.
- Dedicated hash-based views, icon-only footer and email clipboard popup.
- PDF résumé, certifications, awards and professional links.
- No framework, build step, package installation, backend or database required.

## Tab navigation

The About view is the default landing page. Impact, Case studies, Experience, Expertise, Credentials, Research, Writing and Contact each display their own section. Hash links support direct navigation and browser back/forward history. No page reload or backend is required.

```mermaid
flowchart LR
    A[Navigation link] --> B[URL hash]
    B --> C[View controller]
    C --> D[Show selected section]
    C --> E[Hide other sections]
    C --> F[Highlight active navigation]
```

Career entries initially show two bullet points. Additional points expand above the Show less control. Project routes and skill tags fit a single row when collapsed and expand on demand. Email buttons copy the address and display a confirmation popup; a failure message appears if clipboard access is unavailable. The shared footer contains only five professional icons.

## Website architecture

```mermaid
flowchart TD
    U[Recruiters and visitors] --> P[GitHub Pages]
    P --> H[index.html]
    H --> C[CSS styles]
    H --> J[JavaScript engine]
    H --> R[PDF resume]
    J --> A[Case studies and expertise data]
    J --> F[Multi-select filters]
    J --> S[Responsive skill previews]
    J --> V[Tab navigation]
    J --> T[Theme management]
    T <--> L[Browser local storage]
    A --> F
    F --> D[Dynamic project cards]
```

GitHub Pages serves static assets. The browser renders the page and executes all interaction logic locally. The AI technologies described in the case studies are not runtime dependencies of the website.

## Project filtering architecture

```mermaid
flowchart TD
    A[Case studies] --> B[Normalized project records]
    A --> C[Project tags and mapped skills]
    D[Technical expertise] --> E[Merge deduplicate and sort]
    C --> E
    B --> F[Company type and name options]
    E --> G[Skills dropdown]
    F --> H[User selections]
    G --> H
    H --> I[OR within each filter]
    I --> J[AND across filters]
    J --> K{Matching projects?}
    K -->|Yes| L[Show matching cards]
    K -->|No| M[Show empty state]
    L --> N[Update result count]
    M --> N
```

Filter options are generated from the project records and expertise data. Empty selections do not restrict results. Expertise skills without matching project mappings can return zero results.

## Responsive skills workflow

```mermaid
flowchart TD
    A[Render skill tags] --> B[Measure available width]
    B --> C{All tags fit?}
    C -->|Yes| D[Show all tags]
    C -->|No| E[Reserve space for expansion button]
    E --> F[Show fitting tags and hide overflow]
    F --> G[Show + All skills]
    G -->|Click| H[Expand all skills]
    H -->|Show less| B
    I[ResizeObserver detects resize] --> B
```

## Technology stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3, CSS custom properties |
| Interactivity | Vanilla JavaScript |
| Network illustration | Inline SVG |
| Responsive skills | ResizeObserver |
| Theme persistence | Web Storage API |
| Hosting and version control | GitHub Pages, Git |

## Repository structure

```text
vrs-reddy.github.io/
├── index.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── resume.css
│   └── js/
│       └── main.js
├── resume.pdf
├── resume.html
├── README.md
├── LICENSE.txt
└── .nojekyll
```

## Local development

After the source files have been pushed, clone the repository:

```bash
git clone https://github.com/vrs-reddy/vrs-reddy.github.io.git
cd vrs-reddy.github.io
python -m http.server 8000 --bind 127.0.0.1
```

If the project already exists locally, run only the Python command from its root directory. Open http://127.0.0.1:8000/ or http://localhost:8000/. Press Ctrl+C to stop the server. The RR / AI logo intentionally links to the public site.

## Deployment workflow

```mermaid
flowchart LR
    A[Local source] --> B[Preview and validate]
    B --> C[Git commit]
    C --> D[Push to main]
    D --> E[GitHub Pages deployment]
    E --> F[Public HTTPS website]
```

### Initial publication

The repository has already been created. If it is empty and the local project has not been connected to GitHub, run:

```bash
git init
git add .
git commit -m "Launch enterprise AI portfolio"
git branch -M main
git remote add origin https://github.com/vrs-reddy/vrs-reddy.github.io.git
git push -u origin main
```

If origin already exists, inspect it with `git remote -v`. If the remote already contains commits, clone it first and copy the source files into the clone; preserve existing history and do not force-push.

In [Settings > Pages](https://github.com/vrs-reddy/vrs-reddy.github.io/settings/pages), choose **Deploy from a branch**, select **main** and **/(root)**, and save. Monitor the Actions tab for deployment status. After successful publication, visit https://vrs-reddy.github.io/.

### Future updates

```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```

GitHub Pages republishes changes from the publishing branch. For README-only changes, use `git add README.md` instead.

## Maintenance

| Requirement | File |
|---|---|
| Introduction, experience, impact and credentials | `index.html` |
| Theme and responsive layout | `assets/css/style.css` |
| Projects and mappings | `assets/js/main.js` (`cases` and `projectSkills`) |
| Expertise and interactions | `assets/js/main.js` |
| Replace résumé | `resume.pdf` (retain filename) |
| Optional HTML résumé | `resume.html`, `assets/css/resume.css` |
| Static publishing configuration | `.nojekyll` |

## Publication notes

Verify employer disclosure permissions and reported metrics, replace dummy certification links and verify the Medium profile URL, and review the sample résumé. Research concepts and sample articles remain placeholders until completed. Do not publish confidential data, credentials or proprietary employer code. All files in a public repository are public.

## License

See [LICENSE.txt](LICENSE.txt) for template licensing. Employer trademarks, professional content and third-party materials are not automatically covered by the template license.

## Connect

[Portfolio](https://vrs-reddy.github.io/) · [LinkedIn](https://linkedin.com/in/vrs-reddy) · [GitHub](https://github.com/vrs-reddy) · [Email](mailto:vrsreddy775@gmail.com)

---

*Engineering intelligence. Delivering impact.*
