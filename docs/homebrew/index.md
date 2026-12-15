# Homebrew

Homebrew est un gestionnaire de paquets pour macOS. Il permet d'installer des outils en ligne de commande (formules) et des applications graphiques (casks).

## Version

```bash
brew --version
```

## Information sur un paquet

Afficher la description, la version et les dépendances d'un paquet :

```bash
brew info [package]
```

## Installer un paquet

Pour installer une formule :

```bash
brew install [package]
```

Pour installer une application :

```bash
brew install --cask [app]
```

## Lister les paquets installés

Tout ce qui est installé :

```bash
brew list
```

Séparément, formules ou casks :

```bash
brew list --formula
brew list --cask
```

Seulement ce qui a été installé explicitement, sans les dépendances :

```bash
brew leaves
```

::: tip
`brew leaves` est souvent plus utile que `brew list`, qui affiche aussi toutes les dépendances installées automatiquement.
:::

## Mettre à jour

Mettre à jour Homebrew et la liste des paquets disponibles :

```bash
brew update
```

Mettre à jour les paquets installés :

```bash
brew upgrade
```

Pour un seul paquet :

```bash
brew upgrade [package]
```

Voir ce qui est périmé avant de mettre à jour :

```bash
brew outdated
```

::: tip
`brew update` met à jour Homebrew lui-même, `brew upgrade` met à jour les paquets installés. Les deux commandes sont complémentaires.
:::

## Désinstaller un paquet

Pour une formule :

```bash
brew uninstall [package]
```

Pour une application :

```bash
brew uninstall --cask [app]
```

## Nettoyer

Supprimer les dépendances devenues inutiles :

```bash
brew autoremove
```

Supprimer les anciennes versions et vider le cache :

```bash
brew cleanup
```

## Diagnostiquer les problèmes

```bash
brew doctor
```

Cette commande détecte les problèmes de configuration courants et propose des corrections.
