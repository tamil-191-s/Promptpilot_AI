const fields = [
  {
    key: "category",
    label: "Category",
    options: ["General", "Learning", "Coding", "Writing", "Research", "Creative", "Business"]
  },
  {
    key: "tone",
    label: "Tone",
    options: ["Clear", "Friendly", "Professional", "Academic", "Creative", "Concise"]
  },
  {
    key: "detail_level",
    label: "Detail level",
    options: ["Simple", "Balanced", "Detailed"]
  },
  {
    key: "output_format",
    label: "Output format",
    options: ["Structured", "Step by step", "Bullet points", "Paragraph", "Table", "Code"]
  }
];

export default function SettingsPanel({ settings, onChange }) {
  return (
    <section className="settings-card">
      <div className="section-heading compact">
        <div>
          <div className="eyebrow">02 / PERSONALIZE</div>
          <h2>Prompt settings</h2>
        </div>
        <span className="step-icon">⚙</span>
      </div>
      <div className="settings-grid">
        {fields.map((field) => (
          <label className="setting-field" key={field.key}>
            <span>{field.label}</span>
            <select value={settings[field.key]} onChange={(e) => onChange(field.key, e.target.value)}>
              {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
        ))}
      </div>
    </section>
  );
}