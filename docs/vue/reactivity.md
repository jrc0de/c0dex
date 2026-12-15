# Syntaxe de template et réactivité

## Interpolation de texte

Le `<template>` d'un composant est du HTML enrichi : il peut afficher des données du `<script>`. La forme la plus simple est l'interpolation de texte, avec la syntaxe _moustache_ : la balise est remplacée par la valeur de la variable. Entre les doubles accolades, on peut aussi écrire n'importe quelle expression JavaScript simple, c'est-à-dire tout ce qui renvoie une valeur.

```vue
<template>
   <p>{{ msg }}</p>
   <p>{{ msg.toUpperCase() }}</p>
</template>

<script setup>
const msg = "Bonjour !"
</script>
```

## La fonction `ref()`

Pour rendre une variable réactive, on utilise la fonction `ref()`. Elle accepte n'importe quel type de valeur et renvoie un objet dont la valeur est accessible via la propriété `.value`.

```vue
<template>
   <p>Secondes écoulées : {{ seconds }}</p>
</template>

<script setup>
import { ref } from "vue"
const seconds = ref(0)
setInterval(() => {
   seconds.value++
}, 1000)
</script>
```

::: tip Astuce
Dans le `<script>`, on lit et on modifie la valeur avec `.value`. Dans le `<template>`, Vue _déballe_ automatiquement le `ref` : on écrit simplement `seconds`.
:::

## La fonction `reactive()`

Pour rendre un objet réactif, on peut utiliser la fonction `reactive()`. Elle prend un objet et renvoie cet objet _surveillé_. Quand l'une de ses propriétés change, le template est mis à jour. Contrairement à `ref()`, on accède aux propriétés directement, sans `.value`.

```vue
<template>
   <p>{{ user.name }}, {{ user.age }} ans</p>
   <button @click="user.age++">Vieillir d'un an</button>
</template>

<script setup>
import { reactive } from "vue"
const user = reactive({
   name: "Marie",
   age: 30,
})
</script>
```

::: tip Astuce
La fonction `reactive()` est facultative car la fonction `ref()` peut aussi contenir un objet (`const user = ref({ name: "Marie" })`) accessible via `user.value.name` dans le script.
:::

## La fonction `computed()`

Quand une valeur se calcule à partir d'autres données réactives, on utilise la fonction `computed()`. Elle prend une fonction qui renvoie le résultat, et Vue le recalcule automatiquement quand les données dont il dépend changent. Le résultat est mis en cache : tant que ces données ne changent pas, Vue réutilise la dernière valeur au lieu de refaire le calcul.

```vue
<template>
   <p>Prix : {{ price }} €</p>
   <p>Quantité : {{ quantity }}</p>
   <p>Total : {{ total }} €</p>
</template>

<script setup>
import { ref, computed } from "vue"
const price = ref(2)
const quantity = ref(10)
const total = computed(() => price.value * quantity.value)
</script>
```

::: tip Astuce
Comme pour `ref()`, on lit un `computed` avec `.value` dans le `<script>`, et on l'écrit sans `.value` dans le `<template>`. Dès qu'une expression dans une moustache devient longue ou se répète, il vaut mieux la déplacer dans un `computed`.
:::

## Les fonctions

Une fonction se déclare dans le `<script>` avec la syntaxe JavaScript habituelle, et s'appelle depuis le `<template>`, dans une _moustache_ ou sur un événement. Contrairement à un _computed_, elle n'est pas mise en cache : elle s'exécute à chaque appel. En revanche, elle accepte des paramètres et peut modifier des données.

```vue
<template>
   <p>Quantité : {{ quantity }}</p>
   <button @click="add(1)">Ajouter 1</button>
</template>

<script setup>
import { ref } from "vue"
const quantity = ref(0)
function add(number) {
   quantity.value += number
}
</script>
```

## La fonction `watch()`

Pour exécuter du code à chaque fois qu'une donnée change, on utilise la fonction `watch()`. Elle prend la donnée à surveiller et une fonction appelée avec la nouvelle valeur, puis l'ancienne. Contrairement à un `computed`, elle ne produit pas de valeur : elle sert à déclencher une action.

```vue
<template>
   <p>Secondes écoulées : {{ seconds }}</p>
</template>

<script setup>
import { ref, watch } from "vue"
const seconds = ref(0)
setInterval(() => {
   seconds.value++
}, 1000)

watch(seconds, (newValue, oldValue) => {
   console.log(`${oldValue} → ${newValue}`)
})
</script>
```

::: tip Astuce
Par défaut, `watch()` ne s'exécute pas au chargement du composant, uniquement lors d'un changement. On ne passe pas `.value` à `watch()` : on lui donne le `ref` lui-même.
:::

## Synthèse

|                            |                       Fonction                        |                Computed                 |                        Watch                         |
| -------------------------- | :---------------------------------------------------: | :-------------------------------------: | :--------------------------------------------------: |
| **Utilisation**            |       Dans le template (moustache ou événement)       |      Dans le template (moustache)       | Dans le script (jamais directement dans le template) |
| **Exécution**              |  À chaque rendu du composant, ou à chaque événement   | Seulement si une donnée utilisée change |          Quand la donnée surveillée change           |
| **Renvoie une valeur**     |                          Oui                          |                   Oui                   |                         Non                          |
| **Accepte des paramètres** |                          Oui                          |                   Non                   |                         Non                          |
| **À utiliser pour**        | Réagir à un événement ou calculer avec des paramètres | Une donnée qui dépend d'autres données  |       Une action déclenchée par un changement        |
