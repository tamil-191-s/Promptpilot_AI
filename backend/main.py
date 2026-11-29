from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import PromptRequest, PromptResponse
from ai_service import generate_prompt

app = FastAPI(
    title="PromptPilot AI API",
    description="API that turns simple instructions into improved AI prompts.",
    version="1.0.0"
)

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import PromptRequest, PromptResponse
from ai_service import generate_prompt

app = FastAPI(
    title="PromptPilot AI API",
    description="API that turns simple instructions into improved AI prompts.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {"message": "PromptPilot AI API is running", "status": "success"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/generate-prompt", response_model=PromptResponse)
def create_prompt(request: PromptRequest):
    try:
        return generate_prompt(
            instruction=request.instruction,
            category=request.category,
            tone=request.tone,
            detail_level=request.detail_level,
            output_format=request.output_format
        )
    except Exception as exc:
        # Keep secrets and provider internals out of the client response.
        print(f"Prompt generation error: {type(exc).__name__}: {exc}")
        raise HTTPException(
            status_code=502,
            detail="Prompt generation failed. Check backend configuration and try again."
        ) from exc


@app.get("/")
def home():
    return {"message": "PromptPilot AI API is running", "status": "success"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/generate-prompt", response_model=PromptResponse)
def create_prompt(request: PromptRequest):
    try:
        return generate_prompt(
            instruction=request.instruction,
            category=request.category,
            tone=request.tone,
            detail_level=request.detail_level,
            output_format=request.output_format
        )
    except Exception as exc:
        # Keep secrets and provider internals out of the client response.
        print(f"Prompt generation error: {type(exc).__name__}: {exc}")
        raise HTTPException(
            status_code=502,
            detail="Prompt generation failed. Check backend configuration and try again."
        ) from exc
