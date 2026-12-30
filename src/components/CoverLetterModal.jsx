import { useEffect, useRef } from "react";
import rich from "./rich.jsx";

// Native <dialog>: traps focus, closes with Esc and returns focus to the button.
export default function CoverLetterModal({ letter, open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) {
      d.showModal();
      d.querySelector(".letter-body").scrollTop = 0;
    }
    if (!open && d.open) d.close();
    document.documentElement.classList.toggle("modal-open", open);
  }, [open]);

  return (
    <dialog ref={ref} className="letter" aria-labelledby="letter-h" onClose={onClose}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="letter-sheet">
        <header>
          <h2 id="letter-h">{letter.title}</h2>
          <button type="button" onClick={onClose} aria-label="Close cover letter">✕</button>
        </header>
        <div className="letter-body" tabIndex={0} lang="en">
          <p>{rich(letter.greeting)}</p>
          {letter.paragraphs.map((t, i) => <p key={i}>{rich(t)}</p>)}
          <p>{letter.signoff.map((line) => <span key={line}>{rich(line)}<br /></span>)}</p>
        </div>
      </div>
    </dialog>
  );
}
