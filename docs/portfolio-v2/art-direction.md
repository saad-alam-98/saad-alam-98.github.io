# Portfolio V2 concept round

The three desktop hero comps were generated with the built-in Image Gen tool. Their empty frames reserve space for Saad's existing portrait. Display copy and professional details will come from accessible HTML. Any additional prose in a comp is visual placeholder copy.

| Concept | Composition and materials | Trade-off |
| --- | --- | --- |
| [Engineer's Workshop](concepts/engineers-workshop.png) | A left-aligned editorial introduction, brushed-brass sign with two steel cables, and a warm task-lit bench in the lower frame. | The bench and props need careful cropping so the first screen stays readable on phones. |
| [Industrial Forge](concepts/industrial-forge.png) | A low-left condensed nameplate and an upper-right blackened steel sign, with short chains and a diagonal amber light shaft. | The strongest atmosphere and the closest to the reference recording. The set can compete with the professional introduction. |
| [Digital Laboratory](concepts/digital-laboratory.png) | An inverted layout with the headline on the right and a ceramic-enamel calibration plate suspended over an optical bench on the left. | The most natural setting for a technical diagram. The cool palette may need more warmth around the games. |

## Approved system

Saad approved Engineer's Workshop with the existing portrait and an amber primary action. The implementation uses HTML for the Engineering Expertise heading and its three disciplines. Use `#101211` for the canvas, `#1D2423` for supporting surfaces, `#F2E8D5` for copy, `#E5AC58` for the primary action and lighter muted teal `#91B6A7` for secondary text. The sign and work areas share fine rules, shallow corners and warm materials. Archivo and IBM Plex Sans are self-hosted.

On smaller screens, place the name, role and three actions before the billboard. Compress the background crop and use dense supporting textures only where they help show depth. The portrait and factual details stay readable at rest and during the 1–2° idle swing. Hover and a touch/keyboard-operable control can produce one brief swing and a damped return. Under reduced motion, present the sign at rest. At full motion, limit ambient dust to the hero's beam of light.

Carry the materials into subsequent concept boards through dark framing, cream typography and amber interaction states. Feature the real game media at distinct scales, use ruled rows for the remaining catalogue, and give Saudi Plus a direct route from Work and a calm diagram area with selectable nodes. Develop section boards after the visual direction is selected and before implementing the complete redesign.

## Prompt briefs

All three prompts asked for one 16:9 website viewport with working-looking navigation, Muhammad Saad Alam's name, Senior Software Engineer, the supplied 8+ years scope, three immediately visible actions, and a physically suspended sign with a reserved portrait frame.

- Workshop. Prototype bench, muted olive black, pale cream and brushed brass. Large humanist heading on the left, low warm task lighting and a high-right job board suspended from two steel cables.
- Forge. Clean blackened steel studio, a horizontal light aperture, oversized condensed type low left, and a maker's plate with two short chains. Keep the atmosphere industrial and grounded.
- Laboratory. Right-hand editorial typography in warm cream, deep green-black background, teal reflected light, a suspended ceramic-enamel calibration plate above an optical bench, and thin precision rules.

## Section studies and source assets

Image Gen produced separate horizontal studies for [featured work](concepts/work.webp), [Saudi Plus](concepts/backend.webp), [experience and recommendations](concepts/career.webp), and [contact](concepts/contact.webp). These explore layout and material continuity. The live sections use the existing project media, professional copy, and interactive HTML.

| Shipping asset | Image Gen prompt brief |
| --- | --- |
| `public/workshop/room.webp` and `room-small.webp` | Wide dark olive workshop with a quiet left wall, a wooden workbench, technical notebooks, rolled drawings and warm light on the right. Keep the desk lamp, plant, portrait and lettering out of the scene for independent layering. |
| `public/workshop/brass.webp` | Flat honey-bronze brushed brass with fine horizontal grain and even illumination, without edges, holes, or words. |
| `public/workshop/lamp.webp` | Isolated adjustable brass task lamp in a three-quarter view with a full base and transparent background. |
| `public/workshop/plant.webp` | Isolated dark olive pothos tendrils with irregular leaves and a transparent background. |

CSS provides the suspension cables, mounts, lamp illumination, moving dust and the desk monitor frame. The monitor shows a frame from the supplied Tollan recording. The featured preview is a 13-second cut of that same recording beginning at 00:38.
