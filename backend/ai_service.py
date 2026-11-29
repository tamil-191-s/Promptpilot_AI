import os
from dotenv import load_dotenv
from openai import OpenAI
from prompt_engine import SYSTEM_PROMPT, build_user_prompt

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")
model = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

if not api_key:
    raise RuntimeError(
        "GROQ_API_KEY is missing. Add it to your backend .env file."
    )

client = OpenAI(
    api_key=api_key,
    base_url="https://api.groq.com/openai/v1"
)


def generate_prompt(
    instruction: str,
    category: str,
    tone: str,
    detail_level: str,
    output_format: str
) -> dict:

    user_prompt = build_user_prompt(
        instruction=instruction,
        category=category,
        tone=tone,
        detail_level=detail_level,
        output_format=output_format
    )

    response = client.chat.completions.create(
        model=model,
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": user_prompt
            }
        ],
        temperature=0.7
    )

    text = (response.choices[0].message.content or "").strip()

    if not text:
        raise RuntimeError("The AI returned an empty response.")

    # Parse the expected section labels.
    if "EXPLANATION:" in text:
        prompt_part, explanation_part = text.split(
            "EXPLANATION:", 1
        )

        enhanced = prompt_part.replace(
            "ENHANCED_PROMPT:", "", 1
        ).strip()

        explanation = explanation_part.strip()

    else:
        enhanced = text.replace(
            "ENHANCED_PROMPT:", "", 1
        ).strip()

        explanation = (
            "The instruction was refined for clarity, "
            "context, and useful structure."
        )

    if not enhanced:
        raise RuntimeError(
            "The AI response did not contain an enhanced prompt."
        )

    return {
        "enhanced_prompt": enhanced,
        "explanation": explanation
    }