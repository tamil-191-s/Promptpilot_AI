# PromptPilot AI Backend

FastAPI backend with OpenAI API integration.

## Setup (Windows PowerShell)

```powershell
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set your API key. Do not commit `.env`.

## Run

```powershell
uvicorn main:app --reload --port 8000
```

API docs: http://127.0.0.1:8000/docs  
Health: http://127.0.0.1:8000/health

## API endpoint

`POST /api/generate-prompt`

Example JSON:
```json
{
  "instruction": "Explain Python loops to a beginner with examples",
  "category": "Learning",
  "tone": "Friendly",
  "detail_level": "Detailed",
  "output_format": "Step by step"
}
```

The response contains `enhanced_prompt` and `explanation`.

Model availability depends on the API account. If the configured model is unavailable, set `OPENAI_MODEL` in `.env` to a model available to your API account.
