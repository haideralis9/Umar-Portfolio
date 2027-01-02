import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Dropdown from "./Dropdown.jsx";
import Certificate from "./Certificate.jsx";

export default function EducationSection() {
  if (!isLive("education")) return null;
  const { heading, open, items } = data.education;
  return (
    <Dropdown id="education" heading={heading} open={open}>
      <ul className="jobs">
        {items.map((e) => (
          <li key={e.title} className="job edu">
            <div>
              <h3>{e.title}</h3>
              <p className="muted">{e.school}</p>
              {e.date && <p className="muted">Completed: {e.date}</p>}
            </div>
            {e.certificate && <Certificate title={e.title} image={e.certificate} date={e.date} />}
          </li>
        ))}
      </ul>
    </Dropdown>
  );
}
