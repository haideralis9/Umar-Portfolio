import { useEffect } from "react";

const SPEED = 0.55; // how far the portrait sinks for each pixel scrolled

// Slides the portrait down behind the hero's bottom border while scrolling,
// and brings it back when scrolling up. The hero clips it (overflow: hidden).
export default function useScrollSink(heroRef) {
  useEffect(() => {
    const img = heroRef.current.querySelector(".portrait img");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = reduce.matches ? 0 : Math.min(Math.max(window.scrollY, 0) * SPEED, img.offsetHeight);
      img.style.transform = `translate3d(0, ${y}px, 0)`;
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [heroRef]);
}
