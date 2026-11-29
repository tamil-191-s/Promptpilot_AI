export default function ResultCard({ prompt, explanation }) {
  if (!prompt) return null;

  return (
    <section className="result-card" aria-live="polite">
      <div className="result-top">
        <div>
          <div className="eyebrow">03 / YOUR RESULT</div>
          <h2>Enhanced prompt</h2>
          <p>Your refined instruction is ready to use.</p>
        </div>
        <span className="result-tag">✦ Generated</span>
      </div>
      <div className="result-prompt">{prompt}</div>
      {explanation && (
        <div className="explanation">
          <span className="explanation-icon">✧</span>
          <div><strong>What improved</strong><p>{explanation}</p></div>
        </div>
      )}
    </section>
  );
}