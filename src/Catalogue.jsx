import React, { useContext, useEffect, useState } from 'react';
import CarteMateriel from './CarteMateriel.jsx';
import { ModeAffichageContext } from './ModeAffichageContext.js';

const source = '/materiels.json';

export default function Catalogue() {
  const [mode, setMode] = useContext(ModeAffichageContext);
  const [materiels, setMateriels] = useState([]);
  const [statut, setStatut] = useState('chargement');
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    const controleur = new AbortController();
    const { signal } = controleur;

    async function chargerMateriels() {
      try {
        const reponse = await fetch(source, { signal });
        if (!reponse.ok) {
          throw new Error(`HTTP ${reponse.status}`);
        }

        const donnees = await reponse.json();
        if (signal.aborted) return;

        setMateriels(donnees);
        setStatut('succès');
      } catch {
        if (!signal.aborted) {
          setStatut('erreur');
        }
      }
    }

    // Laisser le message visible avant de charger le JSON local.
    const minuterie = setTimeout(chargerMateriels, 1000);
    return () => {
      clearTimeout(minuterie);
      controleur.abort();
    };
  }, []);

  const nomRecherche = recherche.trim().toLowerCase();
  const resultats = materiels.filter(materiel =>
    materiel.nom.toLowerCase().includes(nomRecherche)
  );

  return (
    <section aria-label="Catalogue">
      <button
        type="button"
        aria-pressed={mode === 'compact'}
        onClick={() => setMode(actuel => actuel === 'détaillé' ? 'compact' : 'détaillé')}
      >
        Mode X
      </button>
      <label htmlFor="recherche-materiel">Rechercher par nom</label>
      <input
        id="recherche-materiel"
        type="search"
        value={recherche}
        onChange={evenement => setRecherche(evenement.target.value)}
      />

      {statut === 'chargement' && <p role="status">Chargement…</p>}
      {statut === 'erreur' && <p role="alert">Impossible de charger le matériel</p>}
      {statut === 'succès' && (
        resultats.length === 0 ? (
          <p role="status">Aucun matériel trouvé</p>
        ) : (
          <ul className="cartes">
            {resultats.map(materiel => (
              <li key={materiel.id}>
                <CarteMateriel materiel={materiel} />
              </li>
            ))}
          </ul>
        )
      )}
    </section>
  );
}
