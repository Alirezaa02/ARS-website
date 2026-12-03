import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, animate } from "framer-motion";

// Animated number that counts up when scrolled into view.
// Supports non-numeric displays (e.g. "24/7") via the `display` prop.
export default function Counter({ value, suffix = "", prefix = "", display, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(0);
  // Prerendering never scrolls this into view, so without this the static HTML
  // (what crawlers and AI tools actually read) would ship the pre-animation "0"
  // instead of the real number. Real visitors still get the count-up animation
  // below — this only changes what the zero-JS snapshot shows.
  const isPrerender = typeof window !== "undefined" && window.__ARS_PRERENDER__;
  const finalText = display ?? prefix + value.toFixed(decimals) + suffix;
  const [text, setText] = useState(isPrerender ? finalText : display ?? prefix + "0" + suffix);

  useEffect(() => {
    // Static (non-animated) values are shown immediately — no need to wait
    // on scroll-into-view detection for text that doesn't count up anyway.
    if (display) return;
    if (isPrerender) return;
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setText(prefix + v.toFixed(decimals) + suffix),
    });
    return controls.stop;
  }, [inView, value, display, prefix, suffix, decimals, mv, isPrerender]);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
