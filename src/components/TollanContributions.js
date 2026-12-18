import React from "react";

const areas = [
  {
    title: "Tollan Hub",
    scope: "Backend and full-stack engineering",
    stack: "Node.js · TypeScript · Next.js · React · PostgreSQL · Prisma · Playwright · Claude Code",
    work: [
      "Built REST APIs in Node.js and TypeScript using Next.js API routes. Designed PostgreSQL schemas for player accounts, inventories, admin tools, raffles and leaderboards.",
      "Worked directly with the CTO to clarify requirements and delivered features across the database, API and React UI.",
      "Used Claude Code to help deliver raffle and admin features in two days against a five-day estimate.",
      "Caught a duplicate database query in code review and ensured the implementation reused the first result. Used Playwright to reproduce bugs and verify fixes before release.",
    ],
  },
  {
    title: "Tollan Survivors",
    scope: "Gameplay and systems engineering",
    stack: "Unity · C# · Addressables · Unity MCP · Claude Code",
    work: [
      "Built reusable combat and progression systems, including player movement, attacks, skins and abilities, enemy spawning, enemy and boss AI, and gameplay state machines.",
      "Implemented transitions between gameplay and cutscenes, and took Boss Mode from horde and mini-boss waves through the arena encounter. Integrated Unity server APIs and connected game features to the Hub.",
      "Supported weekly live events and content updates, debugged gameplay and UI issues, and collaborated with designers and artists on new features.",
      "Wrote a build script that removed unused assets and reduced build size by 20%. Used Addressables and a balance-aware pre-build check to optimize startup content and memory.",
      "Used Claude Code with Unity MCP to help implement and test client features.",
    ],
  },
];

export default function TollanContributions() {
  return (
    <div className="tollan-contributions">
      {areas.map(({ title, scope, stack, work }) => (
        <details key={title}>
          <summary><strong>{title}</strong><span>{scope}</span></summary>
          <ul>{work.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="feature-tech">{stack}</p>
        </details>
      ))}
    </div>
  );
}
