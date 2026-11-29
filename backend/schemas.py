from pydantic import BaseModel, Field

class PromptRequest(BaseModel):
    instruction: str = Field(min_length=3, max_length=5000)
    category: str = Field(default="General", max_length=100)
    tone: str = Field(default="Clear", max_length=100)
    detail_level: str = Field(default="Detailed", max_length=100)
    output_format: str = Field(default="Structured", max_length=100)

class PromptResponse(BaseModel):
    enhanced_prompt: str
    explanation: str
