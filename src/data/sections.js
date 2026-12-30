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

const DURATION = 1300; // milliseconds for a navigation scroll
let frame = 0;
const stop = () => cancelAnimationFrame(frame);
// The visitor's own scrolling always takes over.
["wheel", "touchstart", "mousedown", "keydown"].forEach((t) => addEventListener(t, stop, { passive: true }));

// Content of the section rises and fades in as the page arrives.
const reveal = (section) =>
  [...section.children].forEach((child, i) =>
    child.animate(
      [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 900, delay: DURATION * 0.55 + i * 180, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }
    )
  );

// Own animation instead of native smooth scrolling, so the speed is the same in
// every browser and still works when the computer has animations turned off.
export const goTo = (id) => (event) => {
  event?.preventDefault();
  stop();
  const target = id === "home" ? document.body : document.getElementById(id);
  if (!target) return;
  const from = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = id === "home" ? 0 : Math.min(target.getBoundingClientRect().top + from, max);
  if (id !== "home") reveal(target);
  let start;
  const step = (now) => {
    start ??= now;
    const t = Math.min((now - start) / DURATION, 1);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
    window.scrollTo({ top: from + (to - from) * eased, behavior: "instant" });
    if (t < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
};
