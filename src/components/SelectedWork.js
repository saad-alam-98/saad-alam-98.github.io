import React, { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiPlay } from "react-icons/fi";
import GameplayReel from "./GameplayReel";
import TollanContributions from "./TollanContributions";
import projects from "../data/projects.json";
import { asset, profile } from "../data/profile";

export const featuredProjectIds = [21, 4, 3, 1];
const featured = featuredProjectIds.map((id) => projects.find((project) => project.id === id));
const unavailableListings = new Set([3, 4]);
const contributions = {
  4: "Led developer delivery and PR reviews. Built Battle Mode and puzzles, and connected event schedules, milestones and leaderboard rewards to remote configuration. Handled Android and iOS store releases, used Unity Cloud Build and loaded event content with Addressables.",
  3: "Handled Android and iOS store releases, used Unity Cloud Build and loaded event content with Addressables.",
};

export function SelectedWork({ watch }) {
  const preview = useRef(null);
  useEffect(() => {
    const video = preview.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    const pauseWhenHidden = () => { if (document.hidden) video.pause(); };
    observer.observe(video);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);
  return (
    <div className="selected-work">
      <header className="work-heading">
        <div><h2>Featured work</h2><p>Gameplay, multiplayer and the systems behind them.</p></div>
        <a className="text-link" href="#saudi-plus">Saudi Plus backend case study <FiArrowRight aria-hidden="true" /></a>
      </header>
      <GameplayReel />
      {featured.map((project, index) => (
        <article className="feature" key={project.id} id={`project-${project.id}`}>
          <div className="feature-media">
            {index === 0 ? (
              <video ref={preview} className="feature-preview" controls playsInline preload="none"
                poster={asset("/tollan-preview.webp")} src={asset("/tollan-preview.mp4")}
                aria-label="Tollan Survivors gameplay preview" />
            ) : (
              <img src={asset(project.icon)} className={project.id === 1 ? "spades-art" : undefined} alt={`${project.title} artwork`} width="400" height="400" loading="lazy" />
            )}
          </div>
          <div className="feature-copy">
            <h3>{index === 0 ? "Tollan Universe" : project.title}</h3>
            {index === 0 ? (
              <>
                <p className="feature-role">Senior Software Engineer · January 2025–November 2026</p>
                <p>I built survival combat and progression for Tollan Survivors and owned features across the database, API and React UI for Tollan Hub.</p>
                <div className="feature-results">
                  <span><strong>Build optimization</strong> — Automated asset cleanup to streamline Unity builds and reduce client build size.</span>
                  <span><strong>Feature ownership and delivery</strong> — Led development of raffle and admin features from requirements through release under tight deadlines.</span>
                </div>
                <TollanContributions />
              </>
            ) : (
              <>
                <p>{project.description}</p>
                {project.id === 3 && <p className="feature-result"><strong>1M+</strong> downloads</p>}
                <p className="feature-tech">{project.technologies.join(" · ")}</p>
                {contributions[project.id] && <details><summary>Technical contributions</summary><p>{contributions[project.id]}</p></details>}
              </>
            )}
            <div className="project-actions">
              {index !== 0 && project.videoLink && <button type="button" className="text-link" onClick={() => watch(project)}>Watch gameplay <FiPlay aria-hidden="true" /></button>}
              {index === 0 && <button type="button" className="text-link" onClick={() => watch(project)}>Full gameplay <FiPlay aria-hidden="true" /></button>}
              <a className="text-link" href={project.playStoreLink} target="_blank" rel="noreferrer">{unavailableListings.has(project.id) ? "Original Google Play listing" : project.storeLabel || "Google Play"} <FiArrowUpRight aria-hidden="true" /></a>
            </div>
            {unavailableListings.has(project.id) && <p className="listing-note">The original store listing is currently unavailable.</p>}
          </div>
        </article>
      ))}
    </div>
  );
}

const nodes = [
  { title: "Clients", detail: "Mobile, business and dashboard audiences consume separate API surfaces documented in Swagger.", path: [0, 1] },
  { title: "ASP.NET Core API", detail: "Controllers bind requests and invoke feature services for offers, redemptions, invoices and points. The application is a layered monolith.", path: [0, 1, 3, 4] },
  { title: "Identity & permissions", detail: "ASP.NET Core Identity provides account management. JWT bearer validation and permission claims govern access to protected controller actions.", path: [1, 2] },
  { title: "Entity Framework Core", detail: "Repositories and application services use the EF Core context to query and save domain data. Offer creation uses a SQL transaction.", path: [1, 3, 4] },
  { title: "SQL Server", detail: "SQL Server stores application data. EF Core migrations define the schema and are applied at application startup.", path: [3, 4] },
  { title: "AWS integrations", detail: "S3 stores uploaded assets and CloudFront serves them. SNS and SQS support notification delivery and queue-based processing.", path: [1, 5, 6] },
  { title: "Hosted workers", detail: "The application hosts background workers. The SQS notification processor reads queued messages, resolves active recipients and publishes via SNS.", path: [6, 5] },
];
const connections = [[0,1],[1,2],[1,3],[3,4],[1,5],[5,6]];

export function SaudiPlus() {
  const [selected, setSelected] = useState(1);
  const node = nodes[selected];
  const grid = useRef(null);
  useEffect(() => {
    const diagram = grid.current;
    let visible = false;
    const sync = () => diagram.classList.toggle("motion-paused", !visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(diagram);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <section id="saudi-plus" className="saudi-case" aria-labelledby="saudi-title">
      <div id="case-saudi-plus" className="case-layout">
        <div className="case-intro">
          <h2 id="saudi-title">Saudi Plus</h2>
          <p className="case-lead">Backend engineering for offers, redemptions and rewards.</p>
          <p>I built the backend for business offers, redemptions, invoices and wallet points, with Arabic and English localization. The archived application exposes APIs for mobile, business and dashboard clients.</p>
          <a className="text-link" href={profile.caseStudy} target="_blank" rel="noreferrer">Read the backend case study <FiArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="architecture">
          <h3>Application architecture</h3>
          <div ref={grid} className="architecture-grid motion-paused" role="group" aria-label="Explore architecture components">
            <svg viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
              {connections.map(([from,to]) => {
                const positions = [[50,50],[150,50],[250,50],[150,150],[250,150],[150,250],[250,250]];
                const [x1,y1] = positions[from];
                const [x2,y2] = positions[to];
                const active = node.path.includes(from) && node.path.includes(to);
                const className = active ? "flow-active" : undefined;
                if (from === 1 && to === 5) {
                  return <path key="api-aws" d="M150 50 H98 V250 H150" className={className} />;
                }
                return <line key={`${from}-${to}`} x1={x1} y1={y1} x2={x2} y2={y2} className={className} />;
              })}
            </svg>
            {nodes.map(({ title }, index) => (
              <button type="button" className={`architecture-node node-${index}`} key={title} aria-pressed={index === selected}
                onClick={() => setSelected(index)}>{title}</button>
            ))}
          </div>
          <div className="architecture-detail" aria-live="polite"><strong>{node.title}</strong><p>{node.detail}</p></div>
        </div>
      </div>
    </section>
  );
}
