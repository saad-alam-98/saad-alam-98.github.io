import React from "react";
import { experience, profile } from "../data/profile";
export default function About() {
  return (
    <section id="about" className="section section-tinted">
      <div className="shell">
        <div className="about-grid">
          <div>
            <h2>
              An engineer who
              <br />
              cares about the feel.
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I’m a senior software engineer based in Karachi. I’ve been building
              professionally since 2017, working on commercial games, live
              updates, and the systems that connect clients to online services. I have worked remotely across US and EU hours.
            </p>
            <p>
              I enjoy profiling a slow frame, making a system easier to extend,
              and helping teammates deliver good work. My backend experience
              includes ASP.NET Core, relational data modelling, authentication,
              and API integrations.
            </p>
            <div className="about-facts">
              <div>
                <span>EDUCATION</span>
                <strong>Bachelor’s in Computer Software Engineering</strong>
                <p>Karachi University · 2012–2015</p>
              </div>
              <div>
                <span>LANGUAGES</span>
                <strong>English & Urdu</strong>
                <p>Professional working / native proficiency</p>
              </div>
            </div>
            <a
              className="text-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </div>
        <div id="experience" className="experience">
          <div className="section-heading">
            <div>
              <h2>Experience</h2>
            </div>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-date">
                  <span className="timeline-dot" />
                  {job.dates}

                </div>
                <div>
                  <h3>{job.company}</h3>
                  <p className="job-role">{job.role}</p>
                  <div className="job-location">
                    <span>{job.location}</span>
                    <span className="work-mode">{job.workMode}</span>
                  </div>
                  <p>{job.detail}</p>
                  {job.company === "Tollan Universe" && <a className="text-link" href="#project-21">Explore Tollan Universe contributions</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
