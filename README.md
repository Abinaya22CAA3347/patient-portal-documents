# Patient Medical Document Portal

A simple full-stack application for uploading, listing, downloading, and deleting patient medical documents (PDFs).

This project is built for the **Full Stack Developer Intern** assignment.

## Features

- Upload **PDF** files from a web UI.
- View a list of all uploaded documents.
- Download any document.
- Delete a document when it is no longer needed.
- Metadata stored in a database (filename, size, created_at).
- Files stored locally on disk.

---

## Tech Stack

**Frontend:**

- React (Create React App)
- Fetch API for calling backend

**Backend:**

- Python
- Django
- Django REST Framework
- django-cors-headers

**Database:**

- SQLite (default `db.sqlite3`)

**File Storage:**

- Local filesystem under: `media/uploads/`

---

## Project Structure

```text
patient_portal/
  backend/
    config/             # Django project
    documents/          # Django app with models, views, serializers
    media/uploads/      # Uploaded PDFs (created at runtime)
    db.sqlite3          # SQLite database (created after migrations)
    manage.py
    venv/               # Python virtual environment (local)
  frontend/
    src/
      App.js            # React main component
      index.js
      index.css         # Basic styling
    package.json
  design.md             # Design document (architecture, API, assumptions)
  README.md             # This file