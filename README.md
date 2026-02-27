# Digital Reading List

A full-stack web application to manage your personal reading list. Track books with statuses, update progress, and keep organized — all in a clean, responsive UI.

## Features

- Add books with a title, author, and initial status
- Three statuses: **To Read**, **Reading**, **Completed**
- Cycle through statuses with a single click (toggle button)
- Delete books from the list
- Summary stats (total, per-status counts)
- Persistent storage via SQLite

---

## Tech Stack

### Backend

| Library | Version | License |
|---|---|---|
| [FastAPI](https://fastapi.tiangolo.com/) | 0.115.0 | MIT |
| [Uvicorn](https://www.uvicorn.org/) | 0.30.6 | BSD-3-Clause |
| [SQLAlchemy](https://www.sqlalchemy.org/) | 2.0.35 | MIT |
| [Pydantic](https://docs.pydantic.dev/) | 2.9.2 | MIT |

### Frontend

| Library | Version | License |
|---|---|---|
| [React](https://react.dev/) | 18.3.1 | MIT |
| [Vite](https://vitejs.dev/) | 5.4.8 | MIT |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4.13 | MIT |
| [Lucide React](https://lucide.dev/) | 0.447.0 | ISC |
| [Axios](https://axios-http.com/) | 1.7.7 | MIT |

---

## Project Structure

```
reading-list-manager/
├── backend/
│   ├── main.py          # FastAPI app & routes
│   ├── models.py        # SQLAlchemy models
│   ├── schemas.py       # Pydantic schemas
│   ├── database.py      # DB engine & session
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddBookForm.jsx
│   │   │   ├── BookItem.jsx
│   │   │   └── BookList.jsx
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.  
Interactive docs: `http://localhost:8000/docs`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/books` | List all books |
| `POST` | `/books` | Add a new book |
| `PATCH` | `/books/{id}/status` | Update a book's status |
| `DELETE` | `/books/{id}` | Delete a book |

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
