import React, { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { asset } from "../data/profile";

export default function GameplayReel() {
  const videoRef = useRef(null);
  const userPaused = useRef(false);
  const userStarted = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 700px)").matches);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const update = () => setMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    video.pause();
    video.load();
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden || (motion.matches && !userStarted.current)) video.pause();
      else if (!mobile && !motion.matches && !userPaused.current) video.play().catch(() => setPlaying(false));
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.25 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [mobile]);

  const toggle = () => {
    const video = videoRef.current;
    if (video.paused) {
      userPaused.current = false;
      userStarted.current = true;
      video.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      userStarted.current = false;
      video.pause();
    }
  };

  return (
    <figure id="featured" className="editorial-reel" aria-label="Merged gameplay showcase">
      <div className="editorial-reel-frame">
        <video ref={videoRef}
          poster={asset(mobile ? "/gameplay-reel-poster.jpg" : "/gameplay-reel-wide-poster.jpg")}
          muted loop playsInline preload="none"
          aria-label="Gameplay from Tollan Survivors, Narcos, El Patrón, High Tide, Crack the Block, Drift 2 Win, Wonder Ball, Filler 3D, Angry Bees, and Jump Shot Mania, with project highlights"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source src={asset("/gameplay-reel.mp4")} media="(max-width: 700px)" type="video/mp4" />
          <source src={asset("/gameplay-reel-wide.mp4")} media="(min-width: 701px)" type="video/mp4" />
        </video>
        <button type="button" className={`editorial-reel-control${playing ? " is-playing" : ""}`}
          onClick={toggle} aria-label={playing ? "Pause gameplay reel" : "Play gameplay reel"}>
          {playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
          <span>{playing ? "Pause reel" : "Play reel"}</span>
        </button>
      </div>
    </figure>
  );
}
