# Liaison de classes

## Introduction

On peut appliquer la directive `v-bind` sur les attributs HTML `class` et `style`. Mais construire ces valeurs par concaténation de chaînes est fastidieux et source d'erreurs. Pour cette raison, Vue accepte aussi des objets et des tableaux quand `v-bind` est utilisé avec `class` et `style`.

## Liaison de classe par objet

On passe un objet à la directive `:class` pour ajouter ou retirer des classes dynamiquement. La clé est le nom de la classe, la valeur est la condition. La classe `active` est présente si `isActive` est évalué à vrai (_truthy_), et absente sinon.

```vue
<template>
   <div :class="{ active: isActive }"></div>
</template>
```

## Liaison de plusieurs classes

Il suffit d'ajouter des clés à l'objet. La directive `:class` peut aussi coexister avec l'attribut `class` classique : Vue fusionne les deux. Quand `isActive` ou `hasError` change, la liste des classes est mise à jour.

```vue
<template>
   <div class="static" :class="{ active: isActive, 'text-danger': hasError }"></div>
</template>

<script setup>
import { ref } from "vue"
const isActive = ref(true)
const hasError = ref(false)
</script>
```

::: tip Astuce
Un nom de classe contenant un tiret (`text-danger`) doit être écrit entre guillemets, car ce n'est pas un nom de clé JavaScript valide sans eux.
:::

## Objet défini dans le script

L'objet n'a pas besoin d'être écrit dans le template. On peut le déclarer dans le script et le passer à la directive `:class`. Modifier une propriété de l'objet (`classObject.active = false`) met à jour les classes de l'élément.

```vue
<template>
   <div :class="classObject"></div>
</template>

<script setup>
import { reactive } from "vue"
const classObject = reactive({
   active: true,
   "text-danger": false,
})
</script>
```

## Liaison par tableau

On peut aussi passer un tableau à la directive `:class`. Chaque élément du tableau est une classe à appliquer. Ici, les éléments du tableau sont des variables : Vue remplace chacune par sa valeur, et les classes sont ajoutées dans l'ordre.

```vue
<template>
   <div :class="[activeClass, errorClass]"></div>
</template>

<script setup>
import { ref } from "vue"
const activeClass = ref("active")
const errorClass = ref("text-danger")
</script>
```
