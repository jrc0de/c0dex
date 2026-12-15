# Structure

Lorsqu'on crée un projet Vue.js, on retrouve l'organisation suivante :

```text
mon-projet/
│
├── public/             # Ressources statiques
│
├── src/                # Code source de l'application
│   ├── assets/         # Ressources graphiques et styles
│   ├── components/     # Composants réutilisables
│   ├── router/         # Configuration de la navigation
│   ├── views/          # Pages de l'application
│   ├── App.vue         # Composant racine
│   └── main.js         # Point d'entrée JavaScript
│
├── index.html          # Point d'entrée HTML
├── package.json        # Métadonnées et dépendances du projet
├── vite.config.js      # Configuration de Vite
└── node_modules/       # Dépendances installées
```

## Fichiers à la racine

### `index.html`

C'est le fichier HTML principal de l'application. Il constitue le point de départ de l'affichage dans le navigateur et contient notamment un élément HTML qui servira de conteneur à l'application Vue.js.

### `package.json` et `vite.config.js`

`package.json` décrit le projet (nom, scripts, dépendances) et `vite.config.js` configure Vite, l'outil qui compile et sert l'application pendant le développement.

## Dossier `public`

Ce dossier contient les fichiers statiques qui doivent être accessibles directement, sans être traités par le système de compilation de Vite.

## Dossier `src`

C'est le dossier qui contient le code source de l'application.

### `assets`

Ce dossier contient les ressources utilisées par l'application : images, icônes, fichiers CSS ou autres éléments graphiques.

### `components`

Ce dossier contient les composants réutilisables de l'application, comme un bouton, un menu de navigation, un formulaire ou une barre latérale.

### `views`

Ce dossier contient les différentes pages de l'application, comme une page d'accueil, une page de connexion ou une page de profil.

### `router`

Ce dossier contient la configuration du routeur Vue Router. Vue Router est l'outil officiel de navigation pour Vue.js. Il permet d'associer une URL à une page de l'application et de naviguer entre plusieurs pages sans recharger entièrement le site.

La configuration se trouve généralement dans un fichier nommé `index.js`. Celui-ci définit les différentes routes de l'application, c'est-à-dire les correspondances entre les URL et les pages à afficher.

Le routeur est ensuite initialisé dans `main.js` et utilisé dans `App.vue` pour afficher la page correspondant à l'URL demandée.

### `App.vue`

C'est le composant principal de l'application. Il sert de structure générale et accueille les autres composants ou les différentes pages de l'application.

### `main.js`

C'est le point d'entrée JavaScript de l'application. Il permet d'initialiser Vue.js et de démarrer l'application. C'est également ici que l'on configure et active certains outils, comme le routeur.
