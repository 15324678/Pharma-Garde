# PharmaGarde — Application web (React)

## Lancer le projet
    npm install
    cp .env.example .env     # puis vérifier VITE_API_URL
    npm run dev              # http://localhost:5173

## Mini-cours : les 5 notions de React à maîtriser
1. **Composant** : une fonction qui renvoie du JSX (du HTML dans du JavaScript). Ex. `function Stock() { return <h2>Stock</h2> }`.
2. **Props** : les paramètres d'un composant. `<CarteMedicament nom="Paracétamol" />` -> `function CarteMedicament({ nom })`.
3. **useState** : la mémoire d'un composant. `const [stocks, setStocks] = useState([])` ; appeler `setStocks` met l'écran à jour.
4. **useEffect** : exécuter du code au chargement de la page (ex. appeler l'API). Voir `pages/Stock.jsx`.
5. **React Router** : une URL = une page (`<Route path="/stock" element={<Stock />} />`). Voir `App.jsx`.

## Structure
- `src/api/client.js` : client Axios, ajoute le jeton automatiquement.
- `src/context/AuthContext.jsx` : utilisateur connecté, login, logout.
- `src/components/` : Layout (menu) et ProtectedRoute (accès par rôle).
- `src/pages/` : une page par écran.

## Répartition conseillée à 3
- **Membre 1** : authentification (Login, AuthContext, ProtectedRoute), Dashboard, Layout.
- **Membre 2** : Stock (liste, ajout, entrée/sortie, alertes).
- **Membre 3** : Réservations, Gardes, Statistiques.

## Règles Git
Une branche par fonctionnalité (`git checkout -b feature/stock`), commits fréquents, pull request relue par un camarade avant fusion dans `main`.

## Attention
Les routes appelées (`/login`, `/stocks`, `/reservations`...) doivent correspondre à l'API Laravel. Convenez des formats JSON avec l'équipe backend.

## Mode démonstration (à retirer avant le rendu final)
Tant que l'API Laravel n'est pas prête, `VITE_MOCK=true` (dans `.env`) affiche des données fictives.

À faire quand l'API fonctionne :
1. Mettre `VITE_MOCK=false` dans `.env` et tester chaque page avec la vraie API.
2. Supprimer les constantes `DEMO` et les lignes `if (MOCK)` dans : `Stock.jsx`, `FicheMedicament.jsx`, `MouvementStock.jsx`, `Reservations.jsx`, `ReservationDetail.jsx`.
3. Supprimer le bloc `if (MOCK)` dans `src/context/AuthContext.jsx` (sinon n'importe quel mot de passe est accepté : faille de sécurité).
4. Retirer `VITE_MOCK` de `.env.example`.
