# EduPulse: Student Management System (MERN Stack)

EduPulse is a full-stack, responsive CRUD (Create, Read, Update, Delete) student records manager. It is built using the MERN stack (MongoDB, Express, React, and Node.js) with Tailwind CSS v4 for modern design aesthetics.

---

## 🚀 Key Features

- **Full CRUD Support**: Register new students, edit profiles, view details, and remove records.
- **Search & Filtering**: Live search filter checking name, email, or course fields.
- **Dynamic Sorting**: Sort students by name, course, age, or registration date in ascending/descending order.
- **Pagination**: Splitting datasets into page sizes of 6 with quick numerical page navigations.
- **Polished Visual Design**: Sleek dark mode, custom glassmorphism panels, loading indicators, and clean empty states.
- **Custom Interactive Elements**:
  - Backdrop modal dialog to confirm student deletions.
  - Custom sliding Toast alerts for instant success/error feedback.
  - List View / Grid View toggle for directory browsing.
- **Form Validations**: Complete frontend (schema matches) and backend validation to safeguard data integrity.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), React Router (routing), Axios (API client), Tailwind CSS v4 (styling), Lucide React (icons).
- **Backend**: Node.js, Express.js (MVC architecture), Morgan (request logging), CORS (cross-origin access).
- **Database**: MongoDB, Mongoose (schemas & validation).

---

## 📂 Project Directory Structure

```
d:\Student mgm\
├── client\                  # React frontend
│   ├── public\
│   └── src\
│       ├── components\      # Reusable UI (Navbar, Loader, ConfirmDialog, EmptyState, Toast)
│       ├── pages\           # Routing views (Home, StudentList, AddStudent, EditStudent, StudentDetails, NotFound)
│       ├── services\        # Axios client
│       ├── App.jsx          # App routing tree
│       ├── index.css        # Tailwind directive and custom glassmorphism CSS
│       └── main.jsx
├── server\                  # Express backend
│   ├── config\              # MongoDB database config
│   ├── controllers\         # MVC controllers
│   ├── middleware\          # Custom validators and error handlers
│   ├── models\              # Mongoose student schema
│   ├── routes\              # Router mapping
│   ├── scripts\             # Database seeding scripts
│   └── server.js            # Node entry point
└── package.json             # Root workspace dev runner
```

---

## ⚡ API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/students` | Get all students (supports query params `page`, `limit`, `search`, `sortBy`, `sortOrder`) |
| **GET** | `/api/students/:id` | Get detailed record of a single student |
| **POST** | `/api/students` | Register a new student record (validates input parameters) |
| **PUT** | `/api/students/:id` | Modify an existing student record (validates updated values) |
| **DELETE** | `/api/students/:id` | Permanently delete a student record |

---

## ⚙️ Local Setup Instructions

Follow these steps to run the application locally:

### 1. Prerequisites
Ensure you have the following installed:
- **Node.js** (v16.x or higher recommended)
- **npm** (v7.x or higher)
- **MongoDB** (running locally on port `27017` or an external connection URI)

### 2. Install Dependencies
Run the install command in the root folder. This will automatically install dependencies for the root, frontend, and backend:
```bash
npm install
```

### 3. Database Seeding (Optional)
Populate MongoDB with 12 mock student records to test search, sorting, and pagination immediately:
```bash
npm run seed
```

### 4. Start the Application
Launch both the frontend client (Vite on port `5173`) and the backend server (Express on port `5000`) concurrently:
```bash
npm run dev
```

The application will launch. Open **[http://localhost:5173](http://localhost:5173)** in your browser.
