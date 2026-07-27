# 🛡️ AI Safety Inspector

> **An AI-powered Chrome Extension that transforms complex legal agreements into transparent, explainable, and actionable insights.**

<p align="center">

![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![Platform](https://img.shields.io/badge/Platform-Chrome%20Extension-blue)
![Manifest](https://img.shields.io/badge/Manifest-V3-success)
![AI](https://img.shields.io/badge/AI-Coming%20Soon-purple)

</p>

---

## 📌 Problem Statement

Every day, millions of users accept **Terms & Conditions** and **Privacy Policies** without reading them.

Legal agreements are intentionally long, difficult to understand, and filled with technical jargon. As a result, users unknowingly agree to:

- Third-party data sharing
- Hidden subscription renewals
- Liability waivers
- Policy changes without notice
- Restrictions on consumer rights

AI Safety Inspector aims to bridge this gap by transforming lengthy legal documents into concise, explainable, and actionable insights — **before users click Accept**.

---

## 💡 Our Solution

AI Safety Inspector is an intelligent Chrome Extension that analyses legal documents directly inside the browser.

Instead of asking users to manually interpret hundreds of clauses, the extension automatically:

1. Extracts the legal document from the webpage
2. Cleans irrelevant content and noise
3. Detects whether the page contains a legal agreement
4. Processes the document using AI
5. Identifies risky clauses by category
6. Generates a **Contract Risk Score**
7. Explains every detected risk in plain language
8. Helps users make informed decisions before accepting

---

## 🔄 Live Workflow

```text
                 User
                  │
                  ▼
          Chrome Extension
                  │
           Click "Scan Page"
                  │
                  ▼
              popup.js
          (UI Controller)
                  │
    chrome.tabs.sendMessage()
                  │
                  ▼
             content.js
          (Content Script)
                  │
       DOM Content Extraction
     article → main → section → body
                  │
                  ▼
       Text Processing Layer
     cleanText() · detectLegalPage()
                  │
                  ▼
         [Upcoming] AI Analysis Engine
                  │
                  ▼
         [Upcoming] Risk Classification
                  │
                  ▼
        [Upcoming] Recommendation Engine
                  │
                  ▼
        [Upcoming] Interactive Dashboard
```

---

## 🏗️ System Architecture

```text
                    Chrome Extension
                           │
          ┌────────────────┴────────────────┐
          │                                 │
       popup.js                        content.js
    (UI Controller)               (Runs inside webpage)
          │                                 │
          └────────────────┬────────────────┘
                           │
                  Text Processing
                 services/textProcessor.js
                           │
               [Upcoming] AI Analysis Engine
                           │
                 [Upcoming] Risk Classification
                           │
                [Upcoming] Recommendation Engine
                           │
                 [Upcoming] Interactive Dashboard
```

---

## ⚙️ Engineering Workflow

```text
popup.js
      │
      ▼
chrome.tabs.sendMessage({ action: "extractData" })
      │
      ▼
content.js → extractPageData()
      │
      ├── extractText()
      │       Tries selectors: article → main → section → body
      │       Uses first element with >500 characters
      │
      ├── cleanText()
      │       Removes extra whitespace and noise
      │
      ├── detectLegalPage()
      │       Keyword matching against legal terms
      │
      └── extractMetadata()
              Captures page title and URL
      │
      ▼
Structured JSON Response
      │
      ▼
popup.js renders results
```

### Engineering Decisions

**Why Manifest V3?**
- Improved security model and sandboxed execution
- Future-proof Chrome Extension standard
- Better background process management

**Why `article → main → section → body`?**
Instead of dumping the entire DOM, the extension prioritises semantic HTML containers. This maximises content signal quality while filtering out navigation bars, footers, and ads.

**Why modular architecture?**
Each layer has a single responsibility:
- `popup.js` — UI only
- `content.js` — DOM extraction and preprocessing
- `services/textProcessor.js` — reusable text utilities
- `background.js` — async tasks (upcoming)

This makes the system easy to test, maintain, and scale into AI integration.

---

## 🚧 Current Progress

### ✅ Phase 1 — Chrome Extension Foundation

- [x] Manifest V3 configuration
- [x] Popup UI (HTML + CSS + JS)
- [x] Content Script setup
- [x] Chrome Messaging (`popup.js` ↔ `content.js`)
- [x] Smart DOM Extraction Engine (`article → main → section → body`)
- [x] Metadata Extraction (title, URL, source element)
- [x] Legal Page Detection (keyword-based)

---

### 🚧 Phase 2 — Document Processing

- [x] Text Cleaning (whitespace normalization)
- [x] Word Counter (`countWords()`)
- [x] Text Processor Service (`services/textProcessor.js`)
- [ ] Intelligent Sentence Chunking
- [ ] Boilerplate Removal
- [ ] Token Estimation for LLM input

---

### ⏳ Phase 3 — AI Integration

- [ ] LLM API Integration (Gemini / OpenAI)
- [ ] Prompt Engineering for legal analysis
- [ ] Structured JSON Response Parser
- [ ] Retry Logic for failed requests
- [ ] Streaming Responses

---

### ⏳ Phase 4 — Risk Engine

- [ ] Clause Classification by category
- [ ] Risk Categories (Data Sharing, Hidden Fees, Auto Renewals, etc.)
- [ ] Contract Risk Score (0–100)
- [ ] Recommendation Engine

---

### ⏳ Phase 5 — Dashboard

- [ ] Interactive Risk Meter
- [ ] Highlighted Risky Clauses
- [ ] Expandable Plain-Language Explanations
- [ ] Scan History
- [ ] Export Report (PDF / JSON)

---

## 📂 Repository Structure

```text
AI-Safety-Inspector/
│
├── manifest.json
│       Extension configuration (Manifest V3)
│
├── popup.html
│       User Interface
│
├── popup.css
│       Popup Styling
│
├── popup.js
│       Handles user interaction and renders results
│
├── content.js
│       Executes inside webpages.
│       Responsible for DOM extraction and preprocessing.
│
├── background.js
│       Background service worker (reserved for async tasks)
│
├── services/
│       └── textProcessor.js
│               Shared text utilities:
│               cleanText(), countWords(), splitIntoChunks()
│
└── icons/
        Extension icon assets (16px, 48px, 128px)
```

---

## 🗺️ Development Timeline

```text
Phase 1                 Phase 2              Phase 3 - 5
──────────────────────  ───────────────────  ──────────────────────────
✅ Extension Scaffold   🚧 Text Processing   ⏳ AI + Risk + Dashboard
✅ DOM Extraction       🚧 Chunking
✅ Chrome Messaging     ⏳ Token Estimation
✅ Legal Detection
✅ Metadata Extraction
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Extension | Chrome Extension APIs (MV3) | Browser integration, scripting, messaging |
| Frontend | HTML5 + CSS3 | Popup user interface |
| Logic | JavaScript (ES6+) | DOM manipulation, messaging, utilities |
| Communication | `chrome.tabs.sendMessage` | Popup ↔ Content Script messaging |
| Text Processing | Vanilla JS | Cleaning, chunking, word counting |
| AI Analysis | LLM API *(upcoming)* | Semantic understanding of legal text |
| Risk Engine | NLP + Custom Logic *(upcoming)* | Clause classification and scoring |

---

## 🚀 Installation

> **Note:** The extension is currently in development. No public release yet.

To run the development build locally:

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/AI-Safety-Inspector.git
   ```

2. Open Google Chrome and navigate to:
   ```
   chrome://extensions/
   ```

3. Enable **Developer Mode** (top right toggle).

4. Click **"Load Unpacked"** and select the project folder.

5. The extension icon will appear in your Chrome toolbar.

6. Navigate to any Terms & Conditions or Privacy Policy page and click **"Scan Current Page"**.

---

## 🔭 Upcoming Features

- 🤖 AI-powered semantic clause analysis (LLM integration)
- 📊 Contract Risk Score (0–100)
- ⚠️ Risk category breakdown:
  - 🔒 Privacy Risks
  - 📤 Third-Party Data Sharing
  - 💳 Hidden Charges & Fees
  - 🔄 Automatic Renewals
  - ⚖️ Liability Waivers
  - 📝 Unilateral Policy Modifications
  - 🚫 User Rights Restrictions
- 💬 Plain-language explanations for every flagged clause
- 📄 PDF agreement analysis
- 🌐 Multi-language support
- 🗂️ Scan History
- 📤 Export Report (PDF / JSON)
- 📱 Mobile browser compatibility
- 🏢 Enterprise compliance dashboard

---

## 👨‍💻 Team

**Team Name:** `coder.exe`

| Name | Role |
|---|---|
| **Gavish Sharma** | AI & Project Lead |
| **Aashvi Nargotra** | Full Stack Developer |
| **Aaron Thomas** | UI/UX Designer |

---

## 🏆 Built For

**AI First Hackathon – Summer School '26**

Organised by:

- IIT Jammu
- Institute Incubation & Innovation Council (I3C)
- Techible

---

## 📄 License

This project is built for the AI First Hackathon. All rights reserved by **Team coder.exe**.

---

<p align="center">If you found this project interesting, consider giving it a ⭐ Star on GitHub!</p>