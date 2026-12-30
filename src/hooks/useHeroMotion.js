import { useEffect } from "react";

const MAX_X = 32, MAX_Y = 12, EASE = 0.08, COOLDOWN = 1000, BURST = 760, REPEAT = 3200 /* auto glitch every 3.2s; 0 = only on hover/touch */;

// Moves the heading towards the pointer and fires short glitch bursts.
// Writes to the DOM directly so React never re-renders during animation.
export default function useHeroMotion(heroRef, trackRef) {
  useEffect(() => {
    const hero = heroRef.current, track = trackRef.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    const pos = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
    let frame = 0, lastGlitch = -COOLDOWN, timer = 0, back = 0;

    const tick = () => {
      pos.x += (goal.x - pos.x) * EASE;
      pos.y += (goal.y - pos.y) * EASE;
      const settled = Math.abs(goal.x - pos.x) < 0.05 && Math.abs(goal.y - pos.y) < 0.05;
      if (settled) Object.assign(pos, goal);
      track.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const run = () => { frame ||= requestAnimationFrame(tick); };

    const follow = (e) => {
      if (reduce.matches) return;
      const box = hero.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height) * 2 - 1));
      // never push the lettering past either edge of the hero
      const [first, second] = track.querySelectorAll("h1 span");
      const roomX = nx < 0
        ? first.getBoundingClientRect().left - box.left - pos.x
        : box.right - second.getBoundingClientRect().right + pos.x;
      goal.x = nx * Math.max(0, Math.min(MAX_X, roomX - 2));
      goal.y = ny * MAX_Y;
      run();
    };
    const move = (e) => { if (mouse.matches && e.pointerType !== "touch") follow(e); };
    // Touch events (not pointer events) keep reporting while the page scrolls.
    const touch = (e) => { clearTimeout(back); follow(e.touches[0]); };
    const release = () => { clearTimeout(back); back = setTimeout(leave, 450); };
    const tap = (e) => { touch(e); glitch(700); };
    const leave = () => { goal.x = goal.y = 0; run(); };
    // A finger also fires pointerleave; touch release is handled separately.
    const mouseLeave = (e) => { if (e.pointerType !== "touch") leave(); };
    const glitch = (wait) => {
      const now = performance.now();
      if (reduce.matches || now - lastGlitch < (typeof wait === "number" ? wait : COOLDOWN)) return;
      lastGlitch = now;
      hero.classList.add("glitching");
      timer = setTimeout(() => hero.classList.remove("glitching"), BURST);
    };

    const auto = REPEAT && setInterval(() => {
      const onScreen = hero.getBoundingClientRect().bottom > 120;
      if (onScreen && !document.hidden) glitch(BURST + 200);
    }, REPEAT);

    const heading = track.querySelector("h1");
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", mouseLeave);
    hero.addEventListener("pointerenter", glitch);
    heading.addEventListener("pointerenter", glitch);
    heading.addEventListener("pointerdown", glitch);
    hero.addEventListener("touchstart", tap, { passive: true });
    hero.addEventListener("touchmove", touch, { passive: true });
    hero.addEventListener("touchend", release);
    hero.addEventListener("touchcancel", release);
    return () => {
      hero.removeEventListener("touchstart", tap);
      hero.removeEventListener("touchmove", touch);
      hero.removeEventListener("touchend", release);
      hero.removeEventListener("touchcancel", release);
      clearTimeout(back);
      clearInterval(auto);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", mouseLeave);
      hero.removeEventListener("pointerenter", glitch);
      heading.removeEventListener("pointerenter", glitch);
      heading.removeEventListener("pointerdown", glitch);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [heroRef, trackRef]);
}
