# Incident & Service Status Tracker

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) operational dashboard built for engineering and DevOps teams to log service outages, triage incidents by severity, and track resolution lifecycles in real time.

## 1. Problem Statement & Overview
During service disruptions, engineering teams often lose visibility into active incidents across scattered chat threads. This application provides a centralized operational dashboard to report outages, monitor live system health metrics, filter incidents by severity or status, and update triage states from **Investigating** to **Resolved**.

## 2. Core Features & User Workflows
- **Live System Metrics Bar:** Displays real-time counts for *Total Logged*, *Active Incidents*, *Critical Unresolved*, and *Resolved* incidents.
- **Incident Logging (Create):** Form with client-side and schema-level validation for Incident Title, Affected Service, Severity (`Low`, `Medium`, `High`, `Critical`), and Description.
- **Inline Status Triage (Update):** Update incident lifecycle status (`Investigating` -> `Identified` -> `Resolved`) directly from any incident card with automatic metric recalculation.
- **Multi-Criteria Filtering & Search (Read):** Filter the incident feed by Status, Severity, or keyword search across titles and service names.
- **Record Cleanup (Delete):** Remove duplicate or resolved test entries with confirmation prompts.
- **Resilient Error Handling:** Centralized Express error middleware handles invalid MongoDB `ObjectId`s (`400`), schema validation errors (`400`), and missing resources (`404`), while React surfaces clear loading, empty, and network-error states.

## 3. Technologies Used
- **Frontend:** React.js (Vite), Axios, Custom CSS3 (Responsive Dark UI)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose ODM
- **AI Development Tool:** CodeZero (`frigga.code0`) VS Code Extension (with OpenRouter)

## 4. Application Architecture
The application follows a layered client-server architecture with strict separation of concerns:

```text
React Frontend (Vite) --> Axios Service Layer (api.js)
                                | (REST JSON over HTTP)
                                v
Express Router (incidentRoutes.js) --> Controller (incidentController.js)
                                              |
                        +---------------------+---------------------+
                        v                                           v
        Mongoose Model & Validation (Incident.js)    Centralized Error Middleware
                        |
                        v
                 MongoDB Atlas