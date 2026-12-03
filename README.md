# MES — Catalogue de matériel en React

**Durée maximale · 40 minutes, bonus inclus**  
**Modalité · Travail individuel, en JavaScript**  
**Départ · Projet lancé et fichier de données disponible avant le chronomètre**

## Situation

Le responsable du matériel veut consulter son catalogue et retrouver un équipement par son nom. Quand il ouvre le catalogue, l’application récupère les données et affiche les équipements sous forme de cartes. Le bouton de l’application permet de fermer puis de rouvrir le catalogue.

Le projet fournit le bouton, la structure initiale et quatre équipements. Installation avant l’épreuve avec `npm install`, puis lancement avec `npm run dev`. Les données sont servies par Vite à l’adresse `/materiels.json`.

## Travail demandé

### Lecture — 3 minutes

Repérer le composant `Catalogue`, son parent `App` et la structure d’un équipement dans le fichier JSON.

### 1. Charger les données — 10 minutes

Au montage de `Catalogue`, charger `/materiels.json` avec `fetch` dans un `useEffect`. Conserver le résultat dans l’état. Afficher « Chargement… » pendant la requête et « Impossible de charger le matériel » si la requête échoue, y compris lorsque le serveur renvoie un statut HTTP d’erreur.

### 2. Afficher les cartes — 6 minutes

Créer un composant `CarteMateriel`. Le catalogue lui transmet chaque équipement par prop. La carte affiche son nom et sa catégorie. Générer la liste à partir des données chargées et utiliser l’identifiant fourni comme clé React.

### 3. Rechercher un équipement — 7 minutes

Ajouter un champ « Rechercher par nom » piloté par `useState`. Filtrer les cartes au fur et à mesure de la saisie, sans tenir compte de la casse. Afficher « Aucun matériel trouvé » si aucune carte ne correspond après un chargement réussi. Effacer la recherche rétablit la liste complète.

### 4. Observer le cycle de vie — 8 minutes

Compléter le nettoyage de l’effet pour annuler une requête encore en cours lorsque le catalogue disparaît. Une annulation ne doit pas afficher le message d’erreur. Le bouton fourni doit permettre de remonter le composant et de déclencher un nouveau chargement.

Vérifier ces comportements dans le navigateur et expliquer en une phrase ce qui se passe au montage, à la saisie dans le champ et au démontage.

- À l’ouverture, les quatre cartes s’affichent.
- La saisie de `CAM` affiche Caméra Sony et Caméra Canon. La saisie de `xyz` affiche le message de résultat vide. La saisie ne déclenche aucune nouvelle requête.
- Pour tester l’erreur, bloquer temporairement `/materiels.json` dans les outils du navigateur et rouvrir le catalogue, puis débloquer la requête.
- Pour observer le chargement et l’annulation, activer un réseau lent dans les outils du navigateur avec le cache désactivé. Afficher le catalogue puis le masquer avant la fin de la requête.

### Bonus facultatif — 6 minutes

Ajouter un contexte qui partage le mode d’affichage « détaillé » ou « compact » et son setter. Un bouton placé dans `Catalogue` bascule le mode via `useContext`. Chaque `CarteMateriel` lit le mode avec `useContext` et masque la catégorie en mode compact. Les cartes continuent de recevoir l’équipement par prop.

## Rendu et évaluation

Rendre le code et une phrase sur le cycle de vie. Les styles sont libres et sans points dédiés.

| Critère | Points |
| --- | ---: |
| Composants, props et liste avec clés | 4 |
| Recherche contrôlée, filtrage et résultat vide | 4 |
| Récupération HTTP, affichage du chargement et gestion des erreurs | 6 |
| Montage, nettoyage au démontage, vérification et explication | 6 |
| **Total** | **20** |
| Context API fonctionnelle | **+2** |

Au montage, l’effet programme le chargement du JSON après une seconde pour laisser le temps de voir « Chargement… », la saisie met à jour l’état de recherche et filtre les cartes sans nouvelle requête, et le démontage annule le délai ou la requête en cours.
