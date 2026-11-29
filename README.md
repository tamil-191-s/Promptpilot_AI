# PromptPilot AI

A full-stack app that converts simple user instructions into clear, effective prompts.

## Tech stack
- Frontend: React, Vite, JavaScript, CSS
- Backend: Python, FastAPI
- AI: OpenAI API (Responses API)
- Communication: REST / JSON

## Project layout
```text
PromptPilot_AI/
├── frontend/
└── backend/
```

## Start frontend
Open a terminal:
```powershell
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## Start backend (separate terminal)
```powershell
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```
Edit `backend/.env` and put your API key there, then:
```powershell
uvicorn main:app --reload --port 8000
```
API docs: http://127.0.0.1:8000/docs

## Important API key safety
Never put your OpenAI API key in frontend code, public GitHub files, screenshots, or chat. Keep it in `backend/.env`. `.env` is ignored by Git. API billing is separate from a ChatGPT subscription; use only with permission and a budget/usage limit.

If the model name in `.env` is not available to your API account, change `OPENAI_MODEL` to one you can access.
