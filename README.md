# SmartFlow AI

### AI-Powered Personal Notes and Task Organiser

SmartFlow AI is a full-stack AI-powered productivity application that transforms unstructured notes into concise summaries and actionable tasks.

It helps users organise meeting notes, study plans, project discussions, and voice-note transcripts by identifying tasks, responsibilities, deadlines, and priorities.

**Developer:** Kwanele Mdletshe  
**Project:** The Innoverse Junior Developer Mini-Project  
**Development Period:** 28–30 December 2026  
**Estimated Development Time:** 2–3 hours per day
**Status:** Functional MVP

---
## System Workflow

```mermaid
flowchart LR
    A["1. User Input<br/>Meeting Notes | Study Notes<br/>Audio Recordings"] --> B["2. Audio Processing<br/>Gemini Transcription<br/>Editable Transcript"]

    A --> C["3. Notes Analysis<br/>React → FastAPI<br/>Pydantic Validation"]
    B --> C

    C --> D["4. AI Processing<br/>Google Gemini<br/>Summary and Task Extraction"]

    D --> E["5. Structured Output<br/>Task Title | Owner<br/>Due Date | Priority"]

    E --> F["6. Human Review<br/>Edit Tasks<br/>Correct or Remove Items"]

    F --> G["7. Data Persistence<br/>FastAPI + SQLAlchemy<br/>SQLite Database"]

    G --> H["8. Task Dashboard<br/>View | Filter | Prioritise<br/>Complete | Delete"]
```

## 1. Project Overview

Important tasks are often buried inside unstructured meeting notes, study plans, and project discussions.

Manually identifying responsibilities and deadlines can be time-consuming, especially when managing information across multiple notes.

SmartFlow AI addresses this problem by using a large language model to analyse unstructured text and extract actionable information.

The application combines AI-powered information extraction with persistent task management and human verification.

### Project Objectives

The main objectives are to:

1. Convert messy notes into concise summaries.
2. Extract actionable tasks from unstructured text.
3. Identify task owners and deadlines when available.
4. Organise tasks across multiple notes.
5. Track pending and completed tasks.
6. Help users identify important and overdue work.
7. Allow users to verify AI-generated information.

---

## 2. Features

### AI-Powered Note Analysis

- Paste meeting notes, study notes, or project discussions.
- Generate concise summaries using Google Gemini.
- Extract actionable tasks.
- Identify task owners when explicitly stated.
- Extract deadlines when available.
- Convert clear relative dates into calendar dates.
- Suggest task priorities.
- Preserve missing owners and deadlines as unspecified.
- Distinguish confirmed actions from speculative discussions.

### Task Management

- Save notes and extracted tasks.
- Retrieve tasks across multiple notes.
- Mark tasks as pending or completed.
- Update task priorities.
- Delete tasks.
- Filter tasks by completion status.
- View task statistics.
- Identify overdue tasks.

### Human Review

Before saving extracted tasks, users can:

- Edit task titles.
- Correct assigned owners.
- Modify deadlines.
- Change priorities.
- Remove unwanted tasks.

This provides a verification step before AI-generated information is stored permanently.

### Audio Transcription

SmartFlow AI also supports audio transcription.

Users can:

1. Upload a supported audio recording.
2. Convert spoken content into text.
3. Review and edit the transcript.
4. Analyse the transcript using Gemini.
5. Extract and save actionable tasks.

Audio transcription was included as an optional enhancement to the core notes-processing functionality.

---

## 3. Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | React |
| Frontend Language | TypeScript |
| Build Tool | Vite |
| Backend | FastAPI |
| Backend Language | Python |
| AI Model | Google Gemini |
| AI SDK | Google Gen AI SDK |
| Database | SQLite |
| ORM | SQLAlchemy |
| Data Validation | Pydantic |
| Version Control | Git |
| Repository Hosting | GitHub |

---

## 4. System Architecture

SmartFlow AI follows a modular full-stack architecture.

### Application Workflow

1. The user enters notes or uploads an audio recording.
2. Audio recordings are transcribed into editable text.
3. React sends the text to the FastAPI backend.
4. FastAPI validates the request using Pydantic.
5. The backend sends the notes to Gemini.
6. Gemini generates a summary and structured action items.
7. Pydantic validates the AI-generated response.
8. React displays the summary and extracted tasks.
9. The user reviews and corrects the extracted information.
10. Approved notes and tasks are saved in SQLite.
11. The dashboard retrieves and displays saved tasks.

