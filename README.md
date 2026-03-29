# Dialysis Tracking Application

A full-stack tracking application meant to assist dialysis center nurses in recording patient sessions and identifying potential safety anomalies.

## Architecture Overview

This project is organized into a monorepo containing a **Node.js (Express + TypeScript)** backend and a **React (Vite + TypeScript)** frontend.

### Technology Stack
- **Backend**: Express, TypeScript, Mongoose
- **Frontend**: React 18, Vite, TypeScript, Vanilla CSS, Axios
- **Database**: MongoDB (Requires a local MongoDB instance running on `mongodb://127.0.0.1:27017` or configurable via `MONGO_URI`)

### Backend Setup
The backend performs strict validation and encapsulates anomaly detection logic entirely on the server. The `detectAnomalies` service executes automatically when the `/api/schedule` endpoint resolves "today's schedule," appending computed anomaly string flags directly unto the Session DTO to guarantee a uniform truth source matching our configurable thresholds.

### Frontend Setup
The UI is a sleek, glassmorphic React dashboard featuring a primary table to outline patients, current session status (Not Started/In Progress/Completed), and brightly flagged anomalies. It provides a modal for nurses to add and update patient session details asynchronously.

---

## Clinical Assumptions & Trade-offs

The core business logic demands realistic detection of medical anomalies loosely defined by the prompt. I have established explicit thresholds and assumptions configurable via `backend/src/config/env.ts`.

### 1. Excess Interdialytic Weight Gain (IDWG)
- **Assumption:** Fluid accumulation between sessions can place high load on the cardiovascular system.
- **Rules applied:** `preWeight` (recorded when they arrive) minus `dryWeight` determines fluid gained.
- **Thresholds:** The backend flags `EXCESS_WEIGHT_GAIN` if the gain is **> 5%** of the patient's target `dryWeight` OR if the absolute gain strictly exceeds **3.5 kg**.
- *Trade-off:* We do not analyze rolling averages or historical variances to stick to a minimal viable build.

### 2. High Post-Dialysis Blood Pressure
- **Assumption:** Post-dialysis hypertension is common but usually warrants clinical review.
- **Thresholds:** The backend flags `HIGH_POST_BP` if the recorded `postBpSystolic` is greater than **140 mmHg**, and only checks this once the session is marked `completed`.

### 3. Abnormal Session Duration
- **Assumption:** Most dialysis treatments span 3 to 5 hours. Each patient has a `targetDurationMinutes` explicitly set (defaulting to 240 minutes / 4 hours).
- **Thresholds:** If the time between `startTime` and `endTime` deviates from the target by more than **30 minutes**, it flags `SHORT_DURATION` or `LONG_DURATION`.
- *Trade-off:* Requires nurses to accurately supply "Completed" states, or rely on timestamps.

---

## Getting Started

### 1. Install Dependencies
```bash
# In the root, open two terminals.
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Database & Seed
Ensure you have MongoDB running locally, then initialize the database via:
```bash
cd backend
npx ts-node seed.ts
```

### 3. Start Development Servers
```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

---

## API Documentation

| Endpoint | Method | Description | Payload Example / Notes |
| -------- | ------ | ----------- | ----------------------- |
| `/api/patients` | `POST` | Create patient | `{ "name": "Alice", "dryWeight": 65 }` |
| `/api/schedule` | `GET` | Get today's tracking | Returns array of `patient` + `session` + `anomalies` |
| `/api/sessions` | `POST` | Record session start | `{ "patientId": "...", "preWeight": 66, ... }` |
| `/api/sessions/:id` | `PUT` | Update session/vitals | Used when exiting a session |
| `/api/sessions/:id/notes` | `PUT` | Explicitly update notes| `{ "nurseNotes": "Patient okay." }` |
