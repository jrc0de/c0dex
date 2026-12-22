import { defineConfig } from "vitepress"

export default defineConfig({
   head: [["link", { rel: "icon", href: "/ui/leaf.webp", type: "image/webp" }]],
   title: "c0dex",
   description: "Documentation pour le développement web",
   appearance: "force-dark",
   themeConfig: {
      logo: "/ui/leaf.webp",
      socialLinks: [{ icon: "github", link: "https://github.com/jrc0de" }],
      footer: {
         copyright: "© 2026 jrc0de",
      },
      nav: [
         {
            text: "Langages",
            items: [
               { text: "JavaScript", link: "/javascript/variables" },
               { text: "TypeScript", link: "/typescript/primitives" },
               { text: "HTML", link: "/html/fondamentaux" },
               { text: "CSS", link: "/css/introduction" },
               { text: "SQL", link: "/sql/basic" },
               { text: "Markdown", link: "/markdown/basic" },
               { text: "MEI", link: "/mei/introduction" },
            ],
         },
         {
            text: "Frameworks",
            items: [{ text: "Vue.js", link: "/vue" }],
         },
         {
            text: "Outils",
            items: [
               { text: "Bun", link: "/bun" },
               { text: "Git", link: "/git/starting" },
               { text: "Zsh", link: "/zsh" },
               { text: "VSCode", link: "/vscode" },
               { text: "Photopea", link: "/photopea" },
               { text: "Homebrew", link: "/homebrew" },
            ],
         },
      ],

      docFooter: {
         prev: "Page précédente",
         next: "Page suivante",
      },
      outline: {
         label: "Sur cette page",
      },
      notFound: {
         title: "PAGE INTROUVABLE",
         quote: "On dirait que vous avez emprunté un lien rompu ou une page qui n'existe plus.",
         linkLabel: "Retour à l'accueil",
         linkText: "Retour à l'accueil",
         code: "404",
      },

      sidebar: {
         "/javascript/": [
            {
               text: "JavaScript",
               items: [
                  {
                     text: "Fondamentaux",
                     items: [
                        { text: "Variables", link: "/javascript/variables" },
                        { text: "Opérateurs", link: "/javascript/operateurs" },
                        {
                           text: "Structures de contrôle",
                           link: "/javascript/structures",
                        },
                        {
                           text: "Commentaires",
                           link: "/javascript/commentaires",
                        },
                     ],
                  },
                  {
                     text: "Structures de données",
                     items: [
                        { text: "Tableaux", link: "/javascript/tables" },
                        {
                           text: "Méthodes de tableaux",
                           link: "/javascript/tables-methods",
                        },
                        { text: "Objets", link: "/javascript/objets" },
                        { text: "Set", link: "/javascript/set" },
                        { text: "Map", link: "/javascript/map" },
                     ],
                  },
                  {
                     text: "Fonctions",
                     items: [
                        {
                           text: "Fonctions",
                           link: "/javascript/fonctions",
                        },
                     ],
                  },
               ],
            },
         ],
         "/typescript/": [
            {
               text: "TypeScript",
               items: [
                  { text: "Types primitifs", link: "/typescript/primitives" },
                  { text: "Types particuliers", link: "/typescript/special" },
                  { text: "Tableaux", link: "/typescript/arrays" },
                  { text: "Objets", link: "/typescript/objects" },
                  { text: "Fonctions", link: "/typescript/functions" },
                  { text: "Classes", link: "/typescript/classes" },
                  {
                     text: "Assertions de type",
                     link: "/typescript/assertions",
                  },
                  { text: "Compilateur", link: "/typescript/compiler" },
               ],
            },
         ],
         "/html/": [
            {
               text: "HTML",
               items: [
                  { text: "Fondamentaux", link: "/html/fondamentaux" },
                  { text: "Eléments", link: "/html/elements" },
                  { text: "Commentaires", link: "/html/commentaires" },
               ],
            },
         ],
         "/vue/": [
            {
               text: "Vue",
               items: [
                  { text: "Structure de base", link: "/vue/index" },
                  { text: "La réactivité", link: "/vue/reactivity" },
                  { text: "Les directives", link: "/vue/directives" },
                  { text: "Liaisons de classes", link: "/vue/class-binding" },
                  { text: "Les composants", link: "/vue/components" },
                  { text: "Les composants avancés", link: "/vue/advanced-components" },
               ],
            },
         ],
         "/markdown/": [
            {
               text: "Markdown",
               items: [
                  { text: "Syntaxe de base", link: "/markdown/basic" },
                  { text: "Syntaxe avancée", link: "/markdown/advanced" },
               ],
            },
         ],
         "/css/": [
            {
               text: "CSS",
               items: [
                  { text: "Introduction", link: "/css/introduction" },
                  { text: "Styliser les textes", link: "/css/text" },
                  { text: "Divers", link: "/css/divers" },
               ],
            },
         ],
         "/sql/": [
            {
               text: "SQL",
               items: [
                  { text: "Basiques", link: "/sql/basic" },
                  { text: "Types de données", link: "/sql/types" },
               ],
            },
         ],
         "/git/": [
            {
               text: "Git",
               items: [
                  { text: "Démarrage", link: "/git/starting" },
                  { text: "Staging et commit", link: "/git/staging-commit" },
                  { text: "Synchronisation", link: "/git/sync" },
                  { text: "Supressions", link: "/git/delete" },
                  { text: "Branches", link: "/git/branch" },
               ],
            },
         ],
         "/mei/": [
            {
               text: "MEI",
               items: [
                  { text: "Introduction", link: "/mei/introduction" },
                  { text: "Portées et clés", link: "/mei/staves" },
                  { text: "Mesures", link: "/mei/measures" },
                  { text: "Notes et durées", link: "/mei/notes" },
                  { text: "Paroles", link: "/mei/lyrics" },
                  { text: "Mise en page", link: "/mei/layout" },
               ],
            },
         ],
      },
   },
})