### Frontend

React and TypeScript manage:

- User input
- Audio uploads
- AI analysis results
- Task review
- Task management
- Dashboard statistics
- Loading and error states

### Backend

FastAPI manages:

- REST API endpoints
- Request validation
- AI service communication
- Database operations
- Error handling

### AI Processing

Google Gemini performs:

- Text summarisation
- Action item extraction
- Task owner identification
- Deadline extraction
- Priority suggestions
- Audio transcription

The application uses structured AI responses validated against Pydantic schemas.

### Database

SQLite stores notes and tasks.

The database contains two main tables:

**Notes**
- ID
- Original text
- Summary
- Creation timestamp

**Tasks**
- ID
- Note ID
- Title
- Owner
- Due date
- Priority
- Status
- Creation timestamp

Each task references its original note through a foreign-key relationship.

This allows tasks from multiple notes to be managed in one place while preserving their source information.

---

## 5. Project Structure

```text
smartflow-ai/
|
|-- backend/
|   |-- app/
|   |   |-- api/
|   |   |   |-- notes.py
|   |   |   |-- tasks.py
|   |   |   `-- transcription.py
|   |   |
|   |   |-- models/
|   |   |   |-- note.py
|   |   |   `-- task.py
|   |   |
|   |   |-- schemas/
|   |   |   |-- note.py
|   |   |   `-- task.py
|   |   |
|   |   |-- services/
|   |   |   |-- ai_service.py
|   |   |   |-- note_service.py
|   |   |   |-- task_service.py
|   |   |   `-- transcription_service.py
|   |   |
|   |   |-- database/
|   |   |   |-- base.py
|   |   |   `-- connection.py
|   |   |
|   |   `-- main.py
|   |
|   |-- requirements.txt
|   `-- .env.example
|
|-- frontend/
|   |-- src/
|   |   |-- api/
|   |   |   |-- notes.ts
|   |   |   |-- tasks.ts
|   |   |   `-- transcription.ts
|   |   |
|   |   |-- components/
|   |   |   |-- tasks/
|   |   |   |   `-- TaskDashboard.tsx
|   |   |   `-- AudioUpload.tsx
|   |   |
|   |   |-- App.tsx
|   |   |-- App.css
|   |   `-- index.css
|   |
|   |-- package.json
|   `-- vite.config.ts
|
|-- sample_notes/
|   |-- meeting.txt
|   |-- study.txt
|   |-- ambiguous.txt
|   `-- test_results.md
|
|-- .gitignore
`-- README.md
```

---

## 6. Installation and Setup

### Prerequisites

Ensure the following are installed:

- Python
- Node.js
- npm
- Git

A Google Gemini API key is also required.

### Clone the Repository

```bash
git clone https://github.com/kwanelemdletshe/smartflow-ai.git
cd smartflow-ai
```

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the environment.

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS/Linux:**

```bash
source .venv/bin/activate
```

Install the required Python dependencies:

```bash
python -m pip install -r requirements.txt
```

### Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add:

