import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth scrolling for the page with Lenis.
 * It respects prefers-reduced-motion and cleans itself up on unmount.
 */
function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      respectReducedMotion: true,
    });

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      document.body.style.overflow = "";
    };
  }, []);

  return null;
}

export default SmoothScroll;
