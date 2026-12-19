# Démarrer un projet Git

## Créer un dépôt

Pour créer un dépôt local, on utilise la commande `git init`. Pour cloner un dépôt distant, depuis GitHub par exemple, on utilise la commande `git clone <url>` en saisissant l'adresse du dépôt.

## Configurer son identité

Chaque commit enregistre un nom et un email d'auteur. Il faut donc les configurer avant de commiter. Git lit sa configuration à deux niveaux et le plus spécifique l'emporte. La configuration globale n'est à faire qu'une seule fois par machine alors que la configuration par projet permet d'utiliser une autre identité sur un dépôt précis.

```bash
# Identité globale (une fois par machine)
git config --global user.name "Prénom Nom"
git config --global user.email "prenom.nom@exemple.com"

# Identité du dépôt (à lancer dans le dépôt concerné)
git config user.name "Autre Nom"
git config user.email "autre@entreprise.com"
```

::: tip Astuce
Sans option, `git config` écrit dans la configuration locale (`--local`). Cela crée une surcharge qui ne concerne que ce dépôt.
:::

## Consulter la configuration

Pour connaître la valeur utilisée lors du prochain commit, on interroge Git sans option. On peut aussi consulter un niveau précis, ou savoir d'où vient la valeur.

```bash
# Valeur effective (celle qui sera utilisée)
git config user.name
git config user.email

# Valeur définie à un niveau précis
git config --global user.name
git config --local user.name

# Origine de la valeur utilisée
git config --show-origin user.email
```
