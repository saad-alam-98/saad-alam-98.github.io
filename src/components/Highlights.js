import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import AchievementCounter from "./AchievementCounter";

const highlights = [
  {
    figure: "1M+",
    label: "Downloads · El Patrón",
    title: "Built core progression for El Patrón",
    description: "Implemented the main gameplay loop, daily rewards, boosts, and remotely configured events for El Patrón: Idle Cartel.",
    href: "#project-3",
    link: "See El Patrón",
  },
  {
    figure: "Development lead",
    label: "Narcos: Idle Empire of Crime",
    title: "Led development of Narcos: Idle Empire of Crime",
    description: "Managed developer delivery and PR reviews while building Battle Mode, puzzle minigames, and weekly events with remotely updated schedules, milestones, and leaderboard rewards.",
    href: "#project-4",
    link: "See Narcos",
  },
  {
    figure: "Full combat loop",
    label: "Tollan Survivors",
    title: "Built combat from player abilities through the boss arena",
    description: "Implemented character skins and abilities, player attacks, enemy spawning, and distinct enemy and boss AI. Boss Mode moves players from hordes and mini-bosses into an arena encounter.",
    href: "#project-21",
    link: "See Tollan Survivors",
  },
  {
    figure: "Shipped multiplayer",
    label: "Spades · Flutter / Flame",
    title: "Built real-time play into the client",
    description: "I implemented and shipped socket multiplayer integration to players, including synchronized moves, reconnects, and match recovery in the Flutter/Flame client.",
    href: "#project-1",
    link: "See Spades",
  },
  {
    figure: "Photon",
    label: "Private client · Pool game",
    title: "Implemented multiplayer features",
    description: "Used Photon to add multiplayer features to a pool game.",
  },
  {
    figure: "Android + iOS",
    label: "Mobile game releases",
    title: "Took live Unity games through release",
    description: "I handled store releases for Narcos and El Patrón, used Unity Cloud Build for both games, and implemented Addressables loading for event-specific content.",
    href: "#project-4",
    link: "See the Narcos games",
  },
];

export default function Highlights() {
  return (
    <section id="highlights" className="section shell editorial-highlights" aria-labelledby="highlights-title">
      <h2 id="highlights-title">Highlights</h2>
      <div className="editorial-ledger">
        {highlights.map((item) => (
          <article key={item.figure}>
            <div className="editorial-ledger-figure">
              <strong>{item.figure === "1M+" ? <AchievementCounter value={1000000} label="1 million or more downloads" /> : item.figure}</strong>
              <span>{item.label}</span>
            </div>
            <div className="editorial-ledger-entry">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.href && <a href={item.href}>{item.link} <FiArrowUpRight aria-hidden="true" /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
