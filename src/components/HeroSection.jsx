import { useRef } from "react";
import data from "../data/portfolioData.js";
import useHeroMotion from "../hooks/useHeroMotion.js";
import useScrollSink from "../hooks/useScrollSink.js";

export default function HeroSection() {
  const hero = useRef(null);
  const track = useRef(null);
  useHeroMotion(hero, track);
  useScrollSink(hero);
  // First word sits left of the neck, the rest sits right of it.
  const [first, ...rest] = data.title.toUpperCase().split(" ");
  const words = <><span>{first}</span> <span>{rest.join(" ")}</span></>;
  const p = data.heroPortrait;

  return (
    <section id="home" ref={hero} className="hero" aria-label="Introduction">
      <div className="title-reveal">
        <div ref={track} className="title-track">
          <div className="word">
            <h1 className="split">{words}</h1>
            <span className="split glitch g1" aria-hidden="true">{words}</span>
            <span className="split glitch g2" aria-hidden="true">{words}</span>
          </div>
        </div>
      </div>
      <div className="portrait">
        <img src={p.src} width={p.width} height={p.height} alt={p.alt} fetchPriority="high" draggable="false" />
      </div>
    </section>
  );
}
