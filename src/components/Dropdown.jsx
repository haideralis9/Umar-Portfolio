// Heading that opens and closes its section. Native <details>, so it works by keyboard too.
export default function Dropdown({ id, heading, open, children }) {
  return (
    <section id={id} className="drop" aria-label={heading.replace(/\.$/, "")}>
      <details open={open}>
        <summary>
          <h2>{heading}</h2>
          <svg viewBox="0 0 24 14" width="28" height="16" aria-hidden="true"><path d="M2 2l10 10L22 2" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        </summary>
        <div className="drop-body">{children}</div>
      </details>
    </section>
  );
}
