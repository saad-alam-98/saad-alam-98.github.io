export const profile = {
  name: "Muhammad Saad Alam",
  title: "Senior Software Engineer",
  location: "Karachi, Pakistan",
  email: "saadalam1192@gmail.com",
  phone: "+92 332 2180984",
  cv: "https://drive.google.com/file/d/1haTZvaoqMWg_QTpKAW2mvVnyERZ5fhKS/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/saad-alam-sa/",
  github: "https://github.com/saad-alam-98",
  caseStudy: "https://github.com/saad-alam-98/dotnet-backend-case-study",
  tollan: "https://hub.tollan.io/",
};
export const asset = (path) => `${process.env.PUBLIC_URL || ""}${path}`;
export const experience = [
  {
    company: "Tollan Universe",
    location: "San Francisco, California, United States",
    workMode: "Remote",
    role: "Senior Software Engineer",
    dates: "January 2025 — November 2026",
    detail:
      "Built combat, progression and live-event systems for Tollan Survivors. For Tollan Hub, worked with the CTO and delivered features spanning PostgreSQL, REST APIs and React.",
  },
  {
    company: "Big Wolf Games",
    location: "San Francisco, California, United States",
    workMode: "Remote",
    role: "Senior Software Developer",
    dates: "Mar 2019 — Sep 2024",
    detail:
      "Led development of Narcos: Idle Empire of Crime, managing developer delivery and reviews; built Battle Mode, puzzle minigames, and a remotely configured weekly event system. Delivered gameplay, UI, progression, and live events for El Patrón and Narcos. Integrated ElevenLabs AI voice, created an underwater VR experience, and resolved duplicate assets across bundles, reducing memory use by 50%.",
  },
  {
    company: "Dreamnode Studios",
    location: "Karachi, Pakistan",
    workMode: "On-site",
    role: "Software Engineer",
    dates: "Jul 2018 — Mar 2019",
    detail:
      "Developed Unity AR/VR experiences with ARKit, ARCore, and Vuforia, alongside 2D gameplay features. Managed delivery through testing, deployment, and support.",
  },
  {
    company: "The Game Storm Studios",
    location: "Karachi, Pakistan",
    workMode: "On-site",
    role: "Software Engineer",
    dates: "Jan 2017 — Jul 2018",
    detail:
      "Developed 3D Unity games, optimized frame rates and loading times, and integrated advertising SDKs for game monetization.",
  },
];
