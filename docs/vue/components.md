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

::: tip Attention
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

## Les emits

Les `emits`, à l'inverse des `props`, permettent à un composant enfant de communiquer avec son parent. L'enfant déclare les événements qu'il peut émettre avec `defineEmits`. Dans le parent, on écoute cet événement avec `v-on`, comme pour un événement HTML classique. On peut alors exécuter une fonction en réaction à cet événement.

```vue
<!-- src/App.vue -->
<template>
   <ButtonCounter @increment-value="count++" />
   <p>Compteur : {{ count }}</p>
</template>

<script setup>
import { ref } from "vue"
import ButtonCounter from "./components/ButtonCounter.vue"
const count = ref(0)
</script>
```

```vue
<!-- src/components/ButtonCounter.vue -->
<template>
   <button @click="emit('incrementValue')">Ajouter</button>
</template>

<script setup>
const emit = defineEmits(["incrementValue"])
</script>
```

::: tip Astuce
Comme pour les `props`, les noms d'évènements sont généralement déclarés en _kebab-case_ dans les templates et en _camelCase_ dans les scripts.
:::

## Emits et données

Un `emit` peut également transmettre des données au parent en passant des arguments. Ces données sont ensuite récupérées comme arguments de la fonction appelée en réaction à l'événement. On peut transmettre plusieurs données en passant plusieurs arguments à `emit`.

```vue
<!-- src/App.vue -->
<template>
   <ButtonCounter @increment-value="(value) => (count += value)" />
   <p>Compteur : {{ count }}</p>
</template>

<script setup>
import { ref } from "vue"
import ButtonCounter from "./components/ButtonCounter.vue"
const count = ref(0)
</script>
```

```vue
<!-- src/components/ButtonCounter.vue -->
<template>
   <button @click="emit('incrementValue', 1)">Ajouter</button>
</template>

<script setup>
const emit = defineEmits(["incrementValue"])
</script>
```

## Valider les emits

Comme pour les `props`, il est possible de valider les événements émis par un composant. Pour cela, au lieu de déclarer les événements sous forme de tableau, on utilise un objet. Chaque événement est associé à une fonction qui reçoit les données transmises par emit et retourne _true_ ou _false_ selon qu'elles sont valides ou non. Si la validation échoue, Vue affiche un avertissement dans la console en mode développement.

```vue
<!-- src/components/ButtonCounter.vue -->
<script setup>
const emit = defineEmits({
   incrementValue: (value) => {
      return typeof value === "number"
   },
})
</script>
```

## Héritage d'attributs

Lorsqu'un composant reçoit des attributs qui ne correspondent à aucune `prop` déclarée, Vue les transmet automatiquement à son élément racine (_fallthrough attributes_). Si on utilise un composant `ButtonCounter` avec un attribut `class`, celui-ci est automatiquement appliqué au bouton qui reçoit alors automatiquement la classe `primary`, sans qu'il soit nécessaire de la déclarer dans les `props`.

```vue
<!-- src/App.vue -->
<template>
   <ButtonCounter class="primary" />
</template>
```

```vue
<!-- src/components/ButtonCounter.vue -->
<template>
   <button>Ajouter</button>
</template>
```

::: tip Attention
Par défaut, les attributs sont transmis uniquement à l'élément racine du composant. Si celui-ci possède plusieurs éléments racines, Vue ne peut pas déterminer automatiquement où les appliquer.
:::

## Props drilling

Pour un composant profondément imbriqué nous devons passer la même prop sur toute la chaîne parente. Bien que le composant `<Footer>` n'utilise pas du tout ces props, il doit malgré tout les déclarer et les transmettre uniquement afin que `<DeepChild>` puisse y accéder. C'est ce qu'on appelle le _props drilling_.

![Texte alternatif](/vue/prop-drilling.png)

## Provide et inject

Nous pouvons résoudre le _props drilling_ avec `provide` et `inject`. Un composant parent peut servir de fournisseur de dépendances pour tous ses descendants. Tout composant enfant de l'arborescence, quelle que soit sa profondeur, peut injecter des dépendances fournies par des composants présents dans sa chaîne de composants parents.

![Texte alternatif](/vue/provide-inject.png)

## Provide

Pour fournir des données aux descendants d'un composant, on utilise la fonction `provide()` qui accepte deux arguments. Le premier argument est la clé d'injection. La clé d'injection peut être une chaîne de caractères ou un Symbol. Elle est utilisée par les composants descendants pour chercher la valeur à injecter. Le deuxième argument est la valeur à injecter.

```vue
<script setup>
import { ref, provide } from "vue"
const count = ref(0)
provide("counter", count)
</script>
```

::: tip Astuce
Pour que les descendants restent réactifs, il faut fournir la `ref()` elle-même (`count`), et non sa valeur (`count.value`).
:::

## Inject

Pour injecter des données fournies par un composant parent, on utilise la fonction `inject()`.

```vue
<script setup>
import { inject } from "vue"
const count = inject("counter")
</script>
```

## Remonter une action

On peut aussi fournir une fonction. Un descendant, quelle que soit sa profondeur, peut alors l'appeler pour demander une modification, sans chaîne d'`emits` intermédiaires. Il est recommandé de garder la modification dans le composant fournisseur.

```vue
<template>
   <p>Compteur : {{ count }}</p>
   ...
</template>

<script setup>
import { ref, provide } from "vue"
const count = ref(0)
function increment(value) {
   count.value += value
}
provide("counter", { count, increment })
</script>
```

```vue
<!-- src/components/DeepChild.vue -->
<template>
   <button @click="increment(1)">Ajouter ({{ count }})</button>
</template>

<script setup>
import { inject } from "vue"
const { count, increment } = inject("counter")
</script>
```
