import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Dropdown from "./Dropdown.jsx";

export default function EducationSection() {
  if (!isLive("education")) return null;
  const { heading, open, items } = data.education;
  return (
    <Dropdown id="education" heading={heading} open={open}>
      <ul className="jobs">
        {items.map((e) => (
          <li key={e.title} className="job">
            <h3>{e.title}</h3>
            <p className="muted">{e.school}</p>
          </li>
        ))}
      </ul>
    </Dropdown>
  );
}
