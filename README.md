# Careerify 💼

### Your Job Search, Organized.

Careerify is a web application designed to help developers and job seekers organize their job search, discover career opportunities, track job applications, and monitor their progress throughout the recruitment process.

Developed as part of **SW 302 – User Interface Development**, Zewail City University, Fall 2026.




\


---

## 📑 Table of Contents

- [Overview](#-overview)
- [Core Features](#-core-features)
- [Technologies](#-technologies)
- [Project Design](#-project-design)
- [Getting Started](#-getting-started)
- [Bonus Features](#-bonus-features--react-performance-optimization)
- [Team Members](#-team-members)
- [Course Information](#-course-information)

---

## 🎯 Overview

Searching for a job involves managing multiple opportunities, tracking application statuses, remembering important details, and staying organized throughout the recruitment process.

Careerify aims to simplify this experience by bringing job discovery and application tracking together in one platform.

The application provides a structured environment where users can explore opportunities, save interesting jobs, manage their applications, and maintain their professional profiles.

---

## ✨ Core Features

### 🔎 Job Discovery

- Browse available job opportunities.
- Search for jobs using keywords and locations.
- Filter opportunities by work mode, employment type, experience level, and salary.
- Sort job listings using different criteria.
- View detailed job information.

### 📌 Application Tracking

- Save interesting job opportunities to the application tracker.
- Remove saved opportunities when they are no longer relevant.
- Organize and monitor job applications through the application pipeline.

### 👤 User Accounts and Profiles

- User registration and login.
- Protected pages for authenticated users.
- Personal profile management.

### 📊 Dashboard

- Access the application dashboard.
- Review relevant job-search information and application progress.

---

## 🛠 Technologies

| Technology        | Purpose                                     |
| ----------------- | ------------------------------------------- |
| React             | Building reusable user interface components |
| JavaScript (ES6+) | Application logic and interactivity         |
| React Router      | Client-side navigation and routing          |
| Vite              | Development server and production build     |
| Tailwind CSS      | Responsive styling and UI design            |
| JSON Server       | Local REST API and data persistence         |
| Git & GitHub      | Version control and team collaboration      |

---

## 🎨 Project Design

The project wireframes define the initial interface structure and user experience.

[**View Careerify Wireframes**](https://drive.google.com/file/d/1nId71fHIBNRuAJNs7oqYO8fptFsZqlr_/view?usp=sharing)

---

## 🚀 Getting Started

Follow these instructions to run Careerify locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Newton-Salem/Careerify.git
```

### 2. Navigate to the Frontend

```bash
cd Careerify/frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the API Server

Open the first terminal:

```bash
npm run api
```

The JSON Server API runs on:

```text
http://localhost:3000
```

### 5. Start the Frontend

Open a second terminal in the `frontend` directory:

```bash
npm run dev
```

Vite will display the local development URL in the terminal. Open that URL in your browser.

### 6. Create a Production Build

To verify the production build:

```bash
npm run build
```

---

## ⚡ Bonus Features – React Performance Optimization

This section documents the additional React engineering improvements implemented for the performance optimization bonus track.

### 1. Route-Based Lazy Loading

**File:** `frontend/src/App.jsx`

**Implementation:**

- Used `React.lazy()` to dynamically import page components.
- Used `Suspense` to display a loading fallback while components are loading.
- Enabled route-level code splitting.

**Benefits:**

- Avoids loading every page component during the initial application load.
- Loads page components when required.
- Separates page code into individual JavaScript chunks.

### 2. Component Memoization

**File:** `frontend/src/components/JobCard.jsx`

**Implementation:**

- Wrapped `JobCard` with `React.memo()`.
- Allows React to skip re-rendering the component when its props remain unchanged.

**Benefits:**

- Reduces unnecessary rendering work for job cards.
- Helps optimize lists containing multiple reusable components.

### 3. Callback and Reference Optimization

**File:** `frontend/src/pages/JobBoard.jsx`

**Implementation:**

- Used `useCallback()` to memoize the job-saving handler.
- Used `useRef()` with a `Set` to prevent duplicate requests for the same job while an operation is pending.
- Retained `useMemo()` for job preparation and filtering.

**Benefits:**

- Maintains stable callback references when dependencies remain unchanged.
- Prevents duplicate Save/Unsave requests.
- Preserves existing job search, filtering, sorting, and tracking behavior.

### 4. Development Reload Optimization

**File:** `frontend/vite.config.js`

**Implementation:**

- Configured Vite to ignore changes to `db.json` during development.

**Benefits:**

- Prevents unnecessary full-page reloads when JSON Server updates the database.
- Preserves the user's current scroll position during Save/Unsave operations.
- Provides a smoother local development experience.

### 5. Production Build Verification

The following production build was successfully completed:

```bash
npm run build
```

**Latest recorded results:**

| Metric                        |       Result |
| ----------------------------- | -----------: |
| Modules transformed           |          683 |
| Build time                    | 2.82 seconds |
| Main JavaScript bundle (gzip) |     89.11 KB |
| Dashboard chunk (gzip)        |    133.29 KB |
| Build status                  |   Successful |

> **Performance note:** These measurements confirm successful production compilation and route-based code splitting. Runtime rendering improvements have not yet been quantified using React Profiler.

### 6. Live Demonstration

The bonus features can be demonstrated by:

1. Navigating between application pages to show route-based loading.
2. Opening the Job Board and browsing job cards.
3. Searching and filtering job opportunities.
4. Saving and unsaving job opportunities.
5. Verifying that duplicate requests are prevented.
6. Confirming that JSON Server updates do not cause unwanted page reloads.

---

## 👥 Team Members

| Name           | Student ID |
| -------------- | ---------- |
| Ahmed Tamer    | 202401457  |
| Habiba Mohamed | 202402213  |
| Mohamed Essam  | 202401171  |
| Laila Mohamed  | 202400388  |

---

## 🎓 Course Information

| Detail       | Information                         |
| ------------ | ----------------------------------- |
| Course       | SW 302 – User Interface Development |
| University   | Zewail City University              |
| Semester     | Fall 2026                           |
| Project      | Careerify                           |
| Project Type | Web Application                     |

---

---

**Careerify – Organize Your Search. Track Your Progress. Build Your Future.**