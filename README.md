# OnlyNotes - Frontend (React + Vite + Tailwind)

This is the frontend for the OnlyNotes project — a clean React + Vite implementation with Tailwind CSS styling.

Features:
- React + Vite starter
- Tailwind CSS for fast styling
- Lucide icons
- Auth context (localStorage token + user)
- Pages: Dashboard, Login, Register, Admin Upload
- Graceful UI with responsive card layout

## Setup

1. Install deps:
   ```bash
   cd onlynotes-frontend
   npm install
   ```

2. Run dev server:
   ```bash
   npm run dev
   # visit http://localhost:3000
   ```

3. Configure API base URL (optional):
   Create `.env` with:
   ```
   VITE_API_BASE=http://localhost:5000/api
   ```

**Note:** Backend must be running at `VITE_API_BASE` to use login/register/upload/list functions.

