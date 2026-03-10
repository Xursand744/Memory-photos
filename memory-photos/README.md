# Memory Photo Sharing Platform

A full-stack web app where users upload photos as shared memories, browse a Pinterest-style gallery, like photos, and manage their profile.

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS 4, React Router, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Multer, Sharp (image compression)

## Features

- **Auth:** Register, login, JWT, password hashing (bcrypt)
- **User:** Profile, list of uploaded photos
- **Photos:** Upload (with compression), title/description, gallery, like, delete own
- **Gallery:** Masonry-style grid, pagination, lazy loading, full-view detail page
- **UI:** Soft palette, rounded cards, responsive, loading skeletons, protected routes

## Project Structure

```
memory-photos/
├── backend/
│   ├── controllers/   # auth, user, photo
│   ├── routes/
│   ├── models/        # User, Photo
│   ├── middleware/    # auth, upload (multer + sharp)
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Layout, ProtectedRoute, PhotoCard, Skeleton
│   │   ├── pages/       # Home, Login, Register, Gallery, Upload, MemoryDetail, Profile
│   │   ├── services/    # api (axios)
│   │   ├── hooks/       # useAuth
│   │   └── types/
│   ├── .env.example (optional)
│   └── package.json
└── README.md
```

## Setup

### 1. MongoDB

Install and run MongoDB locally, or use a cloud URI (e.g. MongoDB Atlas).  
Default: `mongodb://127.0.0.1:27017/memory-photos`

### 2. Backend

```bash
cd backend
cp .env.example .env
# Edit .env: MONGODB_URI, JWT_SECRET, PORT (optional)
npm install
npm run dev
```

Server runs at **http://localhost:5000**.  
Uploads are stored in `backend/uploads/` (created automatically).

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at **http://localhost:3000**.  
Vite proxies `/api` and `/uploads` to the backend.

## Environment Variables

### Backend (`.env`)

| Variable     | Description                    | Default                          |
|-------------|--------------------------------|----------------------------------|
| PORT        | Server port                    | 5000                             |
| MONGODB_URI | MongoDB connection string      | mongodb://127.0.0.1:27017/memory-photos |
| JWT_SECRET  | Secret for JWT signing         | (set in production)              |
| UPLOAD_DIR  | Folder name for uploads        | uploads                           |

### Frontend

No required env vars. API base URL is relative (`/api`) so the Vite proxy works.

## API Overview

| Method | Endpoint               | Auth   | Description        |
|--------|------------------------|--------|--------------------|
| POST   | /api/auth/register     | No     | Register           |
| POST   | /api/auth/login        | No     | Login              |
| GET    | /api/users/profile     | Yes    | Current user       |
| GET    | /api/photos            | No     | List (paginated)   |
| GET    | /api/photos/my         | Yes    | Current user photos|
| GET    | /api/photos/:id        | No     | Single photo       |
| POST   | /api/photos/upload     | Yes    | Upload (multipart) |
| DELETE | /api/photos/:id        | Yes    | Delete own         |
| POST   | /api/photos/:id/like   | Yes    | Toggle like        |

## Build for production

**Backend**

```bash
cd backend
npm start
```

**Frontend**

```bash
cd frontend
npm run build
```

Serve `frontend/dist` with a static server and ensure `/api` and `/uploads` are proxied to the backend (or configure CORS and full API URL in the frontend).

## License

MIT
