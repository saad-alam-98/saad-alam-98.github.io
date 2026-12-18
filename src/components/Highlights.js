import React from "react";

export default function Highlights() {
  return (
    <section id="highlights" className="section shell workshop-achievements" aria-labelledby="highlights-title">
      <h2 id="highlights-title">Engineering highlights</h2>
      <dl>
        <div><dt>5+ shipped games</dt><dd>Commercial releases across mobile and browser.</dd></div>
        <div><dt>Multiplayer for a private client</dt><dd>Implemented networked play for a pool game using Photon.</dd></div>
      </dl>
    </section>
  );
}
