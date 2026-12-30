// Development-only checklist. Hidden when previewMode is false.
import data from "../data/portfolioData.js";

export default function PreviewNotes() {
  const todo = [
    "Portrait, photo and logos are extracted from your design image. Add the original files.",
    data.companies.some((c) => !c.confirmed) && "Confirm employment at the three companies.",
    "Confirm the biography.",
    data.about.documents.some((d) => !d.file && !d.letter) && "Add your CV PDF.",
    (!data.social.linkedin || !data.social.instagram) && "Add LinkedIn and Instagram links.",
    "Services, Experience, Portfolio, Certifications, Skills and Contact are hidden until you send content.",
  ].filter(Boolean);
  return (
    <details className="preview-notes">
      <summary>Preview notes ({todo.length})</summary>
      <ul>{todo.map((t) => <li key={t}>{t}</li>)}</ul>
    </details>
  );
}
