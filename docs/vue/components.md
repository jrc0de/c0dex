# Les composants

## Introduction

Un composant est un morceau d'interface réutilisable, avec son propre template, sa propre logique et ses propres données. Plutôt que d'écrire une grande page d'un seul bloc, on la découpe en petits composants (un bouton, une carte, un formulaire) qu'on assemble ensuite. Une application Vue est donc un arbre de composants, dont la racine est `App.vue`.

## Créer un composant

Lorsqu'on utilise Vue avec des outils de build, on définit généralement chaque composant dans le dossier `src/components/` en utilisant l'extension `.vue`. Son nom s'écrit en _PascalCase_ et comporte au moins deux mots, pour éviter tout conflit avec les éléments HTML existants.

```vue
<!-- src/components/ButtonCounter.vue -->
<template>
   <button @click="count++">Cliqué {{ count }} fois</button>
</template>

<script setup>
import { ref } from "vue"
const count = ref(0)
</script>
```

## Utiliser un composant

Avec `<script setup>`, il suffit d'importer le composant pour pouvoir l'utiliser dans le template. Le nom de la variable importée devient le nom de la balise. Chaque balise crée une instance indépendante du composant : ses données ne sont pas partagées avec les autres instances.

```vue
<!-- src/App.vue -->
<template>
   <h1>Voici plusieurs compteurs</h1>
   <ButtonCounter />
   <ButtonCounter />
   <ButtonCounter />
</template>

<script setup>
import ButtonCounter from "./components/ButtonCounter.vue"
</script>
```

::: tip Astuce
Cliquer sur un bouton n'incrémente que son propre compteur : chaque instance possède son propre `count`.
:::

## Les props

Par défaut, un composant est isolé : il ne voit pas les données de son parent. Les `props` sont des attributs personnalisés que le parent passe à l'enfant. L'enfant doit les déclarer avec `defineProps`. Dans sa forme la plus simple, on lui donne un tableau contenant le nom des props.

Dans le parent, on passe les props comme des attributs HTML, en _kebab-case_ (`first-name`), car le HTML ne distingue pas les majuscules des minuscules. Dans l'enfant, on les déclare en _camelCase_ (`firstName`) : Vue fait la conversion automatiquement.

```vue
<!-- src/App.vue -->
<template>
   <UserCard first-name="Ada" last-name="Lovelace" />
   <UserCard first-name="Alan" last-name="Turing" />
</template>

<script setup>
import UserCard from "./components/UserCard.vue"
</script>
```

```vue
<!-- src/components/UserCard.vue -->
<template>
   <p>{{ firstName }} {{ lastName }}</p>
</template>

<script setup>
defineProps(["firstName", "lastName"])
</script>
```

::: warning Attention
Les props sont en lecture seule : un composant ne doit jamais modifier une prop reçue. Les données circulent du parent vers l'enfant.
:::

::: tip Astuce
La syntaxe `v-bind` est utilisée pour passer des valeurs de props dynamiques.
:::

## Valider les props

Au lieu d'un tableau, on peut déclarer les props sous forme d'objet pour les valider. Chaque prop reçoit alors un type (`String`, `Number`, `Boolean`, `Array`, `Object`...) ou un objet de configuration : `type` pour le type attendu, `required` pour la rendre obligatoire, `default` pour donner une valeur par défaut si le parent ne la fournit pas. En cas de non-respect, Vue affiche un avertissement dans la console de développement.

```vue
<!-- src/components/UserCard.vue -->
<template>
   <p>{{ firstName }} {{ lastName }}</p>
</template>

<script setup>
defineProps({
   firstName: String,
   lastName: { type: String, required: true, default: "Inconnu" },
})
</script>
```
