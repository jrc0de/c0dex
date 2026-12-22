# Les composants avancés

## Enregistrement local

Pour qu'un composant soit utilisable dans un template, Vue doit savoir à quoi correspond sa balise. C'est ce qu'on appelle l'_enregistrement_ du composant. L'import dans le `script setup` suffit à l'enregistrer localement. Il n'est alors disponible que dans le fichier qui l'importe.

```vue
<template>
   <ButtonCounter />
</template>

<script setup>
import ButtonCounter from "./components/ButtonCounter.vue"
</script>
```

::: tip Astuce
Par défaut, préférer l'enregistrement local et réserver l'enregistrement global aux composants génériques utilisés un peu partout.
:::

## Enregistrement global

On enregistre le composant une seule fois, dans `main.js`, avec la méthode `app.component()`. Elle reçoit deux arguments : le nom de la balise et le composant. Celui-ci est ensuite utilisable dans tous les templates de l'application, sans import. Cela évite de répéter les mêmes imports, mais un composant inutilisé reste dans le _bundle_ (pas de _tree-shaking_) et tous les noms partagent le même espace, avec un risque de conflit.

```js
import { createApp } from "vue"
import App from "./App.vue"
import BaseButton from "./components/BaseButton.vue"

const app = createApp(App)

app.component("BaseButton", BaseButton)

app.mount("#app")
```

::: tip Attention
L'enregistrement doit se faire entre `createApp()` et `app.mount()`.
:::
