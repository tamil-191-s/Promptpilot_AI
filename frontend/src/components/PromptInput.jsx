const examples = [
  "Explain machine learning to a beginner with simple examples",
  "Create a study plan for my upcoming exams",
  "Help me debug a Python program"
];

export default function PromptInput({ value, onChange, onExample }) {
  return (
    <section className="input-card">
      <div className="section-heading">
        <div>
          <div className="eyebrow">01 / YOUR IDEA</div>
          <h2>What do you want AI to do?</h2>
          <p>Write your idea naturally. PromptPilot will refine it.</p>
        </div>
        <span className="step-icon">✎</span>
      </div>

      <textarea
        className="prompt-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Example: teach me Python and help me make a beginner project..."
        maxLength={5000}
        rows={6}
      />
      <div className="textarea-footer">
        <span>Be as simple or detailed as you like.</span>
        <span>{value.length}/5000</span>
      </div>
      <div className="examples">
        <span className="examples-label">Try an example:</span>
        {examples.map((example) => (
          <button type="button" className="example-chip" key={example} onClick={() => onExample(example)}>
            {example}
          </button>
        ))}
      </div>
    </section>
  );
}