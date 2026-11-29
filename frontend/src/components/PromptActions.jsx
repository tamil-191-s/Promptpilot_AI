export default function PromptActions({ prompt, onCopy, copied, onReset }) {
  if (!prompt) return null;
  return (
    <div className="result-actions">
      <button className="copy-button" onClick={onCopy}>
        {copied ? "✓ Copied!" : "▣ Copy prompt"}
      </button>
      <button className="secondary-button" onClick={onReset}>Start again</button>
    </div>
  );
}