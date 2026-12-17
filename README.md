Got it — **no code boxes, no PowerShell script, no nested backticks** so you can just highlight from top to bottom, press **Ctrl + C**, and paste directly into `README.md` in VS Code!

---

# Incident & Service Status Tracker

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) operational dashboard built for engineering and DevOps teams to log service outages, triage incidents by severity, and track resolution lifecycles in real time.

## 1. Problem Statement & Overview

During service disruptions, engineering teams often lose visibility into active incidents across scattered chat threads. This application provides a centralized operational dashboard to report outages, monitor live system health metrics, filter incidents by severity or status, and update triage states from **Investigating** to **Resolved**.

## 2. Core Features & User Workflows

* **Live System Metrics Bar:** Displays real-time counts for *Total Logged*, *Active Incidents*, *Critical Unresolved*, and *Resolved* incidents.
* **Incident Logging (Create):** Form with client-side and schema-level validation for Incident Title, Affected Service, Severity (`Low`, `Medium`, `High`, `Critical`), and Description.
* **Inline Status Triage (Update):** Update incident lifecycle status (`Investigating` -> `Identified` -> `Resolved`) directly from any incident card with automatic metric recalculation.
* **Multi-Criteria Filtering & Search (Read):** Filter the incident feed by Status, Severity, or keyword search across titles and service names.
* **Record Cleanup (Delete):** Remove duplicate or resolved test entries with confirmation prompts.
* **Resilient Error Handling:** Centralized Express error middleware handles invalid MongoDB `ObjectId`s (`400`), schema validation errors (`400`), and missing resources (`404`), while React surfaces clear loading, empty, and network-error states.

## 3. Technologies Used

* **Frontend:** React.js (Vite), Axios, Custom CSS3 (Responsive Dark UI)
* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas & Mongoose ODM
* **AI Development Tool:** CodeZero (`frigga.code0`) VS Code Extension (with OpenRouter)

## 4. Application Architecture

The application follows a layered client-server architecture with strict separation of concerns:

* **React Frontend (Vite)** -> **Axios Service Layer (`api.js`)** -> REST JSON over HTTP
* **Express Router (`incidentRoutes.js`)** -> **Controller (`incidentController.js`)**
* **Mongoose Model & Validation (`Incident.js`)** -> **MongoDB Atlas**
* **Centralized Error Middleware (`errorMiddleware.js`)** handles HTTP & Mongoose errors

### Project Structure
```text
incident-status-tracker/
├── backend/
│   ├── config/db.js                  # MongoDB connection handler
│   ├── controllers/incidentController.js  # CRUD, filtering & summary aggregation
│   ├── middleware/errorMiddleware.js # Centralized HTTP & Mongoose error handler
│   ├── models/Incident.js            # Mongoose schema with enum & length rules
│   ├── routes/incidentRoutes.js      # REST endpoint definitions
│   ├── .env.example                  # Environment variable template
│   └── server.js                     # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── services/api.js           # Centralized Axios HTTP client
│   │   ├── App.jsx                   # Dashboard state, filters & UI components
│   │   └── App.css                   # Responsive dark-theme styling
└── docs/                             # Application screenshots
```
## 5. Setup & Installation Instructions

* **Prerequisites:** Node.js (v18+ recommended) and a MongoDB Atlas URI or local MongoDB instance.
* **Step 1 — Clone the repository:** Run `git clone [https://github.com/vedikasarayu-22/incident-status-tracker.git](https://github.com/vedikasarayu-22/incident-status-tracker.git)` and then `cd incident-status-tracker`.
* **Step 2 — Backend setup:** Run `cd backend`, then `npm install`, then `cp .env.example .env`. Open `backend/.env` and set `PORT=5000` and `MONGO_URI=your_mongodb_connection_string`.
* **Step 3 — Frontend setup:** Run `cd ../frontend` and then `npm install`.

## 6. Instructions to Run the Application

* **Start the Backend Server** (from `backend/`): Run `npx nodemon server.js`. The API runs at `http://localhost:5000` (Health check: `GET /api/health`).
* **Start the Frontend Dev Server** (in a new terminal, from `frontend/`): Run `npm run dev`. Open `http://localhost:5173` in your browser.

## 7. Screenshots & Demonstration

* **Dashboard Screenshot:** `![Incident Tracker Dashboard](./docs/dashboard.png)`
* **Code0 Git Tree Audit:** `![Code0 Git Tree](./docs/code0-git-tree.png)`
* **Code0 Flow Trace:** `![Code0 Trace](./docs/code0-trace.png)`
* **Code0 Edge-Case Review:** `![Code0 Edge Cases](./docs/code0-edge-cases.png)`

## 8. AI Development Experience (`Code0`)

During development, I used the **CodeZero (`frigga.code0`)** VS Code extension (powered by OpenRouter) alongside my manual MERN stack workflow as a review, tracing, and Git hygiene assistant. Rather than blindly accepting generated outputs, I verified its findings directly against my running backend API, `.gitignore` rules, and browser UI before committing and pushing to GitHub.

## 9. Specific Development Tasks Using `Code0`

* **Task 1 — Pre-Commit Diff & Secret Hygiene Audit (`Git Tree`):** Used Code0's **Git Tree** tab to inspect modified/untracked files (`App.css`, `App.jsx`, `services/`), stage them, and create commit `996d67a`. Verified the staged file list and `.gitignore` rules so `backend/.env` and `node_modules/` stayed excluded while `backend/.env.example` remained tracked. Result: clean commit history with zero leaked credentials.
* **Task 2 — Cross-Stack Status Update Flow Tracing (`Chat`):** Prompted Code0 to trace `updateIncidentStatus` in `frontend/src/services/api.js` through `PATCH /api/incidents/:id` to `updateIncident` in `backend/controllers/incidentController.js`. Reviewed the Match Check table and tested inline status dropdown changes in the browser (`Investigating` -> `Resolved`) to confirm metric counters updated immediately. Result: verified full consistency of HTTP method (`PATCH`), URL path, `req.params.id`, and `{ status }` payload.
* **Task 3 — Search Filter & Error-Handling Review (`Chat`):** Asked Code0 to audit `getIncidents` for whitespace/regex edge cases and verify `CastError` handling in `errorMiddleware.js`. Confirmed whitespace-only searches are safely trimmed and `CastError` returns `400`; noted Code0's recommendation to escape regex special characters in future hardening. Result: clear documentation of existing `400` error handling and a concrete edge-case improvement item.

## 10. Known Limitations & Future Improvements

* **Regex Escaping in Search:** Escape special regex characters in `getIncidents` search queries as flagged during the Code0 review.
* **Authentication & RBAC:** Single-team workspace is assumed for this MVP; adding JWT authentication and role-based access control is planned next.
* **Incident Edit Modal & Audit Timeline:** Adding a full edit modal and timestamped status-change history log would improve post-mortem tracking.
* **Automated Pagination:** Large incident histories would benefit from cursor- or page-based pagination on `GET /api/incidents`.

---