```env
GEMINI_API_KEY=your_actual_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Replace the placeholder with your actual Gemini API key.

Never commit the `.env` file to GitHub.

### Start the Backend

From the `backend` directory, run:

```bash
python -m uvicorn app.main:app --reload
```

The backend should be available at:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

### Frontend Setup

Open a second terminal.

Navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

The default development address is:

http://localhost:5173

Both the frontend and backend must be running for the complete application to function.

---

## 7. How to Use SmartFlow AI

### Analyse Notes

1. Open SmartFlow AI in your browser.
2. Paste meeting notes, study notes, or other text.
3. Click **Analyse Notes**.
4. Review the AI-generated summary.
5. Review the extracted action items.

### Review Extracted Tasks

Before saving:

1. Verify task titles.
2. Check assigned owners.
3. Check deadlines.
4. Adjust priorities if necessary.
5. Remove unwanted tasks.

### Save Notes and Tasks

Click **Save Notes & Tasks**.

The application stores the original note and its approved tasks in SQLite.

### Manage Saved Tasks

The dashboard allows users to:

- View all saved tasks.
- Filter pending and completed tasks.
- Mark tasks completed.
- Mark completed tasks pending again.
- Change task priorities.
- Delete tasks.
- View task statistics.

### Audio Transcription

1. Select a supported audio recording.
2. Click **Transcribe Audio**.
3. Review the generated transcript.
4. Correct transcription mistakes if necessary.
5. Click **Analyse Notes**.
6. Review and save the extracted tasks.

---

## 8. Design Decisions

### Why Python and FastAPI?

Python was selected because it is suitable for AI integration and backend development.

FastAPI provides a structured framework for building REST APIs and validating requests.

It also supports separating API endpoints from business logic and AI services.

### Why React and TypeScript?

React provides a component-based approach to building interactive user interfaces.

TypeScript introduces static typing, making it easier to manage API response structures and identify potential errors during development.

### Why Google Gemini?

Gemini was selected for its ability to process unstructured information and generate structured summaries and action items.

The application uses structured output validation to ensure responses match the expected schema.

### Why SQLite?

SQLite was selected because it provides persistent storage without requiring a separate database server.

This keeps the application relatively simple for a small demonstration project.

SQLAlchemy provides an object-relational mapping layer for database operations.

### Why Human Review?

AI-generated information is not always accurate.

During testing, the model occasionally interpreted speculative statements as confirmed tasks.

Human review allows users to correct or remove incorrect information before saving it.

---

## 9. How AI Was Used During Development

AI coding assistance was used throughout development.

It supported:

- Project planning and architecture design.
- Technology selection.
- Code generation and explanation.
- FastAPI endpoint development.
- React component development.
- Database modelling.
- Debugging Python import errors.
- Investigating Gemini API errors.
- Prompt engineering.
- Testing strategies.
- Documentation.

The application was developed incrementally.

Individual components were implemented, reviewed, and tested before moving to the next stage.

AI-generated suggestions were evaluated and adjusted based on observed application behaviour.

---

## 10. AI Mistake and How It Was Addressed

During testing with ambiguous meeting notes, Gemini initially interpreted speculative statements as confirmed tasks.

Examples included:

> We should probably improve the dashboard soon.

> Sarah mentioned that testing might be necessary.

The initial AI response extracted these statements as tasks and incorrectly assigned testing to Sarah.

However, the notes did not establish a confirmed testing assignment.

### Investigation

The original extraction prompt did not sufficiently distinguish between confirmed commitments and speculative discussions.

### Solution

The prompt was refined to:

- Extract clear actions and commitments.
- Distinguish confirmed tasks from suggestions.
- Avoid assigning owners based only on who mentioned an activity.
- Preserve missing owners and deadlines as null.
- Exclude speculative discussions from task extraction.

### Verification

The same ambiguous notes were analysed again.

The revised model generated two task entries instead of the four initially observed.

The revised summary also distinguished confirmed commitments from potential activities.

This demonstrated improved task selection, although AI-generated fields still require human verification.

### Lesson Learned

Structured output validation ensures that AI responses follow the expected data format.

However, schema validation alone does not guarantee that the extracted information is factually correct.

Prompt refinement, testing, and human review are important for building reliable AI applications.

---

## 11. Testing

SmartFlow AI was evaluated using three different sets of notes.

The test samples are available in:

`sample_notes/`

### Test 1: Meeting Notes

Tested:

- Summary generation.
- Action item extraction.
- Owner identification.
- Explicit deadline extraction.
- Exclusion of unrelated discussions.

Observed tasks included:

- Complete the dashboard.
- Review the database.
- Prepare the project presentation.

### Test 2: Study Notes

Tested:

- Extraction of personal study tasks.
- Deadline identification.
- Missing task owners.
- Task persistence.

Observed tasks included:

- Finish Python assignment.
- Complete database revision exercises.
- Prepare for AI assessment.
- Explore machine learning research.

Task deletion was also manually tested.

### Test 3: Ambiguous Notes

Tested:

- Missing owners.
- Missing deadlines.
- Speculative statements.
- Uncertain responsibilities.
- Prompt refinement.

The initial model extracted speculative tasks.

After refining the prompt, the model returned two task entries rather than four.

### Additional Functional Testing

The following behaviours were observed:

- Tasks from multiple notes appeared together.
- Explicit dates were preserved.
- Missing owners and deadlines displayed as unspecified.
- Task deletion was tested.
- Audio transcription was reported working successfully.

Priority editing and completion controls were implemented, but their persistence was not independently documented in the recorded test results.

Detailed observations and remaining verification items are available in:

`sample_notes/test_results.md`

---

## 12. Development Timeline

**Development Period:** 28–30 December 2026 (estimated)  
**Duration:** Approximately 3 days  
**Daily Development Time:** 2–3 hours  
**Estimated Total Development Time:** 6–9 hours  

Development time was not formally tracked.

The following dates and activities are an approximate reconstruction of the development process.

### Day 1: 28 December 2026

**Focus: Planning, Backend Setup and AI Integration**

**Estimated Time:** 2–3 hours

#### Activities

- Reviewed the mini-project requirements.
- Identified the core application features.
- Designed the initial application architecture.
- Selected Python, FastAPI, React, Gemini, and SQLite.
- Created the project structure in VS Code.
- Configured the Python virtual environment.
- Implemented initial FastAPI endpoints.
- Created Pydantic request and response schemas.
- Integrated Gemini for note analysis.
- Investigated initial API integration errors.

#### Challenges

The initial AI integration encountered API errors, including model availability issues.

These required investigating provider responses and updating the model configuration.

#### Outcome

Established the backend foundation and implemented the initial AI-powered notes processing workflow.

---

### Day 2: 29 December 2026

**Focus: Database and Frontend Development**

**Estimated Time:** 2–3 hours

#### Activities

- Configured SQLite using SQLAlchemy.
- Created Note and Task database models.
- Implemented database relationships.
- Developed note persistence endpoints.
- Implemented task CRUD functionality.
- Resolved Python module import errors.
- Installed Node.js and npm.
- Created the React application using Vite.
- Developed the initial notes interface.
- Connected React to FastAPI.
- Configured CORS.
- Added loading states and error handling.

#### Challenges

Database integration required understanding SQLAlchemy models, relationships, and sessions.

Python import errors also prevented the backend from starting correctly.

These issues were addressed by correcting imports and reviewing the project structure.

#### Outcome

Created a full-stack application with a React interface, FastAPI backend, and persistent SQLite storage.

---

### Day 3: 30 December 2026

**Focus: Task Management, AI Refinement and Testing**

**Estimated Time:** 2–3 hours

#### Activities

- Developed the task management dashboard.
- Added task statistics.
- Implemented task filtering.
- Added priority editing.
- Implemented task completion controls.
- Tested task deletion.
- Integrated audio transcription.
- Connected transcription to the notes editor.
- Added human review of extracted tasks.
- Tested three different sets of notes.
- Identified ambiguous AI extraction behaviour.
- Refined the AI extraction prompt.
- Retested the ambiguous notes.
- Prepared project documentation.
- Recorded testing observations.

#### Challenges

The AI initially converted speculative statements into confirmed tasks.

It also incorrectly inferred task ownership from someone mentioning an activity.

#### Solution

The extraction prompt was refined to distinguish confirmed actions from suggestions and to require clear evidence before assigning task owners.

#### Outcome

Improved AI extraction behaviour, completed the core task management workflow, and prepared the application for submission.

---

## 13. Development Approach

SmartFlow AI was developed incrementally.

Rather than generating the entire application automatically, individual components were implemented and tested progressively.

The development process followed these stages:

1. Requirements analysis.
2. Architecture planning.
3. Backend development.
4. AI integration.
5. Database implementation.
6. Frontend development.
7. Task management.
8. Functional testing.
9. Prompt refinement.
10. Documentation.

AI coding assistance was used to accelerate development while maintaining an understanding of the individual components.

---

## 14. Known Limitations

- AI-generated information may require correction.
- Relative deadline interpretation depends on the reference date provided to the AI.
- The application uses a local SQLite database.
- AI processing depends on provider availability.
- Saving notes and tasks uses multiple API requests, so partial saves are possible.
- The application does not include user authentication.
- Some functionality still requires additional automated testing.

---

## 15. Future Improvements

With additional development time, possible improvements include:

- Saving notes and tasks in a single database transaction.
- More automated tests for AI extraction.
- Improved handling of ambiguous deadlines.
- Better duplicate-task detection.
- Improved deployment configuration.
- More comprehensive API error handling.

These improvements were excluded from the initial implementation to prioritise the core project requirements.

---

## 16. Final Reflection

Developing SmartFlow AI provided practical experience in integrating AI models into a full-stack application.

The project involved backend development, frontend development, database integration, prompt engineering, debugging, and testing.

One of the most important lessons was that AI-generated information should not be trusted without verification.

Testing demonstrated that language models may interpret suggestions as confirmed commitments.

Refining the extraction prompt and introducing human review helped address this limitation.

The project prioritises the core requirements: accurate note analysis, actionable task extraction, and persistent task organisation.

---

## 17. Author

**Kwanele Mdletshe**

SmartFlow AI

Developed for The Innoverse Junior Developer Mini-Project.