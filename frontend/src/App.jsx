import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import PromptInput from "./components/PromptInput.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import GenerateButton from "./components/GenerateButton.jsx";
import ResultCard from "./components/ResultCard.jsx";
import PromptActions from "./components/PromptActions.jsx";
import { generatePrompt } from "./services/api.js";
import "./styles/App.css";

const initialSettings = {
  category: "General",
  tone: "Clear",
  detail_level: "Detailed",
  output_format: "Structured"
};

export default function App() {
  const [instruction, setInstruction] = useState("");
  const [settings, setSettings] = useState(initialSettings);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function updateSetting(key, value) {
    setSettings((previous) => ({ ...previous, [key]: value }));
  }

  async function handleGenerate() {
    if (instruction.trim().length < 3) {
      setError("Please enter an instruction with at least 3 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setCopied(false);

    try {
      const response = await generatePrompt({ instruction: instruction.trim(), ...settings });
      setResult(response);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result.enhanced_prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Clipboard access was blocked. Select and copy the prompt manually.");
    }
  }

  function handleReset() {
    setInstruction("");
    setResult(null);
    setError("");
    setCopied(false);
    setSettings(initialSettings);
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <section className="hero">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <span className="hero-kicker"><span className="status-dot" /> YOUR AI PROMPT WORKSPACE</span>
          <h1>Turn simple ideas into<br /><span>powerful prompts.</span></h1>
          <p>Give your idea a little direction. PromptPilot transforms it into a clear prompt to help AI deliver better responses.</p>
        </section>

        <div className="workspace">
          <PromptInput value={instruction} onChange={setInstruction} onExample={setInstruction} />
          <SettingsPanel settings={settings} onChange={updateSetting} />
          <GenerateButton onClick={handleGenerate} loading={loading} disabled={!instruction.trim()} />

          {error && <div className="error-box" role="alert"><span>!</span>{error}</div>}
          <ResultCard prompt={result?.enhanced_prompt} explanation={result?.explanation} />
          <PromptActions prompt={result?.enhanced_prompt} onCopy={handleCopy} copied={copied} onReset={handleReset} />
        </div>

        <footer className="footer">
          <span>PromptPilot AI</span>
          <span>Built to help you communicate better with AI.</span>
        </footer>
      </main>
    </div>
  );
}