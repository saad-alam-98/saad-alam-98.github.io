# Portfolio V2 revision verification

The production preview is served at [127.0.0.1:3021](http://127.0.0.1:3021) during review. From the repository root, `npm start` launches the development server and `npm run build` creates the production bundle.

## Browser coverage

- Chrome checked the page at 1920 × 1080, 1440 × 900, 768 × 1024, 390 × 844, and 360 × 800. The two detailed runs used desktop pointer and keyboard input and mobile touch emulation.
- The merged reel is directly below Featured Work and precedes all four individual projects. The test exercised playback and pause on the desktop and mobile source files, then verified the separate Tollan preview, seeking and pausing, the full Tollan video dialog, and the third-party video dialog destinations for Narcos and El Patrón.
- Keyboard and touch checks covered both Tollan disclosure panels, the billboard, lamp, mobile navigation, Saudi Plus architecture selection, gallery filtering and expansion, the skills disclosures, and copying the email address. The billboard settled back to its idle range after an impulse. Reduced motion held it at rest.
- The Spades image retains the 192 × 192 original artwork. A small inset alpha mask removes white corner and edge pixels. A browser canvas check verified transparency at the corner and full opacity in the center.
- Automated axe scans covered WCAG 2 A/AA and WCAG 2.1 AA tags. Full-page captures and individual section captures are in `output/playwright/portfolio-v2-revision`.
- The link probe found the same two archived Google Play listings returning 404. The UI preserves and labels those links, and the corresponding YouTube destinations responded. LinkedIn blocked the automated probe. The Impeccable detector flagged the intentional hero lamp-light layer.

## Production results

The production build passed. Chrome reported zero console or page errors, zero failed same-origin asset responses, and no horizontal overflow at the five tested sizes. Axe reported zero violations at 1440 × 900 and 390 × 844. Local LCP ranged from 260 to 492 ms and CLS stayed below 0.007. Compared with the previous build, gzip JavaScript was essentially flat at 102.83 KB and CSS increased from 20.40 to 21.21 KB. The local timings do not represent field performance or a physical phone.
