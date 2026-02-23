# 🏥 MediCore HMS — Hospital Management System

> **Status: Active Development — ~10% Complete**

A full-stack Hospital Management System being built incrementally.  
This repo contains the project foundation: backend API + static landing page.

---

## 📁 Project Structure

```
hospital-management/
├── backend/                  # Node.js + Express REST API
│   ├── src/
│   │   ├── app.js            # Entry point
│   │   ├── data/             # In-memory seed data (replace with DB)
│   │   └── routes/
│   │       ├── patients.js
│   │       ├── doctors.js
│   │       ├── appointments.js
│   │       └── dashboard.js
│   ├── .env.example
│   └── package.json
├── frontend/                 # Static landing page
│   ├── index.html
│   ├── css/style.css
│   └── js/main.js
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone <repo-url>
cd hospital-management
```

### 2. Start the Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev   # Starts on http://localhost:5000
```

### 3. Open the Frontend
Open `frontend/index.html` directly in a browser,  
or serve with any static server:
```bash
npx serve frontend
```

---

## 🔌 API Endpoints

| Method | Endpoint                        | Description            |
|--------|---------------------------------|------------------------|
| GET    | `/api/health`                   | Health check           |
| GET    | `/api/dashboard/stats`          | Summary stats          |
| GET    | `/api/patients`                 | List all patients      |
| POST   | `/api/patients`                 | Admit a patient        |
| GET    | `/api/patients/:id`             | Get patient by ID      |
| PUT    | `/api/patients/:id`             | Update patient         |
| DELETE | `/api/patients/:id`             | Discharge patient      |
| GET    | `/api/doctors`                  | List all doctors       |
| POST   | `/api/doctors`                  | Add doctor             |
| GET    | `/api/appointments`             | List appointments      |
| POST   | `/api/appointments`             | Book appointment       |
| PATCH  | `/api/appointments/:id/status`  | Update appt status     |

---

## 📋 Module Roadmap

| Module                          | Status         | Progress |
|---------------------------------|----------------|----------|
| Project Setup & API Foundation  | ✅ Done         | 100%     |
| Patient Management              | 🔄 In Progress  | 40%      |
| Doctor & Appointment Module     | 🔄 In Progress  | 30%      |
| Authentication (JWT + Roles)    | 📋 Planned      | 0%       |
| Billing & Insurance             | 📋 Planned      | 0%       |
| Analytics & Reporting           | 📋 Planned      | 0%       |
| React Frontend                  | 📋 Planned      | 0%       |
| MongoDB Integration             | 📋 Planned      | 0%       |

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend (current):** HTML5, CSS3, Vanilla JS
- **Frontend (planned):** React.js
- **Database (planned):** MongoDB  
- **Auth (planned):** JWT

---

## 📌 Notes

- In-memory data store is used for now — will be replaced with MongoDB.
- Authentication and role-based access (Admin / Doctor / Nurse / Front Desk) is planned.
- Jira tracking in progress for sprint management.
