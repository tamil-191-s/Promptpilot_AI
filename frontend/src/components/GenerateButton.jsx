export default function GenerateButton({ onClick, loading, disabled }) {
  return (
    <button className="generate-button" onClick={onClick} disabled={disabled || loading}>
      {loading ? (
        <>
          <span className="spinner" />
          <span>Improving your prompt...</span>
        </>
      ) : (
        <>
          <span>✦</span>
          <span>Generate enhanced prompt</span>
          <span className="button-arrow">→</span>
        </>
      )}
    </button>
  );
}