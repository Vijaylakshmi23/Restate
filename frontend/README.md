# ReState – Context-Aware Workspace Recovery Platform

ReState is a workspace recovery platform designed to help users preserve and restore their work, even when their internet connection or backend service becomes temporarily unavailable.

It uses local-first storage and cloud synchronization to reduce the risk of losing important workspace content.

## Problem Statement

Users often lose their working context when applications close unexpectedly, internet connectivity is interrupted, or they switch between browsing sessions.

Traditional applications may depend heavily on a remote server to save user progress. When that service becomes unavailable, users can experience interruptions and lose recent changes.

## Our Solution

ReState follows an offline-first approach.

It saves workspace data locally using IndexedDB and synchronizes changes with a Spring Boot backend connected to MySQL whenever the backend is available.

When a user returns to a workspace, ReState first checks locally saved information and then attempts to recover the latest available state from the cloud.

## Key Features

- **Workspace Management:** Create, view, and open workspaces.
- **Local-First Persistence:** Save workspace content in the browser using IndexedDB.
- **Automatic Saving:** Save editor changes automatically after a short delay.
- **Cloud Synchronization:** Synchronize workspace state with a Spring Boot REST API and MySQL.
- **Workspace Recovery:** Retrieve previously synchronized workspace content from the backend.
- **Offline Support:** Continue editing when the backend is unavailable, while preserving local changes.
- **Automatic Sync Retry:** Retry cloud synchronization after the backend becomes available again.
- **Connection Monitoring:** Display the current backend connection status.
- **Workflow Progress:** Preserve the current workflow step as part of workspace state.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Local Storage | IndexedDB, idb |
| Backend | Java, Spring Boot |
| API | REST API |
| Database | MySQL |
| Persistence | Spring Data JPA, Hibernate |
| Development Tools | VS Code, Git, Postman |

## System Architecture

```text
             USER
              |
              v
       REACT FRONTEND
              |
       +------+------+
       |             |
       v             v
   IndexedDB     Sync Manager
   (Local Save)      |
                     |
                     v
              SPRING BOOT API
                     |
                     v
               JPA / HIBERNATE
                     |
                     v
                  MYSQL
```

### How ReState Works

1. The user creates or opens a workspace.
2. ReState loads locally available workspace information from IndexedDB.
3. It attempts to retrieve the latest synchronized workspace state from the backend.
4. Changes made in the editor are saved locally first.
5. ReState attempts to synchronize those changes with the cloud.
6. If synchronization fails, local changes remain available and synchronization is retried.
7. When the backend becomes available again, the latest editor state can be synchronized.

## Project Structure

```text
restate/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── workspaceAPI.js
│   │   │
│   │   ├── components/
│   │   │   └── WorkspaceEditor.jsx
│   │   │
│   │   ├── database/
│   │   │   └── workspaceDB.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   └── package.json
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/restate/
│       │       ├── controller/
│       │       ├── entity/
│       │       ├── repository/
│       │       ├── service/
│       │       └── RestateApplication.java
│       │
│       └── resources/
│           └── application.properties
│
└── README.md
```

## Getting Started

### Prerequisites

- Java 21 or later
- Node.js and npm
- MySQL 8.0 or later

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd restate
```

Replace the repository URL with your actual GitHub repository URL.

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE restate_db;
```

Configure the MySQL connection in the backend's `application.properties` file.

Use your own database username and password. Do not commit credentials to GitHub.

### 3. Start the Backend

Open the backend project in your IDE and run:

`RestateApplication.java`

The Spring Boot backend runs on:

`http://localhost:8080`

### 4. Start the Frontend

Open a terminal in the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL displayed in your terminal, normally:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/workspaces` | Create a workspace |
| GET | `/api/workspaces` | Retrieve all workspaces |
| GET | `/api/workspaces/{id}` | Retrieve a workspace |
| PUT | `/api/workspaces/{id}/state` | Save or synchronize workspace state |
| GET | `/api/workspaces/{id}/state` | Retrieve saved workspace state |

## Testing Scenarios

The following scenarios were tested during development:

- Creating and retrieving workspaces through the backend.
- Saving editor content locally.
- Synchronizing workspace state with MySQL.
- Recovering previously synchronized content after refreshing the browser.
- Opening cloud workspaces in an Incognito browser session using the same local backend.
- Editing content while the backend is unavailable.
- Automatically retrying synchronization after restarting the backend.

## Innovation and Impact

ReState combines local-first persistence with cloud recovery to help preserve not only workspace content but also useful working context.

Its approach aims to reduce interruptions caused by temporary connectivity or backend failures.

Rather than depending entirely on a remote service, ReState prioritizes local data preservation and uses cloud synchronization to support recovery.

## Current Scope and Future Enhancements

The current prototype demonstrates workspace creation, local persistence, cloud synchronization, recovery, and workflow progress preservation.

Potential future enhancements include:

- User authentication and personalized workspaces.
- Remote deployment for access across different devices.
- Detailed activity history.
- More advanced workflow management.
- Conflict resolution for simultaneous edits.
- Real-time collaboration.
- Rich-text editing and document export.

## Project Information

**Project Name:** ReState  
**Category:** Web Development  
**Focus:** Offline-First Applications, Workspace Recovery, and Cloud Synchronization

Built as a prototype for the SpectoV SNH'26 Web Development track.
