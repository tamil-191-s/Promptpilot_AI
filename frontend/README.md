# PromptPilot AI — Frontend

React + Vite frontend for PromptPilot AI.

## Requirements
- Node.js (LTS recommended)
- npm
- PromptPilot AI FastAPI backend running on port 8000

## Setup
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Backend
The frontend sends requests to `http://localhost:8000/api/generate-prompt` by default.
If needed, create `.env` from `.env.example` and set:
```env
VITE_API_URL=http://localhost:8000
```
Restart Vite after changing `.env`.

## Production build
```bash
npm run build
npm run preview
```

**Never put your OpenAI API key in frontend files.** Keep it in the backend's `.env`.
