import { useEffect, useRef, useState } from "react";
import data from "../data/portfolioData.js";
import { navItems, goTo } from "../data/sections.js";
import ThemeToggle from "./ThemeToggle.jsx";
import useTheme from "../hooks/useTheme.js";
import SocialLink from "./SocialLink.jsx";

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.scrollY < 8) return setActive("");
      const line = window.innerHeight * 0.55;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = "home";
      navItems.forEach(({ id, live }) => {
        const el = document.getElementById(id);
        if (live && el && (el.getBoundingClientRect().top < line || (atEnd && id !== "home"))) current = id;
      });
      setActive(current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);
  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const [mode, toggleMode] = useTheme();
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const links = navItems.map(({ label, id, live }) =>
    live ? (
      <li key={id} data-nav={id}>
        <a className="navlink" href={id === "home" ? data.siteUrl : `#${id}`} aria-current={active === id ? "true" : undefined}
           onClick={(e) => {
             setOpen(false);
             // On the live site Home scrolls up slowly; anywhere else it opens the site.
             if (id !== "home" || location.origin === new URL(data.siteUrl).origin) goTo(id)(e);
           }}>
          {label}
        </a>
      </li>
    ) : (
      <li key={id} data-nav={id}>
        <span className="navlink is-off" aria-disabled="true" title="Coming soon">{label}</span>
      </li>
    )
  );

  return (
    <header className="header">
      <a className="brand" href="#home" onClick={goTo("home")}>
        <img src={mode === "dark" ? data.logo.darkSrc : data.logo.src} width={data.logo.width} height={data.logo.height} alt={`${data.name} – home`} />
      </a>
      <nav className="nav-main" aria-label="Main">
        <ul>{links}</ul>
      </nav>
      <div className="nav-social">
        <SocialLink label="LinkedIn" url={data.social.linkedin} />
        <SocialLink label="Instagram" url={data.social.instagram} />
      </div>
      <ThemeToggle mode={mode} onToggle={toggleMode} />
      <button ref={button} type="button" className="burger" aria-expanded={open} aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" hidden={!open}>
        <ul>{links}</ul>
        <div className="mobile-social">
          <SocialLink label="LinkedIn" url={data.social.linkedin} />
          <SocialLink label="Instagram" url={data.social.instagram} />
        </div>
      </nav>
    </header>
  );
}
