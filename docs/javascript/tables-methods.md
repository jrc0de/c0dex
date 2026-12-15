# Méthodes des tableaux

Certaines méthodes modifient le tableau d'origine, d'autres retournent une copie ou une valeur. Un récapitulatif se trouve en bas de page.

## Ajouter et retirer des éléments

```js
const alphabet = ["a", "b", "c"]

alphabet.push("d") // ['a', 'b', 'c', 'd']
alphabet.pop() // ['a', 'b', 'c']
alphabet.unshift("z") // ['z', 'a', 'b', 'c']
alphabet.shift() // ['a', 'b', 'c']
```

| Méthode   | Action                    | Retourne             |
| --------- | ------------------------- | -------------------- |
| `push`    | Ajoute à la fin           | La nouvelle longueur |
| `pop`     | Retire le dernier élément | L'élément retiré     |
| `unshift` | Ajoute au début           | La nouvelle longueur |
| `shift`   | Retire le premier élément | L'élément retiré     |

## Rechercher un élément

```js
const alphabet = ["a", "b", "c"]

alphabet.indexOf("c") // 2
alphabet.indexOf("z") // -1 (introuvable)
alphabet.includes("z") // false
alphabet.includes("a") // true
```

## Accéder avec un index négatif : `at`

`at(index)` fonctionne comme `[]`, mais accepte les index négatifs pour compter depuis la fin :

```js
const alphabet = ["a", "b", "c", "d"]

alphabet.at(0) // "a"
alphabet.at(-1) // "d" (dernier élément)
alphabet.at(-2) // "c"
alphabet.at(10) // undefined
```

## Extraire une portion : `slice`

`slice(start, end)` retourne une copie d'une portion du tableau. L'index de fin est exclu et le tableau d'origine n'est pas modifié :

```js
const alphabet = ["a", "b", "c", "d", "e"]

alphabet.slice(1, 3) // ["b", "c"]
alphabet.slice(2) // ["c", "d", "e"] (jusqu'à la fin)
alphabet.slice(-2) // ["d", "e"] (les 2 derniers)
alphabet.slice() // ["a", "b", "c", "d", "e"] (copie complète)
alphabet // ["a", "b", "c", "d", "e"] (inchangé)
```

::: info
`slice()` sans argument est un moyen rapide de copier un tableau (copie _superficielle_).
:::

## Supprimer, insérer, remplacer : `splice`

`splice(start, deleteCount, ...items)` modifie le tableau d'origine et retourne les éléments supprimés :

```js
const alphabet = ["a", "b", "c", "d"]

// Supprimer
alphabet.splice(1, 2) // retourne ["b", "c"]
alphabet // ["a", "d"]
```

```js
const alphabet = ["a", "d"]

// Insérer (on supprime 0 élément)
alphabet.splice(1, 0, "b", "c")
alphabet // ["a", "b", "c", "d"]
```

```js
const alphabet = ["a", "b", "c"]

// Remplacer
alphabet.splice(1, 1, "x")
alphabet // ["a", "x", "c"]
```

