const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");

export async function generatePrompt(data) {
  let response;

  try {
    response = await fetch(`${API_URL}/api/generate-prompt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  } catch {
    throw new Error("Cannot connect to the backend. Make sure FastAPI is running at " + API_URL + ".");
  }

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.detail || `Request failed (${response.status}).`);
  }

  if (!result.enhanced_prompt) {
    throw new Error("The backend response did not contain an enhanced prompt.");
  }

  return result;
}