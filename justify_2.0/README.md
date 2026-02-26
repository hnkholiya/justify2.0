# Justify QR Studio — React + Flask

## Project Structure
```
justify_react/
├── backend/               ← Flask REST API
│   ├── app.py             ← API endpoints
│   └── requirements.txt
└── frontend/              ← Vite + React
    ├── src/
    │   ├── pages/
    │   │   ├── Welcome.jsx + Welcome.module.css
    │   │   └── Generator.jsx + Generator.module.css
    │   ├── components/
    │   │   ├── Cursor.jsx
    │   │   └── Navbar.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## Setup & Run

### Step 1 — Backend (Flask)
```bash
cd backend
pip install -r requirements.txt
python app.py
# Runs on http://localhost:5000
```

### Step 2 — Frontend (React)
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

### Open in browser
```
http://localhost:3000
```

> Vite proxy automatically forwards `/api/*` → Flask on port 5000.
> No CORS issues!

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/templates` | Get all 9 templates |
| POST | `/api/generate` | Generate QR code |
| GET | `/api/health` | Health check |

### POST `/api/generate`
```json
{
  "data": "https://example.com",
  "template": "galaxy",
  "download": false
}
```
Response:
```json
{
  "ok": true,
  "image": "data:image/png;base64,...",
  "template": "galaxy"
}
```

---

## Templates
Classic · Neon Pulse · Inferno · Forest · Galaxy · Gold Rush · Ocean · Rose Gold · Midnight
