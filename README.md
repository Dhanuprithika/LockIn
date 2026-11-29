# LOCKIN

> **Your goals. Your pace. Your future.**

An AI-powered personalised career development companion that helps students discover career paths, assess their existing skills, identify skill gaps, receive adaptive learning roadmaps, and build practical projects according to their abilities.

Developed for the **Build Your Career AI Hackathon** organised by **UnsaidTalks Education**.

---

## 📑 Table of Contents
- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [Application Workflow](#-application-workflow)
- [Personalised AI Career Agent](#-personalised-ai-career-agent)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Folder Structure](#-project-folder-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Environment Variables](#environment-variables)
  - [Frontend Setup](#frontend-setup)
  - [Backend Setup](#backend-setup)
- [API Documentation](#-api-documentation)
- [Screenshots & UI Walkthrough](#-screenshots--ui-walkthrough)
- [Demo Video](#-demo-video)
- [Feature Implementation Status](#-feature-implementation-status)
- [Future Enhancements](#-future-enhancements)
- [Contributors](#-contributors)

---

## 🎯 Problem Statement

Navigating modern tech career paths is overwhelming for students. They face:
- **Information Overload**: Endless tutorials, roadmaps, and certifications without clear direction.
- **Static & Generic Roadmaps**: One-size-fits-all roadmaps that do not account for individual strengths, past experience, or real-life weekly schedules.
- **The Skill-Gap Blindspot**: Students struggle to objectively assess where their abilities stand relative to industry expectations.
- **Tutorial Hell**: Learning theory without building appropriately levelled, practical projects that reinforce actual competence.

---

## 💡 Our Solution

**LOCKIN** bridges the gap between student aspirations and industry readiness through dynamic AI personalization:
1. **Accurate Skill Baseline**: Generates tailored assessments to evaluate current proficiency.
2. **AI Skill-Gap Intelligence**: Highlights exact conceptual and practical gaps for any targeted career path.
3. **Adaptive Roadmaps**: Breaks learning into digestible milestones fitted to custom daily/weekly availability.
4. **Project Recommendation Engine**: Matches hands-on project complexity directly to the student's evaluated stage.
5. **Continuous Re-Assessment**: Dynamically reshapes upcoming milestones as the student progresses.

---

## ✨ Key Features

### 1. Student Registration & Profile Creation
- Captures educational background, current experience, and career interests.
- Sets baseline preferences for time commitments and domain aspirations.

### 2. Career Discovery (Engineering & Technology)
- Explore tailored career tracks (e.g., Full Stack Engineer, AI/ML Engineer, Cloud & DevOps, Data Engineer).
- Extensible architecture designed to expand into other non-tech domains in the future.

### 3. Skill Assessment
- Generates dynamic diagnostic assessments aligned with claimed skills.
- Evaluates student answers, scores performance, and identifies knowledge retention levels.

### 4. AI Skill-Gap Analysis
- Benchmarks student evaluation against industry standards for the target role.
- Outlines clear, constructive feedback on strengths and weaknesses.

### 5. Adaptive Learning Roadmap
- Generates flexible schedules accommodating daily, weekly, and monthly availability.
- Structured into modular milestones.
- Triggers milestone reassessment to adapt upcoming modules based on real mastery.

### 6. Project Recommendation Hub
- Flexible project frequency: choose between once a month or once every two months.
- Recommends tailored project options matching student skill proficiency.
- Empowers students to choose their preferred challenge and build a tangible portfolio.

### 7. Progress Dashboard
- Holistic tracking: overall completion, skill-by-skill progress, assessment history, milestone completion, study hours, and learning streaks.

### 8. Personalised AI Career Agent
- Serves as an interactive mentor, tutor, and career advisor.
- Maintains context of student history, learning patterns, and bottlenecks to answer doubts and recalibrate roadmaps.

---

## 🔄 Application Workflow

```mermaid
flowchart TD
    A[Student Onboarding & Profile Creation] --> B[Career Discovery & Target Role Selection]
    B --> C[Skill Baseline Assessment]
    C --> D[AI Skill-Gap Analysis]
    D --> E[Personalised Adaptive Roadmap Generated]
    E --> F[Learning Milestones Execution]
    F --> G{Milestone Assessment}
    G -- Needs Review --> H[AI Recalibration & Focused Revision]
    H --> F
    G -- Passed --> I[Project Recommendation Hub]
    I --> J[Hands-on Project Execution]
    J --> K[Progress Dashboard & Next Milestone]
    K --> F
```

---

## 🤖 Personalised AI Career Agent

The **LOCKIN AI Career Agent** functions as a persistent, empathetic mentor and technical tutor:
- **Context-Aware Dialogue**: Maintains awareness of the student's background, current goals, and milestone status.
- **Real-Time Guidance**: Breaks down complex engineering concepts and offers targeted hints.
- **Dynamic Curriculum Updates**: Suggests immediate adjustments to roadmap timelines or resource difficulty based on assessment struggles.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Client [Frontend Layer]
        UI[Web Application / Dashboard]
    end

    subgraph Server [Backend Layer]
        API[API Gateway & Business Services]
        AgentEngine[AI Career Agent Engine]
        AssessEngine[Assessment & Gap Analyzer]
    end

    subgraph Intelligence [AI & LLM Services]
        LLM[LLM API Provider / Gemini]
    end

    subgraph Data [Storage Layer]
        DB[(Application Database)]
    end

    UI <-->|HTTP / REST / WebSocket| API
    API <--> AgentEngine
    API <--> AssessEngine
    AgentEngine <--> LLM
    AssessEngine <--> LLM
    API <--> DB
```

---

## 🛠️ Technology Stack

> *Note: In accordance with repository standards, only confirmed technologies and patterns are noted. Specific framework dependencies will be updated as packages are locked during MVP development.*

| Layer | Component / Tool | Details |
|---|---|---|
| **Frontend** | Modern Web Client | `[Stack under finalization: e.g., React / Next.js / Vite]` *(See `frontend/`)* |
| **Backend** | API Server & Business Logic | `[Stack under finalization: e.g., Node.js Express / Python FastAPI]` *(See `backend/`)* |
| **Database** | Relational / Document Store | `[Configurable via DATABASE_URL: PostgreSQL / MongoDB / SQLite]` |
| **AI / LLM** | LLM Provider Integration | Google Gemini API / OpenAI API (Pluggable AI layer) |
| **Environment** | Configuration Management | Dotenv (`.env` / `.env.example`) |
| **Version Control**| Git & GitHub | Modular folder structure with standard `.gitignore` |

---

## 📂 Project Folder Structure

```
LockIn/
├── .env.example          # Environment variables template
├── .gitignore             # Standard git ignore configuration
├── README.md              # Project documentation & overview
├── docs/                  # Architecture diagrams, design assets & previews
│   └── README.md
├── frontend/              # Frontend web application client
│   └── README.md
└── backend/               # Backend API, AI agents & business logic
    └── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+) or Python (v3.10+) depending on final package setup
- Git installed on your local machine
- API key for the chosen AI provider (e.g., Google Gemini or OpenAI)

### Environment Variables
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Update `.env` with your actual configuration:
   ```env
   PORT=5000
   AI_PROVIDER=gemini
   GEMINI_API_KEY=your_actual_key_here
   DATABASE_URL=your_database_url_here
   ```

### Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (example using npm)
npm install

# Start development server
npm run dev
```

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies (example using npm or pip)
npm install
# or for Python: pip install -r requirements.txt

# Start backend server
npm run dev
# or for Python: uvicorn main:app --reload
```

---

## 📡 API Documentation

Once the backend is running, API endpoints can be accessed and tested:
- **Base URL**: `http://localhost:5000/api`
- **Interactive Docs** *(if using FastAPI or Swagger/OpenAPI)*: `http://localhost:5000/docs`

Key route specifications will cover:
- `POST /api/auth/register` – Student registration & profile creation
- `GET /api/careers` – Career discovery pathways
- `POST /api/assessment/generate` – Dynamic skill assessment creation
- `POST /api/assessment/submit` – Evaluation and skill-gap scoring
- `GET /api/roadmap` – Adaptive learning schedule retrieval
- `POST /api/roadmap/adapt` – Milestone re-assessment recalibration
- `GET /api/projects/recommend` – Tailored project recommendations
- `POST /api/agent/chat` – Conversational AI Career Mentor

---

## 📸 Screenshots & UI Walkthrough

*(Screenshots will be added upon UI completion)*

| Dashboard View | Career Discovery & Roadmap |
|:---:|:---:|
| ![Dashboard Placeholder](docs/screenshots/dashboard_placeholder.png) | ![Roadmap Placeholder](docs/screenshots/roadmap_placeholder.png) |

| Skill Assessment & Gap Analysis | Project Hub & AI Agent |
|:---:|:---:|
| ![Assessment Placeholder](docs/screenshots/assessment_placeholder.png) | ![Agent Placeholder](docs/screenshots/agent_placeholder.png) |

---

## 🎥 Demo Video

[![Watch the Demo](https://img.shields.io/badge/Demo%20Video-Watch%20on%20YouTube-red?style=for-the-badge&logo=youtube)](https://youtube.com/)

*(Demo video link will be updated following final recording)*

---

## 📊 Feature Implementation Status

To provide full transparency on MVP vs planned roadmap items:

| Feature Area | Sub-Feature | Status |
|---|---|---|
| **Profile** | Student Registration & Experience Details | 🟡 In Progress / Scaffolded |
| **Career Discovery** | Engineering & Tech Tracks Explorer | 🟡 In Progress / Scaffolded |
| **Assessment** | Adaptive Diagnostic Skill Generator | 🟡 In Progress / Scaffolded |
| **Gap Analysis** | AI Benchmarking & Feedback | 🟡 In Progress / Scaffolded |
| **Roadmap** | Adaptive Milestone Scheduling (Day/Week/Month) | 🟡 In Progress / Scaffolded |
| **Projects** | Milestone Project Recommendation Hub | 🟡 In Progress / Scaffolded |
| **Dashboard** | Streak, Hours & Performance Analytics | 🟡 In Progress / Scaffolded |
| **AI Agent** | Contextual Career Mentor & Tutor | 🟡 In Progress / Scaffolded |
| **Integrations** | GitHub, LeetCode, LinkedIn Sync | 🔵 Planned (Post-MVP) |

**Legend:**
- 🟢 Implemented & Verified
- 🟡 In Progress / Scaffolded for Hackathon MVP
- 🔵 Planned Future Enhancement (Post-MVP)

---

## 🔮 Future Enhancements

- **GitHub Integration**: Automatically assess code quality, commit consistency, and open-source contributions.
- **LeetCode & Competitive Coding Integration**: Sync verified problem-solving statistics directly into skill evaluations.
- **LinkedIn Profile Synchronization**: Seamlessly import career history and export verified skill badges.
- **Expanded Career Domains**: Extend beyond Engineering and Technology to Design, Product Management, Finance, and Marketing.

---

## 👥 Contributors

- **LOCKIN Team** – Developed for the *Build Your Career AI Hackathon* organised by **UnsaidTalks Education**.

---
*Built with ❤️ for learners taking control of their future.*
