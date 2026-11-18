import React from "react";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { asset, profile } from "../data/profile";
import AchievementCounter from "./AchievementCounter";
import GameplayReel from "./GameplayReel";

export default function Hero() {
  return (
    <section id="home" className="editorial-home shell">
      <div className="editorial-intro">
        <div className="editorial-lead">
          <p className="editorial-role">Senior Gameplay &amp; Software Engineer · Unity / C#</p>
          <h1>Muhammad<br />Saad Alam</h1>
          <p className="editorial-statement">I build the systems behind play.</p>
          <p className="editorial-deck">Senior gameplay and software engineer with 8+ years building commercial Unity games. I led development of Narcos: Idle Empire of Crime, built Tollan Survivors’ combat and boss systems, and shipped socket multiplayer for Spades.</p>
          <div className="editorial-lead-actions">
            <a href="#featured">See gameplay <FiArrowDown aria-hidden="true" /></a>
            <a href={profile.cv} target="_blank" rel="noreferrer">View résumé <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="editorial-id-motion" onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          const card = event.currentTarget.firstElementChild;
          card.style.transform = `perspective(1000px) rotateX(${(-y * 2).toFixed(2)}deg) rotateY(${(x * 2).toFixed(2)}deg)`;
          card.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
          card.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
        }} onPointerLeave={(event) => { event.currentTarget.firstElementChild.style.transform = "none"; }}>
        <aside className="editorial-id" aria-label="Profile and contact details">
          <div className="editorial-id-top">
            <div className="editorial-id-photo"><img src={asset("/saad-alam.webp")} alt="Portrait of Muhammad Saad Alam" width="900" height="900" fetchpriority="high" /></div>
            <div className="editorial-id-copy"><strong>Muhammad Saad Alam</strong><span className="editorial-id-role">Senior Gameplay Engineer</span><span>Gameplay · Multiplayer · Backend Systems</span></div>
          </div>
          <dl>
            <div><dt>Shipped games</dt><dd><AchievementCounter value={5} label="5 or more shipped games" /> across mobile and browser</dd></div>
            <div><dt>Game reach</dt><dd><AchievementCounter value={1000000} label="1 million or more downloads" /> downloads · El Patrón</dd></div>
            <div><dt>Live operations</dt><dd>Weekly events and rewards updated remotely</dd></div>
            <div><dt>Experience</dt><dd>Building games since <b>2017</b></dd></div>
            <div><dt>Work</dt><dd>Remote · US/EU hours</dd></div>
          </dl>
          <div className="editorial-id-actions">
            <a href={`mailto:${profile.email}`}>Email me</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </aside>
        </div>
      </div>
      <GameplayReel />
    </section>
  );
}
