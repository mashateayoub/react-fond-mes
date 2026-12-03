import React, { useContext } from 'react';
import { ModeAffichageContext } from './ModeAffichageContext.js';

export default function CarteMateriel({ materiel }) {
  const [mode] = useContext(ModeAffichageContext);

  return (
    <article>
      <h2>{materiel.nom}</h2>
      {mode === 'détaillé' && <p>{materiel.categorie}</p>}
    </article>
  );
}