::: warning
Ne pas confondre `slice` (copie, ne modifie pas) et `splice` (modifie le tableau d'origine).
:::

## Inverser : `reverse`

Inverse l'ordre des éléments en place (le tableau est modifié) et retourne ce même tableau :

```js
const numbers = [1, 2, 3]

numbers.reverse() // [3, 2, 1]
numbers // [3, 2, 1] (modifié)
```

Pour obtenir une copie inversée sans toucher à l'original, on utilise `toReversed` (ES2023) :

```js
const numbers = [1, 2, 3]

numbers.toReversed() // [3, 2, 1]
numbers // [1, 2, 3] (inchangé)
```

## Combiner : `concat`

`concat` assemble des tableaux (ou des valeurs) et retourne un nouveau tableau, sans modifier les originaux :

```js
const a = [1, 2]
const b = [3, 4]

a.concat(b) // [1, 2, 3, 4]
a.concat(b, [5]) // [1, 2, 3, 4, 5]
a.concat(99) // [1, 2, 99]
```

Le _spread operator_ permet d'obtenir le même résultat, de façon plus flexible :

```js
const a = [1, 2]
const b = [3, 4]

const result = [...a, ...b] // [1, 2, 3, 4]
const withMiddle = [...a, 99, ...b] // [1, 2, 99, 3, 4]
```

## Convertir en chaîne : `join`

`join(separator)` assemble les éléments en une chaîne de caractères. Le séparateur par défaut est la virgule :

```js
const alphabet = ["a", "b", "c"]

alphabet.join() // "a,b,c"
alphabet.join("-") // "a-b-c"
alphabet.join("") // "abc"
alphabet.join(" / ") // "a / b / c"
```

::: tip
`join` est l'inverse de `split` sur les chaînes : `"a-b-c".split("-").join("-")` redonne `"a-b-c"`.
:::

## Parcourir avec `for...of`

`for...of` parcourt les valeurs d'un tableau, une par une :

```js
const alphabet = ["a", "b", "c"]

for (const letter of alphabet) {
   console.log(letter)
}
// "a"
// "b"
// "c"
```

On peut interrompre la boucle avec `break`, ou passer à l'élément suivant avec `continue` :

```js
const numbers = [1, 2, 3, 4]

for (const n of numbers) {
   if (n === 2) continue // passe au suivant
   if (n === 4) break // sort de la boucle
   console.log(n)
}
// 1, 3
```

Pour récupérer l'index en plus de la valeur, on utilise `entries()` avec le destructuring :

```js
for (const [index, letter] of alphabet.entries()) {
   console.log(index, letter)
}
// 0 "a"
// 1 "b"
// 2 "c"
```

`for...of` fonctionne sur tous les objets itérables : tableaux, chaînes de caractères, `Map` et `Set`.

```js
for (const char of "abc") {
   console.log(char)
}
// "a", "b", "c"
```

## Parcourir avec `forEach`

`forEach` exécute une fonction pour chaque élément. Elle ne retourne rien (`undefined`).

La fonction reçoit 3 arguments : l'élément, son index, et le tableau lui-même.

```js
const alphabet = ["a", "b", "c"]

alphabet.forEach((letter, index, array) => {
   console.log(index, letter, array.length)
})
// 0 "a" 3
// 1 "b" 3
// 2 "c" 3
```

Souvent, seul le premier argument est utilisé :

```js
alphabet.forEach((letter) => console.log(letter))
```

::: tip Info
Contrairement à `for...of`, on ne peut pas interrompre un `forEach` avec `break` ni `continue`. Un `return` dans la fonction ne fait que passer à l'élément suivant.
:::

::: tip Info
`forEach` n'est pas réservé aux tableaux : il existe aussi sur `Map` et `Set`. Sur une `Map`, la fonction reçoit `(value, key, map)`, donc la valeur en premier.
:::

## Récapitulatif : modification ou copie ?

| Méthode    | Modifie le tableau ? | Retourne               |
| ---------- | :------------------: | ---------------------- |
| `push`     |         Oui          | La nouvelle longueur   |
| `pop`      |         Oui          | L'élément retiré       |
| `unshift`  |         Oui          | La nouvelle longueur   |
| `shift`    |         Oui          | L'élément retiré       |
| `splice`   |         Oui          | Les éléments supprimés |
| `reverse`  |         Oui          | Le tableau lui-même    |
| `slice`    |         Non          | Une copie partielle    |
| `concat`   |         Non          | Un nouveau tableau     |
| `join`     |         Non          | Une chaîne             |
| `at`       |         Non          | Un élément             |
| `indexOf`  |         Non          | Un index (ou `-1`)     |
| `includes` |         Non          | Un booléen             |
| `forEach`  |         Non          | `undefined`            |
