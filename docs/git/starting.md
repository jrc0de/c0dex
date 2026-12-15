# Initialiser un projet Git

## Créer un dépôt

Pour créer un dépôt local :

```bash
git init
```

## Cloner un dépôt

Pour cloner un dépôt distant :

```bash
git clone <url>
```

## Configurer son identité

Chaque commit enregistre un nom et un email d'auteur. Il faut donc les configurer avant de commiter. Git lit sa configuration à trois niveaux. Le plus spécifique l'emporte :

| Niveau | Option             | Portée                           | Fichier        |
| ------ | ------------------ | -------------------------------- | -------------- |
| Projet | `--local` (défaut) | Le dépôt courant                 | `.git/config`  |
| Global | `--global`         | Tous les dépôts de l'utilisateur | `~/.gitconfig` |

## Configuration globale

À faire une seule fois par machine :

```bash
git config --global user.name "Prénom Nom"
git config --global user.email "prenom.nom@exemple.com"
```

## Configuration par projet

Utile pour utiliser une autre identité sur un dépôt précis (par exemple un projet pro et un projet perso). À lancer à l'intérieur du dépôt :

```bash
git config user.name "Autre Nom"
git config user.email "autre@entreprise.com"
```

::: tip
Sans option, `git config` écrit dans la configuration locale (`--local`). Cela crée une surcharge qui ne concerne que ce dépôt.
:::

## Consulter la configuration

Valeur effective (celle qui sera utilisée pour le prochain commit) :

```bash
git config user.name
git config user.email
```

Valeur à un niveau précis :

```bash
git config --global user.name
git config --local user.name
```

::: tip
Si la commande n'affiche rien, aucune valeur n'est définie à ce niveau.
:::

Pour savoir d'où vient la valeur utilisée :

```bash
git config --show-origin user.email
```
