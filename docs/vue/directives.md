# Les directives

## Introduction

Une directive est un attribut spécial, préfixé par `v-`, qui indique à Vue de faire quelque chose avec l'élément HTML sur lequel elle est placée. Sa syntaxe générale est `directive:argument.modificateur="expression"`.

| Élément        | Rôle                                                                                              | Exemple      |
| -------------- | ------------------------------------------------------------------------------------------------- | ------------ |
| `directive`    | Indique ce que Vue doit faire                                                                     | `v-on`       |
| `argument`     | Précise sur quoi la directive agit                                                                | `submit`     |
| `modificateur` | Ajuste son comportement, sans code supplémentaire. Il se place après un point et peut être chaîné | `prevent`    |
| `expression`   | JavaScript évalué par Vue                                                                         | `onSubmit()` |

## Directive `v-html`

La syntaxe _moustache_ n'affiche que du texte brut. Si la valeur contient des balises HTML, elles apparaissent telles quelles à l'écran. Pour que le navigateur les interprète comme du HTML, on utilise `v-html`.

```vue
<template>
   <p v-html="rawHtml"></p>
</template>

<script setup>
import { ref } from "vue"
const rawHtml = ref("<strong>Texte en gras</strong>")
</script>
```

::: warning Avertissement
N'utiliser `v-html` que sur du contenu de confiance pour éviter les failles XSS.
:::

## Directives `v-if`, `v-else-if`, `v-else`

La directive `v-if` n'affiche l'élément que si l'expression est vraie. Lorsqu'elle devient fausse, l'élément est retiré du DOM. Les directives `v-else-if` et `v-else` doivent suivre immédiatement un élément portant `v-if` ou `v-else-if`.

```vue
<template>
   <p v-if="note >= 15">Très bien</p>
   <p v-else-if="note >= 10">Passable</p>
   <p v-else>Insuffisant</p>
</template>

<script setup>
import { ref } from "vue"
const note = ref(8)
</script>
```

## Directive `v-show`

La directive `v-show` affiche ou masque un élément en jouant sur la propriété CSS `display`. L'élément reste toujours dans le DOM.

```vue
<template>
   <p v-show="visible">Je suis visible</p>
</template>

<script setup>
import { ref } from "vue"
const visible = ref(true)
</script>
```

::: tip Astuce
Préférer `v-show` uniquement pour les éléments qui changent souvent d'état de visibilité.
:::

## Directive `v-bind`

La syntaxe _moustache_ ne fonctionne pas pour les attributs HTML. Pour lier un attribut à une donnée, on utilise la directive `v-bind`. Sa forme peut être raccourcie avec la syntaxe `:`. Entre les guillemets d'une directive, le contenu est une expression JavaScript évaluée par Vue, et non du texte. Pour les attributs booléens, l'attribut est présent si la valeur est `true`, et supprimé si elle est `false`.

```vue
<template>
   <a v-bind:href="appLink">Vue.js</a>
   <a :href="appLink">Vue.js</a>
</template>

<script setup>
import { ref } from "vue"
const appLink = ref("https://vuejs.org")
</script>
```

## Directive `v-for`

La directive `v-for` répète un élément pour chaque valeur d'un tableau, sous la forme `element in elements`. On y ajoute un attribut `:key` contenant un identifiant unique, qui permet à Vue de suivre chaque élément quand la liste change. La directive `v-for` accepte aussi un objet ou un nombre, et un paramètre supplémentaire entre parenthèses permet de récupérer l'index ou la clé.

```vue
<template>
   <ul>
      <li v-for="(fruit, index) in fruits" :key="fruit.id">{{ index }} : {{ fruit.name }}</li>
   </ul>
</template>

<script setup>
import { ref } from "vue"
const fruits = ref([
   { id: 1, name: "Pomme" },
   { id: 2, name: "Poire" },
   { id: 3, name: "Cerise" },
])
</script>
```

| Source  | Syntaxe                         | Remarque                             |
| ------- | ------------------------------- | ------------------------------------ |
| Tableau | `(element, index) in elements`  | `index` est facultatif               |
| Objet   | `(value, key, index) in object` | `key` et `index` sont facultatifs    |
| Nombre  | `n in 5`                        | `n` est une valeur, qui commence à 1 |

::: warning Avertissement
Éviter d'utiliser l'`index` comme `:key` si la liste peut être réordonnée ou modifiée : Vue ne pourrait plus suivre correctement les éléments. Préférer un identifiant propre à la donnée, comme `fruit.id`.
:::

## Directive `v-model`

La directive `v-model` synchronise une donnée avec un champ de formulaire. La donnée met à jour le champ, et la saisie met à jour la donnée.

```vue
<template>
   <input v-model="name" />
   <p>Bonjour {{ name }}</p>
</template>

<script setup>
import { ref } from "vue"
const name = ref("")
</script>
```

## Modificateurs de `v-model`

| Modificateur | Effet                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------- |
| `.trim`      | Supprime les espaces au début et à la fin de la saisie                                    |
| `.number`    | Convertit la saisie en nombre                                                             |
| `.lazy`      | Met à jour la donnée quand le champ perd le focus (événement `change` plutôt que `input`) |

## Directive `v-on`

La directive `v-on` écoute les événements du DOM et exécute du code en réponse. Sa forme peut être raccourcie avec la syntaxe `@`. Le gestionnaire peut être une expression JavaScript simple, ou l'appel d'une fonction définie dans le script. Dès que la logique dépasse une expression, on préfère la fonction.

```vue
<template>
   <p>Compteur : {{ count }}</p>
   <button v-on:click="count++">Ajouter 1</button>
   <button @click="count--">Retirer 1</button>
   <button @click="greet()">Dire bonjour</button>
</template>

<script setup>
import { ref } from "vue"
const count = ref(0)
function greet() {
   alert("Bonjour !")
}
</script>
```

## Modificateurs de `v-on`

| Modificateur | Effet                                                                                   |
| ------------ | --------------------------------------------------------------------------------------- |
| `.prevent`   | Appelle `event.preventDefault()`                                                        |
| `.stop`      | Empêche l'événement de remonter aux éléments parents                                    |
| `.once`      | Ne déclenche le gestionnaire qu'une seule fois                                          |
| `.self`      | Ne réagit que si l'événement provient de l'élément lui-même, et non d'un de ses enfants |
| `.left`      | Réagit uniquement au clic gauche                                                        |
| `.right`     | Réagit uniquement au clic droit                                                         |
| `.middle`    | Réagit uniquement au clic central (molette)                                             |

## Directive `v-once`

La directive `v-once` fait afficher un élément une seule fois. Après ce premier rendu, l'élément et tous ses enfants sont traités comme du contenu statique : ils ne se mettent plus à jour, même si la donnée change.

```vue
<template>
   <input v-model="name" />
   <p>Normal : {{ name }}</p>
   <p v-once>Figé : {{ name }}</p>
</template>

<script setup>
import { ref } from "vue"
const name = ref("Marie")
</script>
```

::: tip Astuce
La directive `v-once` sert surtout à optimiser l'affichage d'un gros bloc de contenu qui ne change jamais : Vue n'a plus à le surveiller. Il ne faut pas la confondre avec le modificateur `.once` de la directive `v-on`, qui limite un gestionnaire d'événement à un seul déclenchement.
:::
