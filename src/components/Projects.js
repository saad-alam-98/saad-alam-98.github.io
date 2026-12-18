import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiPlay, FiX } from "react-icons/fi";
import projects from "../data/projects.json";
import { asset } from "../data/profile";
import FeaturedGame from "./FeaturedGame";
import { featuredProjectIds, SelectedWork, SaudiPlus } from "./SelectedWork";
const filters = [
  ["all", "All work"],
  ["gameplay", "Gameplay"],
  ["card", "Card games"],
  ["idle", "Idle games"],
  ["hypercasual", "Hyper-casual"],
];
const galleryProjects = projects.filter(({ id }) => !featuredProjectIds.includes(id));
const galleryFilters = filters.filter(([id]) => id === "all" || galleryProjects.some((project) => project.category === id));
export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [video, setVideo] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (!video) return;
    const modal = dialog.current;
    const previousOverflow = document.body.style.overflow;
    modal.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      modal.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [video]);
  const filtered = galleryProjects.filter(
    (p) => filter === "all" || p.category === filter,
  );
  const initialCount = 6;
  const visible = expanded ? filtered : filtered.slice(0, initialCount);
  const resultCount = filtered.length;
  return (
    <section id="projects" className="section shell game-showcase" data-filter={filter}>
      <SelectedWork watch={setVideo} />
      <SaudiPlus />
      <div className="section-heading">
        <div>
          <h2>Project gallery</h2>
        </div>
        <p>
          More games and gameplay prototypes.
        </p>
      </div>
      <div className="project-toolbar">
        <div className="filter-list" role="group" aria-label="Filter projects">
          {galleryFilters.map(([id, label]) => (
            <button
              key={id}
              aria-pressed={filter === id}
              onClick={() => {
                setFilter(id);
                setExpanded(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="project-count" role="status">
          {resultCount} projects
        </span>
      </div>
      <div className="projects-grid">
        {visible.map((project) => (
          <article className="project-card" key={project.id} id={`project-${project.id}`}>
            <h3>{project.title}</h3>
            <div className="project-art">
              <img
                src={asset(project.icon)}
                alt={`${project.title} artwork`}
                width="400"
                height="400"
                loading="lazy"
              />
              <span className="project-category">
                {filters.find(([id]) => id === project.category)[1]}
              </span>
              {project.videoLink && (
                <button
                  className="play-button"
                  onClick={() => setVideo(project)}
                  aria-label={`Watch ${project.title} gameplay`}
                >
                  <FiPlay />
                </button>
              )}
            </div>
            <div className="project-content">
              <p>{project.description}</p>
              <div className="tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-actions">
                {project.videoLink && (
                  <button
                    className="text-link"
                    onClick={() => setVideo(project)}
                  >
                    Watch gameplay <FiPlay />
                  </button>
                )}
                {project.playStoreLink && (
                  <a
                    className="text-link"
                    href={project.playStoreLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                  {project.storeLabel || "Google Play"} <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      {filtered.length > initialCount && (
        <div className="show-more">
          <button
            className="button secondary"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded
              ? "Show fewer projects"
              : `View all ${resultCount} projects`}
          </button>
        </div>
      )}
      <FeaturedGame />
      <dialog
        ref={dialog}
        className="video-dialog"
        aria-labelledby="video-title"
        onCancel={() => setVideo(null)}
        onClose={() => setVideo(null)}
        onClick={(e) => {
          if (e.target === dialog.current) setVideo(null);
        }}
      >
        {video && (
          <>
            <div className="dialog-heading">
              <h3 id="video-title">{video.title} — gameplay</h3>
              <button
                className="icon-button"
                autoFocus
                onClick={() => setVideo(null)}
                aria-label="Close video"
              >
                <FiX />
              </button>
            </div>
            {video.videoLink.startsWith("/") ? (
              <video src={asset(video.videoLink)} controls autoPlay playsInline aria-label={`${video.title} gameplay video`} />
            ) : (
              <iframe
                src={getDriveEmbedUrl(video.videoLink)}
                title={`${video.title} gameplay video`}
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            )}
            <p className="video-fallback">
              Video not loading?{" "}
              <a href={video.videoLink.startsWith("/") ? asset(video.videoLink) : video.videoLink} target="_blank" rel="noreferrer">
                Open video ↗
              </a>
            </p>
          </>
        )}
      </dialog>
    </section>
  );
}
function getDriveEmbedUrl(url) {
  const youtube = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (youtube) return `https://www.youtube.com/embed/${youtube[1]}?autoplay=1&rel=0`;
  const match = url.match(/\/file\/d\/([\w-]+)/);
  return match ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
}
