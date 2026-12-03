import React, { useState } from 'react';
import Catalogue from './Catalogue.jsx';
import { ModeAffichageContext } from './ModeAffichageContext.js';

export default function App() {
  const [catalogueVisible, setCatalogueVisible] = useState(true);
  const [mode, setMode] = useState('détaillé');

  return (
    <main>
      <h1>Catalogue de matériel</h1>
      <button type="button" onClick={() => setCatalogueVisible(visible => !visible)}>
        {catalogueVisible ? 'Masquer le catalogue' : 'Afficher le catalogue'}
      </button>
      <ModeAffichageContext.Provider value={[mode, setMode]}>
        {catalogueVisible && <Catalogue />}
      </ModeAffichageContext.Provider>
    </main>
  );
}
