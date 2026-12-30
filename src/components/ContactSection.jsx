import { useState } from "react";
import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Section from "./Section.jsx";

export default function ContactSection() {
  const [status, setStatus] = useState("");
  if (!isLive("contact")) return null;
  const c = data.contact, s = data.social;
  const rows = [
    ["Email", c.email, c.email && `mailto:${c.email}`],
    ["Phone", c.phone, c.phone && `tel:${c.phone.replace(/\s/g, "")}`],
    ["WhatsApp", c.whatsapp, c.whatsapp && `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`],
    ["LinkedIn", s.linkedin, s.linkedin],
    ["Instagram", s.instagram, s.instagram],
    ["Location", c.location],
    ["Availability", c.availability],
    ["Preferred locations", c.preferredLocations],
  ].filter(([, v]) => v);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Sending…");
    try {
      const r = await fetch(c.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you.");
    } catch {
      setStatus("Your message was not sent. Please try again or use email.");
    }
  };

  return (
    <Section id="contact" heading={c.heading}>
      <dl className="contact-list">
        {rows.map(([k, v, href]) => (
          <div key={k}><dt>{k}</dt><dd>{href ? <a href={href}>{v}</a> : v}</dd></div>
        ))}
      </dl>
      {c.formEndpoint && (
        <form className="form" onSubmit={submit}>
          {["Name", "Email", "Subject"].map((l) => (
            <label key={l}>{l}<input name={l.toLowerCase()} type={l === "Email" ? "email" : "text"} required /></label>
          ))}
          <label>Message<textarea name="message" rows="6" required /></label>
          <button className="btn" type="submit">Send Message</button>
          <p role="status">{status}</p>
        </form>
      )}
    </Section>
  );
}
