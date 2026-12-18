import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FiArrowDown, FiArrowUpRight, FiMove, FiSun } from "react-icons/fi";
import { asset, profile } from "../data/profile";

const workshop = (name) => asset("/workshop/" + name + ".webp");

export default function Hero() {
  const scene = useRef(null);
  const sign = useRef(null);
  const depth = useRef(null);
  const nudge = useRef(() => {});
  const [lit, setLit] = useState(true);

  useEffect(() => {
    const room = scene.current;
    const board = sign.current;
    const scenery = depth.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let visible = true;
      let response;
      let restingAngle;
      const idle = gsap.fromTo(board, { rotation: -1.35 }, {
        rotation: 1.35, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true,
      });
      const active = () => visible && !document.hidden;
      const sync = () => {
        room.classList.toggle("ambient-paused", !active());
        (response || idle).paused(!active());
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.05;
        sync();
      }, { threshold: 0.05 });
      observer.observe(room);
      document.addEventListener("visibilitychange", sync);
      const shift = gsap.quickTo(scenery, "x", { duration: 0.9, ease: "power3.out" });
      const move = (event) => {
        if (active() && event.pointerType === "mouse") shift((event.clientX / window.innerWidth - 0.5) * 16);
      };
      const reset = () => shift(0);
      room.addEventListener("pointermove", move);
      room.addEventListener("pointerleave", reset);
      nudge.current = (angle) => {
        if (!active()) return;
        if (!response) restingAngle = gsap.getProperty(board, "rotation");
        idle.pause();
        response?.kill();
        response = gsap.timeline({ onComplete: () => { response = undefined; idle.resume(); } })
          .to(board, { rotation: angle, duration: 0.24, ease: "power2.out" })
          .to(board, { rotation: restingAngle, duration: 1.55, ease: "elastic.out(1, 0.5)" });
      };
      return () => {
        response?.kill();
        shift.tween.kill();
        nudge.current = () => {};
        observer.disconnect();
        document.removeEventListener("visibilitychange", sync);
        room.removeEventListener("pointermove", move);
        room.removeEventListener("pointerleave", reset);
        room.classList.remove("ambient-paused");
        gsap.set([board, scenery], { clearProps: "transform" });
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section id="home" ref={scene} className={lit ? "workshop lamp-lit" : "workshop"} aria-labelledby="hero-name">
      <div className="workshop-depth" ref={depth} aria-hidden="true">
        <picture><source media="(max-width: 700px)" srcSet={workshop("room-small")} /><img className="workshop-room" src={workshop("room")} alt="" fetchpriority="high" /></picture>
        <div className="workshop-light" />
        <img className="workshop-plant" src={workshop("plant")} alt="" />
        <div className="workshop-dust">{Array.from({ length: 9 }, (_, index) => <i key={index} style={{ "--particle": index }} />)}</div>
        <img className="workshop-lamp" src={workshop("lamp")} alt="" />
      </div>
      <div className="shell workshop-layout">
        <div className="workshop-intro">
          <h1 id="hero-name">Muhammad<br />Saad Alam</h1>
          <p className="workshop-role">Senior Software Engineer</p>
          <p className="workshop-deck">I lead and build software from problem definition through launch. Over 8 years, I’ve shipped games, multiplayer features, backend services and full-stack applications.</p>
          <div className="workshop-actions">
            <a className="workshop-primary" href="#projects">View work <FiArrowDown aria-hidden="true" /></a>
            <a href={profile.cv} target="_blank" rel="noreferrer">Résumé <FiArrowUpRight aria-hidden="true" /></a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="billboard-station">
          <aside className="billboard-rig" ref={sign} aria-labelledby="billboard-title"
            onPointerEnter={(event) => { if (event.pointerType === "mouse") nudge.current(2.6); }}
            onPointerUp={(event) => { if (event.pointerType === "touch") nudge.current(-3); }}>
            <span className="billboard-mount mount-left" aria-hidden="true" />
            <span className="billboard-mount mount-right" aria-hidden="true" />
            <div className="billboard" style={{ "--brass-surface": `url(${workshop("brass")})` }}>
              <img src={asset("/saad-alam.webp")} alt="Muhammad Saad Alam" width="900" height="900" />
              <div>
                <h2 id="billboard-title">Engineering Expertise</h2>
                <ul>
                  <li>Game &amp; Multiplayer Development</li>
                  <li>Backend &amp; Full-Stack Engineering</li>
                  <li>System Architecture &amp; Cloud</li>
                </ul>
              </div>
            </div>
          </aside>
          <div className="desk-controls">
            <button className="lamp-switch" aria-pressed={lit} type="button" onClick={() => setLit(!lit)}>
              <FiSun aria-hidden="true" /> Desk lamp
            </button>
            <button className="lamp-switch billboard-nudge" aria-label="Nudge the billboard" type="button" onClick={() => nudge.current(-3)}><FiMove aria-hidden="true" /> Nudge sign</button>
          </div>
        </div>
      </div>
    </section>
  );
}
