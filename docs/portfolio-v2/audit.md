# Portfolio V2 audit

## Baseline

- React 18 and Create React App render a single page. Framer Motion, CSS, IntersectionObserver, and targeted animation frames handle motion. GitHub Actions builds and deploys only on pushes to main.
- Professional data lives in `src/data/profile.js` and `src/data/projects.json`. The hero, recommendations, highlights and skills also contain factual copy. Preserve existing media, contributions, recommendations, achievements and links across those sources.
- Preserve anchors, skip link, mobile navigation, résumé and contact routes, filters, gallery expansion, video dialog, reel controls and email copying.
- The 1440 × 900 local capture shows a two-column introduction above the reel. At 390 × 844 the introduction stacks, navigation collapses, and the résumé remains above the billboard. Both were captured through Playwright on the local React server. Its console reported zero errors.
- The existing profile panel reacts to mouse position. The reel has desktop autoplay and a mobile play button, and desktop playback is viewport-aware. The current CSS includes reduced-motion rules. Portfolio V2 should keep first-render copy readable regardless of animation initialization and explicitly coordinate playback with page visibility.
- The rounded profile panel and repeated project tiles give the current site a consistent structure. The redesign can use the billboard for a single physical interaction and give featured projects more room, while retaining the gallery's compact filtering.

## Reference recording

`references/test.mp4` is a silent 17.6-second desktop recording of AnkleBreaker Studio. Sampled frames show layered amber embers behind the careers heading at 0–8 seconds, persistent navigation during scrolling, and a small amber pointer ring. Around 10 seconds an orange branded interstitial bridges to Worlds. Around 12–13 seconds, large illustrated scenery, cream typography and an amber action establish a different pace.

Carry the lighting depth, restrained ambient particles, and the shift from quiet professional copy to large authentic work imagery into the portfolio. Keep navigation and actions usable on arrival and let sections transition in place.

## Saudi Plus evidence

The public [Saudi Plus backend case study](https://github.com/saad-alam-98/dotnet-backend-case-study) describes a discontinued client project with an archived ASP.NET Core 8 layered monolith. Its documented flows cover mobile, business and dashboard API audiences, Identity and JWT authentication, permission claims, EF Core and SQL Server persistence, S3/CloudFront assets, SNS/SQS notifications, and hosted background workers. The architecture can show these flows using the published source descriptions.

The walkthroughs distinguish SQL transactions from external S3 operations and document queue reliability tradeoffs. The public repository contains the backend, with no maintained live demo. Present the diagram as a source-based walkthrough and confirm individual ownership before extending existing contribution claims.

## Factual check

The current profile lists Tollan Universe as January 2025–Present. Confirm that status before updating the career timeline. Preserve the supplied 8+ years claim and existing achievement figures unless the owner supplies replacements.
