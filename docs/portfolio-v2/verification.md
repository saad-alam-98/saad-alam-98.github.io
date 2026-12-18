# Portfolio V2 verification

## Review locally

From the repository root on `portfolio-v2`, run `npm ci` if dependencies are missing, then run `npm start` and open the address printed by React. The usual address is [localhost:3000](http://localhost:3000). The optimized production build uses `npm run build`. During review, the optimized bundle was served at [127.0.0.1:3021](http://127.0.0.1:3021).

In `output/playwright`, the desktop and mobile files named `portfolio-v2-before-*.png` show the previous design. In `output/playwright/portfolio-v2`, `hero-*.png` shows each requested viewport, and `overview-1440.jpg` and `overview-390.jpg` show the main sections at desktop and mobile dimensions. Individual section captures are in the same folder. The browser numbers and link results are in `qa.json` and `external-links.json`.

## What was exercised

- Playwright ran the optimized build in Chrome at 1920 × 1080, 1440 × 900, 768 × 1024, 390 × 844, and 360 × 800. It checked document widths, same-origin responses and page errors at every size.
- The detailed desktop and emulated-touch mobile runs tested sign movement, the return to its idle range, motion pausing after moving offscreen, reduced motion, the lamp's visible state, the direct Saudi Plus route and selectable diagram, technical details, the Tollan preview and full video dialog, project filtering and expansion, résumé destination, and email copying. The mobile run opened and used the navigation menu. Escape closed the video dialog.
- The axe scans used WCAG 2 A/AA and WCAG 2.1 AA rules. Automated results complement keyboard checks and visual review. Touch was synthesized in Chrome and animation timing was measured locally on the review machine.
- Impeccable detected tight heading insets and long text lines. The review shortened reading measures and increased the relevant insets. The spotlight behind the desk lamp is a purposeful interactive layer. The final review checked the implementation against the approved composition, including the quiet left-side introduction, real portrait and brass plate, wooden desk, and warm light.
- The résumé, Saudi Plus repository, Tollan hub, Spades store listing, and the Narcos and El Patrón YouTube destinations returned HTTP 200. The original Narcos and El Patrón Google Play listings returned 404 and are labeled accordingly in the UI. LinkedIn returned its automated-access response, so live rendering of that profile could not be verified through the link probe.

## Production results

The CI production build passed. The browser run reported zero console or page errors, no failing same-origin asset responses, and no horizontal overflow. Axe reported zero violations in the tested desktop and mobile views.

| Viewport | Local LCP | CLS |
| --- | ---: | ---: |
| 1920 × 1080 | 908 ms | 0.0081 |
| 1440 × 900 | 488 ms | 0.0027 |
| 768 × 1024 | 580 ms | 0.0009 |
| 390 × 844 | 468 ms | 0 |
| 360 × 800 | 488 ms | 0.0009 |

The short unthrottled billboard samples were approximately 60 frames per second. The pointer interaction reached 2.30° and settled to 0.71°. The mobile touch interaction reached −2.84° and settled to 0.48°. A separate 4× CPU-throttled run at 390 × 844 averaged 61 frames per second once the scene had settled, with a longest sampled steady-state interval of 33 ms. Sampling immediately after load under the same throttling averaged 14 frames per second across the short interval, including a 900 ms startup gap. The build reported 102.87 KB of JavaScript and 20.40 KB of CSS after gzip. These local headless timings do not represent field performance on physical phones.

## Design and asset decisions

React and Create React App remain in place. GSAP handles billboard response and short scroll reveals. CSS handles ambient transforms and the lamp illumination. The optimized workshop image set is approximately 222 KB across all five WebP files. The lead project uses a 13-second authentic preview loaded on demand, with the existing full recording available from the same showcase. The remaining gameplay and career evidence is drawn from the existing site.
