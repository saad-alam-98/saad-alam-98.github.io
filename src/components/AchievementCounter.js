import React, { useEffect, useRef, useState } from "react";

function formatCount(count, target) {
  if (target >= 1000000) {
    return count >= target ? "1M+" : `${Math.floor(count / 1000)}K+`;
  }
  return `${Math.floor(count)}+`;
}

export default function AchievementCounter({ value, label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return undefined;

    let frameId;
    let observer;
    const animate = () => {
      const startedAt = performance.now();
      setCount(0);
      const tick = (now) => {
        const progress = Math.min((now - startedAt) / 1200, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(progress === 1 ? value : value * eased);
        if (progress < 1) frameId = requestAnimationFrame(tick);
      };
      frameId = requestAnimationFrame(tick);
    };

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        animate();
      }
    }, { threshold: 0.35 });
    observer.observe(node);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value]);

  return <b ref={ref} aria-label={label}>{formatCount(count, value)}</b>;
}
