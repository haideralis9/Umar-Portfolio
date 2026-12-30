import data from "./portfolioData.js";

const hasContact = () => {
  const c = data.contact;
  return [c.email, c.phone, c.whatsapp, c.location, c.formEndpoint, data.social.linkedin, data.social.instagram].some(Boolean);
};

export const isLive = (key) =>
  Boolean(data[key]?.visible) && (key === "contact" ? hasContact() : data[key].items.length > 0);

export const navItems = [
  { label: "Home", id: "home", live: true },
  { label: "About", id: "about", live: true },
  { label: "Services", id: "services", live: isLive("services") },
  { label: "Portfolio", id: "portfolio", live: isLive("portfolio") },
  { label: "Contact", id: "contact", live: isLive("contact") },
];

export const goTo = (id) => (event) => {
  event?.preventDefault();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = id === "home" ? document.body : document.getElementById(id);
  target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
};
