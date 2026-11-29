export default function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#" aria-label="PromptPilot AI home">
        <span className="brand-mark">✦</span>
        <span>PromptPilot <span className="brand-ai">AI</span></span>
      </a>
      <span className="nav-badge"><span className="status-dot" /> AI prompt studio</span>
    </header>
  );
}