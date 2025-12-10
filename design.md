

```markdown
# Design Document – Patient Medical Document Portal

## 1. Tech Stack Choices

### Q1. What frontend framework did you use and why?

**Frontend:** React (Create React App)

**Reasons:**

- React is widely used and industry-standard for SPAs.
- Component-based architecture makes it easy to break the UI into reusable pieces (upload form, table, buttons).
- Great developer experience with Create React App (dev server, hot reload, build setup already done).
- Easy integration with REST APIs using the browser `fetch` API.

---

### Q2. What backend framework did you choose and why?

**Backend:** Django + Django REST Framework

**Reasons:**

- Django gives a robust structure out of the box (settings, URL routing, models, admin).
- Built-in ORM makes it very easy to work with databases (SQLite now, but can change to PostgreSQL later).
- Django REST Framework (DRF) simplifies building REST APIs (serializers, APIView, Response, status codes).
- File uploads are straightforward with Django’s `FileField`, and serving files from a `media/` directory is well-supported.

---

### Q3. What database did you choose and why?

**Database:** SQLite

**Reasons:**

- Comes bundled with Python, no separate installation required.
- Perfect for a **local, single-user assignment** and small-scale prototypes.
- Simple file-based database (`db.sqlite3`), easy to reset or move.
- For this assignment, we only store basic metadata (id, filename, filesize, created_at), so SQLite is more than enough.

If this project were to move to production with higher traffic, I would likely switch to PostgreSQL for better concurrency, reliability, and tooling.

---

### Q4. If you were to support 1,000 users, what changes would you consider?

If we scale from a single user to **1,000+ users**, I would consider:

1. **Database:**
   - Migrate from SQLite to **PostgreSQL** or MySQL.
   - Add proper indexing (e.g., on `created_at`, user_id if multi-user is added).

2. **File Storage:**
   - Move from local `uploads/` to **cloud storage** (e.g., AWS S3, Azure Blob Storage, GCP Storage).
   - Serve files via a CDN for better performance.

3. **Backend:**
   - Run Django behind a production server like **Gunicorn/Uvicorn + Nginx**.
   - Split settings into `dev` and `prod` configurations.
   - Add authentication and per-user isolation of documents.

4. **Frontend:**
   - Build a production bundle (`npm run build`) and serve it via:
     - A separate static host (e.g., Netlify, Vercel), or
     - Nginx serving the static files.

5. **Security & Reliability:**
   - Add authentication (JWT sessions, etc.).
   - Validate file size and maybe virus scanning.
   - Add logging, monitoring, and centralized error tracking.

---

## 2. Architecture Overview

### 2.1 High-level flow

- The **user’s browser** loads the React frontend (running on `localhost:3000` in dev).
- The frontend sends HTTP requests to the **Django REST API** (running on `127.0.0.1:8000`).
- Django:
  - Saves **PDF files** to the `media/uploads/` folder.
  - Saves **file metadata** (filename, filesize, created_at) into the `documents` table in the database (SQLite).
- For list/download/delete:
  - Django reads from the database and/or filesystem.
  - Sends JSON responses or file responses back to the frontend.
- The React UI updates accordingly (tables, alerts, etc.).

### 2.2 Simple architecture diagram (text)

```text
[ Browser (React App) ]
        |
        |  HTTP (fetch)
        v
[ Django + DRF Backend ]
        |
        |  ORM Queries
        v
[ SQLite Database ]     [ File Storage: media/uploads/ ]
  (metadata)                     (actual PDFs)