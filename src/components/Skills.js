import React from "react";

const capabilities = [
  ["Game & multiplayer development", "Gameplay systems, networked play and real-time performance.", ["Unity 6 / 2022", "C#", "Photon Multiplayer", "Flutter / Flame", "AR/VR (ARKit, ARCore, Vuforia)", "ScriptableObjects", "TextMeshPro", "Editor scripting", "Physics", "UniTask", "DOTween", "Unity Profiler", "CPU & memory profiling", "Object pooling"]],
  ["Backend engineering", "API design, permissions and third-party integrations.", ["ASP.NET Core", "Node.js", "REST APIs", "Identity / JWT", "Go", "ElevenLabs API (AI-generated voice)"]],
  ["Full-stack development", "Features that span application logic and the user interface.", ["Next.js", "React", "TypeScript"]],
  ["Data & persistence", "Relational schemas, queries and application data access.", ["PostgreSQL", "SQL Server", "Prisma", "EF Core"]],
  ["Cloud & delivery", "Builds, live content, and hosted services.", ["AWS", "Docker", "Firebase", "PlayFab", "Unity Cloud Build", "Addressables", "Asset loading", "Build workflows"]],
  ["Engineering practices & AI-assisted development", "Reviews, testing and collaboration across disciplines.", ["Code reviews", "Playwright", "SOLID principles", "Developer mentoring", "Git", "Jira", "Designer & artist collaboration", "Codex", "Claude Code", "Unity MCP"]],
];

export default function Skills() {
  return (
    <section id="skills" className="section shell" aria-labelledby="skills-title">
      <div className="section-heading"><h2 id="skills-title">Technical skills</h2></div>
      <div className="capability-list">
        {capabilities.map(([title, description, tools], index) => (
          <details key={title} open={index === 0 || undefined}>
            <summary><strong>{title}</strong><span>{description}</span></summary>
            <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </details>
        ))}
      </div>
    </section>
  );
}
